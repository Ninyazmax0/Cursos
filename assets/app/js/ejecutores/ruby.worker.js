// Ruby real en el navegador (ruby.wasm). La primera vez descarga unos megas.
const LIB = 'https://cdn.jsdelivr.net/npm/@ruby/wasm-wasi@2.8.1/dist/browser/+esm';
const WASM = 'https://cdn.jsdelivr.net/npm/@ruby/3.3-wasm-wasi@2.8.1/dist/ruby+stdlib.wasm';

let listo = null;

const ARNES = `
require 'stringio'
require 'json'

module Academia
  EXPLICA = {
    'NameError' => 'Usaste un nombre que no existe todavía.',
    'NoMethodError' => 'Ese objeto no tiene ese método. Si lo escribió una IA, puede que se lo haya inventado.',
    'SyntaxError' => 'Ruby no entiende cómo está escrito: revisa end, comillas y paréntesis.',
    'TypeError' => 'Estás mezclando tipos que no van juntos.',
    'ZeroDivisionError' => 'Se intentó dividir entre cero.',
    'ArgumentError' => 'El método recibió una cantidad o un tipo de argumentos que no espera.'
  }
  class Corte < Exception; end
  @resultados = []
  class << self
    attr_accessor :resultados

    def fallo(e)
      linea = e.backtrace&.map { |l| l[/\\(programa\\):(\\d+)/, 1] }&.compact&.first || e.message[/\\(programa\\):(\\d+)/, 1]
      { nombre: e.class.to_s, mensaje: e.message.lines.first.to_s.strip, linea: linea && linea.to_i, explicacion: EXPLICA[e.class.to_s] || 'Lee el mensaje y revisa esa línea.' }
    end

    NUCLEO = [Object, String, Integer, Float, Array, Hash, Symbol, Range]
    PROPIO = ['(programa)', '(pruebas)']

    def metodos(k) = k.instance_methods(false) + k.private_instance_methods(false)

    # Cada ejecucion corre en el nivel superior, como un archivo de verdad (asi class String
    # amplia el String real). Al terminar se quita lo que definio, para empezar limpio.
    def aislado
      constantes = Object.constants
      antes = NUCLEO.map { |k| metodos(k) }
      yield TOPLEVEL_BINDING.eval('binding')
    ensure
      (Object.constants - constantes).each do |c|
        Object.send(:remove_const, c) if PROPIO.include?(Object.const_source_location(c)&.first)
      end
      NUCLEO.zip(antes).each do |k, previos|
        (metodos(k) - previos).each do |m|
          k.send(:remove_method, m) if PROPIO.include?(k.instance_method(m).source_location&.first)
        end
      end
      main = TOPLEVEL_BINDING.receiver
      main.instance_variables.each { |v| main.remove_instance_variable(v) }
    end

    def correr(codigo, pruebas)
      salida = StringIO.new
      antes, $stdout = $stdout, salida
      self.resultados = []
      error = nil
      aislado do |b|
        eval(codigo, b, '(programa)')
        unless pruebas.strip.empty?
          b.local_variable_set(:salida, salida.string.dup)
          b.local_variable_set(:fuente, codigo)
          eval(pruebas, b, '(pruebas)')
        end
      rescue Exception => e
        error = fallo(e)
      ensure
        $stdout = antes
      end
      { salida: salida.string[0, 20000], error: error, pruebas: resultados }.to_json
    end

    def trazar(codigo)
      salida = StringIO.new
      antes, $stdout = $stdout, salida
      pasos, error, cortado = [], nil, false
      pila = ['programa']
      foto = lambda do |linea, ligadura, evento|
        vars = ligadura.local_variables.reject { |v| v.to_s.start_with?('__') }.map do |v|
          x = ligadura.local_variable_get(v)
          t = x.inspect
          [v.to_s, t.length > 90 ? t[0, 87] + '…' : t, x.class.to_s]
        end
        pasos << { linea: linea, evento: evento, vars: vars, pila: pila.dup, salida: salida.string[-4000..] || salida.string }
        raise Corte if pasos.size >= 600
      end
      ultima = nil
      rastro = TracePoint.new(:line, :call, :return) do |t|
        next unless t.path == '(programa)'
        case t.event
        when :call then pila << "#{t.method_id}()"
        when :return then pila.pop if pila.size > 1
        else
          ultima = t.lineno
          foto.call(t.lineno, t.binding, 'linea')
        end
      end
      aislado do |b|
        rastro.enable
        eval(codigo, b, '(programa)')
        rastro.disable
        foto.call(ultima || 1, b, 'fin')
      rescue Corte
        cortado = true
      rescue Exception => e
        error = fallo(e)
      ensure
        rastro.disable
        $stdout = antes
      end
      { pasos: pasos, error: error, salida: salida.string[0, 20000], cortado: cortado }.to_json
    end
  end
end

def prueba(nombre, ok, detalle = '')
  Academia.resultados << { label: nombre, ok: !!ok, detail: detalle }
end
`;

function preparar() {
  listo ||= (async () => {
    const { DefaultRubyVM } = await import(LIB);
    const modulo = await WebAssembly.compileStreaming(fetch(WASM));
    const { vm } = await DefaultRubyVM(modulo, { consolePrint: false });
    vm.eval(ARNES);
    return vm;
  })().catch((e) => { listo = null; throw new Error('No se pudo cargar Ruby. Revisa tu conexión. ' + (e?.message || '')); });
  return listo;
}

const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const lit = (s) => `"${b64(s)}".unpack1('m').force_encoding('UTF-8')`;

self.onmessage = async ({ data }) => {
  const { id, accion, codigo = '', pruebas = '' } = data;
  try {
    const vm = await preparar();
    if (accion === 'preparar') { self.postMessage({ id, ok: true, resultado: {} }); return; }
    self.postMessage({ id, fase: 'corriendo' });
    const orden = accion === 'trazar' ? `Academia.trazar(${lit(codigo)})` : `Academia.correr(${lit(codigo)}, ${lit(pruebas)})`;
    self.postMessage({ id, ok: true, resultado: JSON.parse(vm.eval(orden).toString()) });
  } catch (e) {
    self.postMessage({ id, ok: false, mensaje: e?.message || String(e) });
  }
};
