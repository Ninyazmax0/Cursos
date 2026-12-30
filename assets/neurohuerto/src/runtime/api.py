"""Python actions exposed inside the Neurohuerto mission worker.

This module is loaded into a fresh Pyodide namespace for each execution.
"""
import json
import math
import sys
import time
import traceback
import builtins as _builtins

WORLD = json.loads(__world_json)
plantas = list(WORLD.get("plants", {}).keys())


def _snapshot():
    return WORLD


def _send(event_type, **payload):
    message = {"type": event_type, **payload}
    __neuro_emit(json.dumps(message, ensure_ascii=False))


def _notice(message):
    _send("notice", text=str(message))


def _record_action(name, payload, result=True):
    WORLD["actionCount"] = int(WORLD.get("actionCount", 0)) + 1
    WORLD["lastAction"] = name
    _send("action", action=name, payload=payload, result=bool(result), state=_snapshot())
    if __action_delay > 0:
        time.sleep(min(0.5, max(0.0, float(__action_delay))))
    return bool(result)


def _near(x, y, target_x, target_y, distance=1):
    return abs(int(x) - int(target_x)) + abs(int(y) - int(target_y)) <= distance


def _direction_target(direction):
    offsets = {
        "arriba": (0, -1), "abajo": (0, 1),
        "izquierda": (-1, 0), "derecha": (1, 0),
    }
    if direction not in offsets:
        raise ValueError("Dirección no válida. Usa arriba, abajo, izquierda o derecha.")
    dx, dy = offsets[direction]
    player = WORLD["player"]
    return player["x"] + dx, player["y"] + dy


def _is_walkable(x, y):
    game_map = WORLD.get("map", {})
    if x < 0 or y < 0 or x >= game_map.get("width", 12) or y >= game_map.get("height", 8):
        return False
    if [x, y] in game_map.get("walls", []):
        return False
    for door in WORLD.get("doors", {}).values():
        if door["x"] == x and door["y"] == y and not door.get("open", False):
            return False
    return True


def mover(direccion):
    """Mueve al explorador una casilla si el camino está libre."""
    x, y = _direction_target(str(direccion))
    player = WORLD["player"]
    player["facing"] = {"arriba": "up", "abajo": "down", "izquierda": "left", "derecha": "right"}[direccion]
    if not _is_walkable(x, y):
        _notice("El camino está bloqueado; comprueba hay_camino() antes de avanzar.")
        return _record_action("mover", {"direction": direccion, "blocked": True}, False)
    player["x"], player["y"] = x, y
    player["moving"] = False
    return _record_action("mover", {"direction": direccion, "x": x, "y": y})


def saltar(direccion=None):
    """Da un salto de dos casillas en la dirección indicada o hacia donde mira."""
    player = WORLD["player"]
    facing_to_direction = {"up": "arriba", "down": "abajo", "left": "izquierda", "right": "derecha"}
    direction = str(direccion) if direccion is not None else facing_to_direction.get(player.get("facing", "right"), "derecha")
    dx, dy = {"arriba": (0, -1), "abajo": (0, 1), "izquierda": (-1, 0), "derecha": (1, 0)}.get(direction, (None, None))
    if dx is None:
        raise ValueError("Dirección no válida para saltar.")
    landing_x = player["x"] + dx * 2
    landing_y = player["y"] + dy * 2
    if not _is_walkable(landing_x, landing_y):
        _notice("No hay espacio libre para aterrizar el salto.")
        return _record_action("saltar", {"direction": direction, "blocked": True}, False)
    player["x"], player["y"] = landing_x, landing_y
    player["facing"] = {"arriba": "up", "abajo": "down", "izquierda": "left", "derecha": "right"}[direction]
    return _record_action("saltar", {"direction": direction, "x": landing_x, "y": landing_y})


