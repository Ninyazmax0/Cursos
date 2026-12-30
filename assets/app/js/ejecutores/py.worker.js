// Python en un Web Worker (Pyodide local). Ejecuta, comprueba pruebas y traza paso a paso.
import { PY_HELPERS_SOURCE } from '../../../js/curso/py-helpers.js';

const BASE = new URL('../../../neurohuerto/vendor/pyodide/', import.meta.url).href;
let listo = null;

const PRELUDIO = `
import builtins as _builtins
import hashlib as _hashlib
import shutil as _shutil
from pathlib import Path as _Path
import contextlib as _ctx
import importlib as _importlib
import os as _os
import io as _io
import json as _json
import sys as _sys
import time as _time
import traceback as _tb

_EXPLICA = {
    "NameError": "Usaste un nombre que todavía no existe. Revisa la ortografía o créalo antes.",
    "SyntaxError": "Python no entiende cómo está escrito. Revisa dos puntos, paréntesis y comillas.",
    "IndentationError": "La sangría no coincide dentro de un bloque.",
    "TypeError": "Estás combinando tipos que no van juntos, o llamando algo con argumentos equivocados.",
    "ValueError": "El valor no tiene el formato que esa operación espera.",
    "ZeroDivisionError": "Se intentó dividir entre cero.",
    "IndexError": "Pediste una posición que no existe en la lista.",
    "KeyError": "Esa llave no está en el diccionario.",
    "AttributeError": "Ese objeto no tiene el método o atributo que pides. Las IA se inventan de estos a menudo.",
    "ModuleNotFoundError": "Esa librería no existe aquí. Comprueba que el nombre sea real.",
    "FileNotFoundError": "Ese archivo no existe en esa ruta.",
    "RecursionError": "Una función se llama a sí misma sin un caso que la detenga.",
    "TimeoutError": "El código se detuvo por seguridad: probablemente hay un bucle que no termina."
}

_sys.dont_write_bytecode = True
_STDLIB = _os.path.dirname(_os.__file__)

# El intérprete se reutiliza: cada ejecución debe olvidar los módulos que creó la anterior,
# o corregir tu módulo no cambiaría nada hasta recargar la página.
def _recordar():
    _importlib.invalidate_caches()
    return set(_sys.modules), list(_sys.path)

def _olvidar(estado):
    antes, camino = estado
    for nombre in set(_sys.modules) - antes:
        modulo = _sys.modules.get(nombre)
        archivo = getattr(modulo, "__file__", None)
        if getattr(modulo, "__spec__", None) is None or (archivo and not archivo.startswith(_STDLIB)):
            _sys.modules.pop(nombre, None)
    _sys.path[:] = camino

def _nuevo_entorno(nombre, entradas, salida):
    b = dict(vars(_builtins))
    def _input(prompt=""):
        if prompt:
            print(prompt, end="")
        v = str(entradas.pop(0)) if entradas else "Steven"
        print(v)
        return v
    b["input"] = _input
    return {"__name__": nombre, "__builtins__": b}

def _describe(error):
    nombre = type(error).__name__
    marcos = [f for f in _tb.extract_tb(error.__traceback__) if f.filename == "<programa>"]
    linea = marcos[-1].lineno if marcos else getattr(error, "lineno", None)
    return {"nombre": nombre, "mensaje": str(error), "linea": linea, "explicacion": _EXPLICA.get(nombre, "Lee el mensaje y revisa la línea marcada.")}

# Tope de lineas y segundos por ejecucion. El lector lo baja mientras prueba sus sospechas.
_TOPE = [200000, 7.0]

def _correr(codigo, entradas_json, pruebas, preparar, limpiar):
    inicio = _time.monotonic()
    contador = [0]
    salida = _io.StringIO()
    entradas = list(_json.loads(entradas_json))
    ns = _nuevo_entorno("__main__", entradas, salida)

    def vigilar(frame, evento, arg):
        if evento == "line" and frame.f_code.co_filename in ("<programa>", "<pruebas>", "<preparacion>"):
            contador[0] += 1
            if contador[0] > _TOPE[0] or _time.monotonic() - inicio > _TOPE[1]:
                raise TimeoutError("El programa no terminaba.")
        return vigilar

    resultados, fallo = [], None
    estado = _recordar()
    with _ctx.redirect_stdout(salida), _ctx.redirect_stderr(salida):
        _sys.settrace(vigilar)
        try:
            if preparar.strip():
                exec(compile(preparar, "<preparacion>", "exec"), _nuevo_entorno("__preparacion__", [], salida))
            exec(compile(codigo, "<programa>", "exec"), ns)
            if pruebas.strip():
                ns["__TEST_RESULTS__"] = resultados
                ns["__USER_SOURCE__"] = codigo
                ns["_fuente"] = codigo
                ns.update(_ACADEMY_HELPERS)
                try:
                    exec(compile(pruebas, "<pruebas>", "exec"), ns)
                except TimeoutError:
                    raise
                except Exception as error:
                    # Si reventó dentro del código del alumno se muestra el error; si reventaron
                    # las pruebas al usar lo que devolvió, se cuenta como una prueba fallida.
                    if any(f.filename == "<programa>" for f in _tb.extract_tb(error.__traceback__)):
                        raise
                    detalle = type(error).__name__ + ": " + str(error)
                    if "NoneType" in str(error):
                        detalle = "Algo devolvió None (nada) donde se esperaba un dato. ¿Falta un return?"
                    resultados.append({"label": "Las pruebas no pudieron terminar de revisar", "ok": False, "detail": detalle})
        except BaseException as error:
            fallo = _describe(error)
        finally:
            _sys.settrace(None)
            try:
                if limpiar.strip():
                    exec(compile(limpiar, "<limpieza>", "exec"), _nuevo_entorno("__limpieza__", [], salida))
            except BaseException:
                pass
            _olvidar(estado)
    return _json.dumps({"salida": salida.getvalue()[:20000], "error": fallo, "pruebas": resultados}, ensure_ascii=False, default=str)

# El lector explica un fallo. Si algo suyo se rompe se calla: nunca suma un error al del alumno.
_LECTOR = {}

def _leer(codigo, entradas_json, pruebas, preparar, limpiar, resultado_json):
    def correr(otro):
        return _json.loads(_correr(otro, entradas_json, pruebas, preparar, limpiar))
    antes = list(_TOPE)
    _TOPE[:] = [60000, 1.5]
    try:
        halla = _LECTOR["leer"](codigo, _json.loads(resultado_json), pruebas, correr)
    except Exception:
        halla = []
    finally:
        _TOPE[:] = antes
    return _json.dumps(halla, ensure_ascii=False)

# Foto de una carpeta de practica: que hay, donde y con que contenido.
def _foto(carpeta):
    base = _Path(carpeta)
    filas = []
    if not base.exists():
        return filas
    for p in sorted(base.rglob("*"), key=lambda x: x.as_posix().lower()):
        ruta = p.relative_to(base).as_posix()
        if p.is_dir():
            filas.append({"ruta": ruta, "carpeta": True})
        else:
            datos = p.read_bytes()
            texto = datos[:600].decode("utf-8", "replace") if p.suffix.lower() in (".txt", ".csv", ".json", ".md") else ""
            filas.append({"ruta": ruta, "carpeta": False, "bytes": len(datos), "huella": _hashlib.sha256(datos).hexdigest()[:16], "texto": texto})
        if len(filas) >= 80:
            break
    return filas

# Monta la carpeta, la fotografia, corre el programa del alumno y la vuelve a fotografiar.
def _escena(codigo, preparar, demo, carpeta):
    inicio = _time.monotonic()
    contador = [0]
    salida = _io.StringIO()
    antes, despues, fallo = [], None, None

    def vigilar(frame, evento, arg):
        if evento == "line" and frame.f_code.co_filename in ("<programa>", "<demo>"):
            contador[0] += 1
            if contador[0] > _TOPE[0] or _time.monotonic() - inicio > _TOPE[1]:
                raise TimeoutError("El programa no terminaba.")
        return vigilar

    estado = _recordar()
    with _ctx.redirect_stdout(salida), _ctx.redirect_stderr(salida):
        try:
            _shutil.rmtree(carpeta, ignore_errors=True)
            exec(compile(preparar, "<preparacion>", "exec"), _nuevo_entorno("__preparacion__", [], salida))
            antes = _foto(carpeta)
            if codigo.strip():
                ns = _nuevo_entorno("__main__", [], salida)
                _sys.settrace(vigilar)
                exec(compile(codigo, "<programa>", "exec"), ns)
                exec(compile(demo, "<demo>", "exec"), ns)
                _sys.settrace(None)
                despues = _foto(carpeta)
        except BaseException as error:
            _sys.settrace(None)
            fallo = _describe(error)
            despues = _foto(carpeta)
        finally:
            _sys.settrace(None)
            _shutil.rmtree(carpeta, ignore_errors=True)
            _olvidar(estado)
    return _json.dumps({"antes": antes, "despues": despues, "error": fallo, "salida": salida.getvalue()[:8000]}, ensure_ascii=False)

def _corto(v):
    try:
        r = repr(v)
    except Exception:
        r = "<sin representación>"
    return r if len(r) <= 90 else r[:87] + "…"

def _trazar(codigo, entradas_json):
    salida = _io.StringIO()
    entradas = list(_json.loads(entradas_json))
    ns = _nuevo_entorno("__main__", entradas, salida)
    pasos = []
    LIMITE = 700
    cortado = [False]

    class _Corte(BaseException):
        pass

    def foto(frame, evento, devuelve=None):
        variables = []
        for k, v in list(frame.f_locals.items()):
            if k.startswith("__") or k.startswith(".") or callable(v) or type(v).__name__ == "module":
                continue
            variables.append([k, _corto(v), type(v).__name__])
        pila, f = [], frame
        while f is not None:
            if f.f_code.co_filename == "<programa>":
                pila.append("programa" if f.f_code.co_name == "<module>" else f.f_code.co_name + "()")
            f = f.f_back
        pasos.append({"linea": frame.f_lineno, "evento": evento, "vars": variables[:30], "pila": pila[::-1], "salida": salida.getvalue()[-4000:], "devuelve": devuelve})
        if len(pasos) >= LIMITE:
            cortado[0] = True
            raise _Corte()

    def seguir(frame, evento, arg):
        if frame.f_code.co_filename != "<programa>":
            return None
        if evento == "line":
            foto(frame, "linea")
        elif evento == "return":
            if frame.f_code.co_name == "<module>":
                foto(frame, "fin")
            elif not frame.f_code.co_name.startswith("<"):
                foto(frame, "vuelve", _corto(arg))
        return seguir

    fallo = None
    estado = _recordar()
    with _ctx.redirect_stdout(salida), _ctx.redirect_stderr(salida):
        try:
            programa = compile(codigo, "<programa>", "exec")
            _sys.settrace(seguir)
            exec(programa, ns)
        except _Corte:
            pass
        except BaseException as error:
            fallo = _describe(error)
        finally:
            _sys.settrace(None)
            _olvidar(estado)
    return _json.dumps({"pasos": pasos, "error": fallo, "salida": salida.getvalue()[:20000], "cortado": cortado[0]}, ensure_ascii=False, default=str)
`;

