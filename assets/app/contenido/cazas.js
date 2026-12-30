// Errores escritos a mano para "Caza el error", en los niveles donde cambiar un operador no basta.
// La llave es curso:nivel. `linea` cuenta desde 1 y `original` es como debia quedar esa linea.
const caza = (lenguaje, pedido, lineas, linea, original, explica) => ({ lenguaje, pedido, codigo: lineas.join('\n'), linea, original, explica });

export const CAZAS = {
  'python:15': caza('python', 'Haz que el jefe pierda vida al recibir golpes y avise cuando muera.', [
    'class Jefe:',
    '    def __init__(self, nombre):',
    '        self.nombre = nombre',
    '        self.hp = 1000',
    '',
    '    def recibir_golpe(self, daño):',
    '        hp = self.hp - daño',
    '        if self.hp <= 0:',
    '            print(f"{self.nombre} fue derrotado")',
    '',
    'boss = Jefe("Dragón")',
    'boss.recibir_golpe(1200)'
  ], 7, 'self.hp -= daño', 'La resta se guarda en una variable suelta que se pierde al salir: self.hp nunca cambia y el jefe es inmortal.'),

  'python:A-14': caza('python', 'Lista solo los archivos modificados en los últimos 7 días.', [
    'from pathlib import Path',
    'from datetime import datetime, timedelta',
    '',
    'hace_7 = datetime.now() - timedelta(days=7)',
    '',
    'for archivo in Path("documentos").iterdir():',
    '    mtime = datetime.fromtimestamp(archivo.stat().st_mtime)',
    '    if mtime <= hace_7:',
    '        print(archivo.name)'
  ], 8, 'if mtime >= hace_7:', 'Con <= salen justo los viejos: los que se modificaron antes de hace una semana.'),

  'python:B-12': caza('python', 'Dime el valor más alto de la lista y en qué posición está.', [
    'def maximo(lista):',
    '    mejor = 0',
    '    for i in range(1, len(lista)):',
    '        if lista[i] > mejor:',
    '            mejor = i',
    '    return lista[mejor], mejor',
    '',
    'print(maximo([30, 9, 14]))'
  ], 4, 'if lista[i] > lista[mejor]:', 'mejor es una posición, no un valor. Hay que comparar contra lo que hay en esa posición.'),

  'python:D-06': caza('python', 'Toma el nombre del archivo de los argumentos y activa el modo detallado si viene --verbose.', [
    'def ejecutar(argv):',
    '    if len(argv) < 2:',
    '        return {"error": "Falta el archivo"}',
    '    return {"archivo": argv[0], "verbose": "--verbose" in argv}',
    '',
    'print(ejecutar(["saludo.py", "datos.txt", "--verbose"]))'
  ], 4, 'return {"archivo": argv[1], "verbose": "--verbose" in argv}', 'argv[0] es el nombre del propio programa. El archivo que escribió la persona es argv[1].'),

  'python:D-14': caza('python', 'Revisa los datos y devuelve un mensaje por cada problema que encuentres.', [
    'def validar(datos):',
    '    errores = []',
    '    if not datos.get("nombre"):',
    '        errores.append("Falta el nombre")',
    '    if datos.get("edad", 0) < 0:',
    '        return ["La edad no puede ser negativa"]',
    '    return errores',
    '',
    'print(validar({"edad": -1}))'
  ], 6, 'errores.append("La edad no puede ser negativa")', 'Ese return tira los errores anteriores: la persona arregla uno y entonces le aparece el otro.'),

  'database:9': caza('sql', 'Cuántas personas hay en cada ciudad, pero solo las ciudades con más de una.', [
    'SELECT ciudad, COUNT(*) AS personas',
    'FROM usuarios',
    'GROUP BY ciudad',
    'HAVING COUNT(*) > 0;'
  ], 4, 'HAVING COUNT(*) > 1;', 'Ningún grupo puede tener cero filas, así que con > 0 entran todas las ciudades.'),

  // Ruta P: los errores que hacen perder archivos de verdad.
  'python:P-01': caza('python', 'Ordena mis fotos en una carpeta aparte.', [
    'from pathlib import Path',
    '',
    'carpeta = Path("descargas")',
    'fotos = carpeta / "imagenes"',
    'fotos.mkdir(exist_ok=True)',
    '',
    'for archivo in list(carpeta.iterdir()):',
    '    if archivo.suffix == ".jpg":',
    '        archivo.rename(fotos / archivo.name)'
  ], 8, 'if archivo.suffix.lower() == ".jpg":', 'Muchos celulares y cámaras guardan «.JPG», en mayúsculas: esas fotos se quedarían sin mover.'),

  'python:P-02': caza('python', 'Haz un reporte con el total de mis gastos.', [
    'import csv',
    '',
    'with open("gastos.csv", encoding="utf-8") as archivo:',
    '    montos = [float(fila["monto"]) for fila in csv.DictReader(archivo)]',
    '',
    'with open("gastos.csv", "w", encoding="utf-8") as salida:',
    '    salida.write(f"total: {sum(montos):.2f}")'
  ], 6, 'with open("reporte.txt", "w", encoding="utf-8") as salida:', '«w» vacía el archivo antes de escribir. Con ese nombre, el reporte reemplaza todos tus gastos y los pierdes.'),

  'python:P-03': caza('python', 'Borra las fotos repetidas.', [
    'from pathlib import Path',
    '',
    'vistos = set()',
    'for foto in sorted(Path("fotos").iterdir()):',
    '    marca = foto.stat().st_size',
    '    if marca in vistos:',
    '        foto.unlink()',
    '    else:',
    '        vistos.add(marca)'
  ], 5, 'marca = hashlib.sha256(foto.read_bytes()).hexdigest()', 'Dos fotos distintas pueden pesar lo mismo. Comparando tamaños borrarías, sin vuelta atrás, fotos que no estaban repetidas.'),

  'python:P-04': caza('python', 'Agrega una entrada a mi diario.', [
    'import json',
    'from pathlib import Path',
    '',
    'def anotar(texto):',
    '    diario = Path("diario.json")',
    '    entradas = []',
    '    entradas.append(texto)',
    '    diario.write_text(json.dumps(entradas), encoding="utf-8")'
  ], 6, 'entradas = json.loads(diario.read_text(encoding="utf-8")) if diario.exists() else []', 'Empieza siempre con la lista vacía y escribe encima: cada entrada nueva borra todo lo anotado antes.'),

  'python:P-05': caza('python', 'Haz un respaldo de mis tareas.', [
    'import shutil',
    'from pathlib import Path',
    '',
    'respaldo = Path("respaldo")',
    'respaldo.mkdir(exist_ok=True)',
    'for tarea in Path("tareas").glob("*.txt"):',
    '    if not (respaldo / tarea.name).exists():',
    '        shutil.copy2(tarea, respaldo / tarea.name)'
  ], 7, 'if not (respaldo / tarea.name).exists() or tarea.read_bytes() != (respaldo / tarea.name).read_bytes():', 'Solo copia lo que falta. Si editas una tarea, el respaldo se queda con la versión vieja y no te enteras.')
};

// Niveles cuyos ejemplos no dan un resultado que se pueda predecir (leen archivos que no existen,
// imprimen direcciones de memoria...): ahí no se ofrece "Adivina".
export const SIN_ADIVINA = new Set([
  'database:19', 'ruby:14', 'ruby:18',
  'python:A-03', 'python:A-06', 'python:A-07', 'python:A-19', 'python:D-03', 'python:D-04'
]);
