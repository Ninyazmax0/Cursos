/**
 * Analizadores estructurales de Python (modulo ast) inyectados en Pyodide.
 * Se usan en las Pruebas Situacionales para comprobar que el alumno
 * uso de verdad los constructos exigidos y no se hizo trampas.
 * @module curso/py-helpers
 */

export const PY_HELPERS_SOURCE = `
import ast as _academy_ast

def _academy_walk(source):
    try:
        tree = _academy_ast.parse(str(source))
    except SyntaxError:
        return []
    return list(_academy_ast.walk(tree))

def _academy_call_name(call):
    if isinstance(call, _academy_ast.Name):
        return call.id
    if isinstance(call, _academy_ast.Attribute):
        return call.attr
    return ""

def _academy_base_name(node):
    if isinstance(node, _academy_ast.Name):
        return node.id
    if isinstance(node, _academy_ast.Attribute):
        return node.attr
    return ""

def academy_has_try(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Try):
            return True
    return False

def academy_has_except(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.ExceptHandler):
            return True
    return False

def academy_has_finally(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Try) and node.finalbody:
            return True
    return False

def academy_defines_function(source, name, params=None):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            if params is None:
                return True
            actual = [a.arg for a in node.args.args]
            return actual == list(params)
    return False

def academy_function_info(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            args = node.args
            positional = [a.arg for a in args.args]
            default_count = len(args.defaults)
            required = positional[:len(positional) - default_count] if default_count else list(positional)
            return {
                "positional": positional,
                "required": required,
                "defaults": default_count,
                "vararg": args.vararg.arg if args.vararg else None,
                "kwarg": args.kwarg.arg if args.kwarg else None,
                "decorators": [academy_unparse(d) for d in node.decorator_list],
                "docstring": _academy_ast.get_docstring(node) or "",
                "returns": any(
                    isinstance(child, (_academy_ast.Return, _academy_ast.Yield))
                    for child in _academy_ast.walk(node)
                ),
            }
    return None

def academy_unparse(node):
    try:
        return _academy_ast.unparse(node)
    except Exception:
        return ""

def academy_function_has_if(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            for child in _academy_ast.walk(node):
                if isinstance(child, (_academy_ast.If, _academy_ast.IfExp)) or (isinstance(child, _academy_ast.comprehension) and child.ifs):
                    return True
    return False

def academy_function_has_raise(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            return any(isinstance(child, _academy_ast.Raise) for child in _academy_ast.walk(node))
    return False

def academy_function_has_try(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            for child in _academy_ast.walk(node):
                if isinstance(child, _academy_ast.Try):
                    return True
    return False

def academy_function_has_return(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            for child in _academy_ast.walk(node):
                if isinstance(child, _academy_ast.Return):
                    return True
    return False

def academy_function_has_loop(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            for child in _academy_ast.walk(node):
                if isinstance(child, (_academy_ast.For, _academy_ast.While, _academy_ast.comprehension)):
                    return True
    return False

def academy_defines_class(source, name, bases=None):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.ClassDef) and node.name == name:
            if bases is None:
                return True
            actual = [_academy_base_name(base) for base in node.bases]
            return actual == list(bases)
    return False

def academy_class_bases(source, name):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.ClassDef) and node.name == name:
            return [_academy_base_name(base) for base in node.bases]
    return None

def academy_class_methods(source, name):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.ClassDef) and node.name == name:
            return [
                child.name for child in node.body
                if isinstance(child, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef))
            ]
    return []

def academy_banned_calls(source, names):
    banned = set(names)
    found = []
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Call):
            call_name = _academy_call_name(node.func)
            if call_name in banned:
                found.append(call_name)
    return found

def academy_uses_calls(source, names):
    return len(academy_banned_calls(source, names)) > 0

def academy_imports(source, modules):
    wanted = list(modules)
    def coincide(nombre):
        return any(nombre == w or nombre.startswith(w + ".") for w in wanted)
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Import):
            for alias in node.names:
                if coincide(alias.name):
                    return True
        elif isinstance(node, _academy_ast.ImportFrom) and node.module:
            if coincide(node.module) or any(coincide(node.module + "." + a.name) for a in node.names):
                return True
    return False

def academy_uses_attribute(source, attribute):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Attribute) and node.attr == attribute:
            return True
    return False

def academy_uses_module(source, module):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Import):
            for alias in node.names:
                if alias.name == module or alias.name.startswith(module + "."):
                    return True
        elif isinstance(node, _academy_ast.ImportFrom):
            if node.module and (node.module == module or node.module.startswith(module + ".")):
                return True
    return False

def academy_has_with_open(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.With):
            for item in node.items:
                if isinstance(item.context_expr, _academy_ast.Call):
                    if _academy_call_name(item.context_expr.func) == "open":
                        return True
    return False

def academy_has_with(source):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.With, _academy_ast.AsyncWith)):
            return True
    return False

def academy_has_comprehension(source):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.ListComp, _academy_ast.SetComp, _academy_ast.DictComp, _academy_ast.GeneratorExp)):
            return True
    return False

def academy_has_loop(source):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.For, _academy_ast.AsyncFor, _academy_ast.While)):
            return True
    return False

def academy_has_if(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.If):
            return True
    return False

def academy_has_raise(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Raise):
            return True
    return False

def academy_uses_assert(source):
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Assert):
            return True
    return False

def academy_top_level_names(source):
    names = []
    for node in _academy_walk(source):
        if isinstance(node, _academy_ast.Assign):
            for target in node.targets:
                if isinstance(target, _academy_ast.Name):
                    names.append(target.id)
        elif isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef, _academy_ast.ClassDef)):
            names.append(node.name)
    return names

def academy_literal_return(source, name):
    for node in _academy_walk(source):
        if isinstance(node, (_academy_ast.FunctionDef, _academy_ast.AsyncFunctionDef)) and node.name == name:
            returns = [child for child in _academy_ast.walk(node) if isinstance(child, _academy_ast.Return)]
            if len(returns) == 1 and returns[0].value is not None:
                try:
                    return _academy_ast.literal_eval(returns[0].value)
                except Exception:
                    return None
    return None

_ACADEMY_HELPERS = {
    "academy_has_try": academy_has_try,
    "academy_has_except": academy_has_except,
    "academy_has_finally": academy_has_finally,
    "academy_defines_function": academy_defines_function,
    "academy_function_info": academy_function_info,
    "academy_function_has_if": academy_function_has_if,
    "academy_function_has_raise": academy_function_has_raise,
    "academy_function_has_try": academy_function_has_try,
    "academy_function_has_return": academy_function_has_return,
    "academy_function_has_loop": academy_function_has_loop,
    "academy_defines_class": academy_defines_class,
    "academy_class_bases": academy_class_bases,
    "academy_class_methods": academy_class_methods,
    "academy_banned_calls": academy_banned_calls,
    "academy_uses_calls": academy_uses_calls,
    "academy_imports": academy_imports,
    "academy_uses_attribute": academy_uses_attribute,
    "academy_uses_module": academy_uses_module,
    "academy_has_with_open": academy_has_with_open,
    "academy_has_with": academy_has_with,
    "academy_has_comprehension": academy_has_comprehension,
    "academy_has_loop": academy_has_loop,
    "academy_has_if": academy_has_if,
    "academy_has_raise": academy_has_raise,
    "academy_uses_assert": academy_uses_assert,
    "academy_top_level_names": academy_top_level_names,
    "academy_literal_return": academy_literal_return,
}
`;