def regar(planta, cantidad=30):
    """Añade humedad a una planta identificada por su nombre."""
    plant_id = str(planta)
    if plant_id not in WORLD.get("plants", {}):
        raise NameError("No existe una planta llamada " + repr(plant_id) + ". Consulta plantas para ver los identificadores disponibles.")
    if WORLD.get("energy", 0) <= 0:
        _notice("El sistema se quedó sin energía para regar.")
        return _record_action("regar", {"id": plant_id, "amount": cantidad}, False)
    amount = max(0, min(100, int(cantidad)))
    plant = WORLD["plants"][plant_id]
    before = int(plant.get("moisture", 0))
    plant["moisture"] = min(100, before + amount)
    WORLD["energy"] = max(0, int(WORLD.get("energy", 0)) - 1)
    return _record_action("regar", {"id": plant_id, "amount": amount, "moisture": plant["moisture"]})


def recoger(objeto):
    """Recoge un objeto en la casilla actual o en una casilla adyacente."""
    item_id = str(objeto)
    item = WORLD.get("items", {}).get(item_id)
    if item is None:
        raise NameError("No existe el objeto " + repr(item_id) + ".")
    if item.get("collected"):
        _notice("Ese objeto ya está en el inventario.")
        return False
    player = WORLD["player"]
    if not _near(player["x"], player["y"], item["x"], item["y"], 1):
        _notice("Acércate al objeto antes de recogerlo.")
        return _record_action("recoger", {"id": item_id, "blocked": True}, False)
    item["collected"] = True
    if item_id not in WORLD.setdefault("inventory", []):
        WORLD["inventory"].append(item_id)
    return _record_action("recoger", {"id": item_id})


def abrir(puerta):
    """Abre una puerta si el explorador está junto a ella."""
    door_id = str(puerta)
    item = WORLD.get("doors", {}).get(door_id)
    if item is None:
        raise NameError("No existe una puerta llamada " + repr(door_id) + ".")
    player = WORLD["player"]
    if not _near(player["x"], player["y"], item["x"], item["y"], 1):
        _notice("Acércate a la compuerta para abrirla.")
        return _record_action("abrir", {"id": door_id, "blocked": True}, False)
    item["open"] = True
    return _record_action("abrir", {"id": door_id})


def activar(mecanismo):
    """Activa un interruptor o mecanismo cercano."""
    mechanism_id = str(mecanismo)
    item = WORLD.get("switches", {}).get(mechanism_id)
    if item is None:
        raise NameError("No existe un mecanismo llamado " + repr(mechanism_id) + ".")
    player = WORLD["player"]
    if not _near(player["x"], player["y"], item["x"], item["y"], 1):
        _notice("Acércate al mecanismo para activarlo.")
        return _record_action("activar", {"id": mechanism_id, "blocked": True}, False)
    item["active"] = True
    return _record_action("activar", {"id": mechanism_id})


def esperar(segundos=1):
    """Espera un intervalo pequeño para observar una acción."""
    delay = min(2.0, max(0.0, float(segundos)))
    time.sleep(delay)
    return _record_action("esperar", {"seconds": delay})


def leer_sensor(nombre):
    """Lee humedad, lluvia, luz, temperatura o humedad:<id de planta>."""
    name = str(nombre)
    if name.startswith("humedad:"):
        plant_id = name.split(":", 1)[1]
        if plant_id not in WORLD.get("plants", {}):
            raise NameError("No hay una lectura de humedad para " + repr(plant_id) + ".")
        val = int(WORLD["plants"][plant_id].get("moisture", 0))
        _send("sensor_read", sensor=name, value=val)
        return val
    if name == "humedad" and WORLD.get("plants"):
        values = [int(item.get("moisture", 0)) for item in WORLD["plants"].values()]
        val = sum(values) // len(values)
        _send("sensor_read", sensor=name, value=val)
        return val
    if name not in WORLD.get("sensors", {}):
        raise NameError("No existe el sensor " + repr(name) + ". Sensores disponibles: humedad, lluvia, luz y temperatura.")
    val = WORLD["sensors"][name]
    _send("sensor_read", sensor=name, value=val)
    return val


def obtener_energia():
    """Devuelve la energía disponible para las acciones."""
    val = int(WORLD.get("energy", 0))
    _send("sensor_read", sensor="energia", value=val)
    return val