// El lector vive en su propio archivo .py y solo se trae la primera vez que hace falta.
let lector = null;
function cargarLector(py) {
  lector ||= fetch(new URL('./lector.py', import.meta.url))
    .then((r) => { if (!r.ok) throw new Error('No se pudo cargar el lector.'); return r.text(); })
    .then((fuente) => { py.globals.set('_LECTOR_FUENTE', fuente); py.runPython('exec(_LECTOR_FUENTE, _LECTOR)'); })
    .catch((e) => { lector = null; throw e; });
  return lector;
}

function preparar() {
  listo ||= (async () => {
    const { loadPyodide } = await import(BASE + 'pyodide.mjs');
    const py = await loadPyodide({ indexURL: BASE });
    py.runPython(PY_HELPERS_SOURCE);
    py.runPython(PRELUDIO);
    return py;
  })().catch((e) => { listo = null; throw e; });
  return listo;
}

self.onmessage = async ({ data }) => {
  const { id, accion, codigo = '', entradas = [], pruebas = '', preparacion = '', limpieza = '', resultado = null, demo = '', carpeta = '' } = data;
  try {
    const py = await preparar();
    if (accion === 'preparar') { self.postMessage({ id, ok: true, resultado: {} }); return; }
    if (accion === 'leer') await cargarLector(py);
    self.postMessage({ id, fase: 'corriendo' });
    const fn = py.globals.get({ trazar: '_trazar', leer: '_leer', escena: '_escena' }[accion] || '_correr');
    try {
      let crudo;
      if (accion === 'trazar') crudo = fn(codigo, JSON.stringify(entradas));
      else if (accion === 'leer') crudo = fn(codigo, JSON.stringify(entradas), pruebas, preparacion, limpieza, JSON.stringify(resultado));
      else if (accion === 'escena') crudo = fn(codigo, preparacion, demo, carpeta);
      else crudo = fn(codigo, JSON.stringify(entradas), pruebas, preparacion, limpieza);
      self.postMessage({ id, ok: true, resultado: JSON.parse(crudo) });
    } finally { fn.destroy?.(); }
  } catch (e) {
    self.postMessage({ id, ok: false, mensaje: e?.message || String(e) });
  }
};