def detectar(objetivo):
    """Detecta entidades conocidas, por ejemplo detectar('enemigo')."""
    name = str(objetivo)
    aliases = {"enemigo": "enemy", "enemy": "enemy"}
    val = bool(WORLD.get("detected", {}).get(aliases.get(name, name), False))
    _send("sensor_read", sensor=f"detectar:{name}", value=val)
    return val


def hay_camino(direccion):
    """Indica si el siguiente movimiento está libre."""
    x, y = _direction_target(str(direccion))
    val = _is_walkable(x, y)
    _send("sensor_read", sensor=f"camino:{direccion}", value=val)
    return val


def obtener_inventario():
    """Devuelve una copia de los identificadores recogidos."""
    return list(WORLD.get("inventory", []))


def _restricted_import(name, globals=None, locals=None, fromlist=(), level=0):
    root = name.split(".", 1)[0]
    allowed = {
        "math", "random", "statistics", "collections", "itertools", "functools",
        "operator", "re", "string", "json", "decimal", "fractions", "datetime",
        "heapq", "bisect", "array", "copy", "typing", "dataclasses", "enum",
        "textwrap", "unicodedata", "pprint",
    }
    if root not in allowed:
        raise ImportError("La biblioteca " + repr(root) + " no está habilitada en Neurohuerto.")
    return _builtins.__import__(name, globals, locals, fromlist, level)


_user_builtins = dict(vars(_builtins))
_user_builtins["__import__"] = _restricted_import
_user_builtins.pop("open", None)
_user_builtins.pop("input", None)
__builtins__ = _user_builtins


def __run_user_code(source, max_steps=6000, timeout_seconds=8):
    """Execute learner code with a bounded line tracer and useful diagnostics."""
    started = time.monotonic()
    counter = {"steps": 0}

    def trace(frame, event, arg):
        if event == "line" and frame.f_code.co_filename == "<neurohuerto>":
            counter["steps"] += 1
            _send("line", line=frame.f_lineno)
            if counter["steps"] > int(max_steps):
                raise TimeoutError("El programa superó el límite de instrucciones.")
            if time.monotonic() - started > float(timeout_seconds):
                raise TimeoutError("El programa tardó demasiado. Revisa si hay un ciclo que no termina.")
        return trace

    sys.settrace(trace)
    try:
        exec(compile(str(source), "<neurohuerto>", "exec"), globals(), globals())
        _send("done", ok=True, state=_snapshot(), steps=counter["steps"])
        return True
    except BaseException as error:
        extracted = traceback.extract_tb(error.__traceback__)
        user_frames = [frame for frame in extracted if frame.filename == "<neurohuerto>"]
        line = user_frames[-1].lineno if user_frames else getattr(error, "lineno", None)
        name = type(error).__name__
        message = str(error)
        explanations = {
            "NameError": "Python encontró un nombre que no existe. Comprueba la escritura o declara la variable antes de utilizarla.",
            "SyntaxError": "Python no pudo interpretar esta instrucción. Revisa los dos puntos, paréntesis y palabras clave.",
            "IndentationError": "La sangría no coincide. Los bloques de if, for, while y def necesitan una indentación consistente.",
            "TypeError": "La operación combina tipos de datos incompatibles. Revisa si necesitas convertir un número o una cadena.",
            "ImportError": "Esa biblioteca no está habilitada en el entorno de aprendizaje.",
            "TimeoutError": "La ejecución se detuvo por seguridad. Revisa el ciclo o reduce la cantidad de instrucciones.",
            "ValueError": "El valor recibido no tiene el formato esperado. Revisa los argumentos de la función.",
        }
        _send("error", error={
            "name": name,
            "message": message,
            "line": line,
            "explanation": explanations.get(name, "Revisa esta instrucción y el estado que necesita para ejecutarse."),
            "raw": "".join(traceback.format_exception_only(type(error), error)).strip(),
        })
        _send("done", ok=False, state=_snapshot(), steps=counter["steps"])
        return False
    finally:
        sys.settrace(None)
