"""Comprueba con ast que todo testCode y todas las soluciones compilan.

Uso: python scripts/check-testcode.py
Lee el dump que genera `node scripts/validate-course.mjs`.
"""

import ast
import json
import os
import pathlib
import sys

DUMP = pathlib.Path(os.environ.get("COURSE_DUMP") or pathlib.Path(__file__).with_name(".testcode-dump.json"))


def parse_block(label, code, problems):
    if not code.strip():
        return
    try:
        ast.parse(code)
    except SyntaxError as exc:
        problems.append(f"{label}: SyntaxError linea {exc.lineno}: {exc.msg}")
        return
    tree = ast.parse(code)
    appended = any(
        isinstance(node, ast.Call)
        and isinstance(node.func, ast.Attribute)
        and node.func.attr == "append"
        for node in ast.walk(tree)
    )
    if label.endswith("::testCode") and not appended:
        problems.append(f"{label}: el testCode no llama a __TEST_RESULTS__.append")


def main():
    if not DUMP.exists():
        print(f"No existe {DUMP}. Ejecuta antes: node scripts/validate-course.mjs")
        return 1

    data = json.loads(DUMP.read_text(encoding="utf-8"))
    problems = []
    checked = 0
    for level_id, payload in data.items():
        parse_block(f"{level_id}::testCode", payload.get("testCode", ""), problems)
        parse_block(f"{level_id}::referenceSolution", payload.get("referenceSolution", ""), problems)
        parse_block(f"{level_id}::trapSolution", payload.get("trapSolution", ""), problems)
        parse_block(f"{level_id}::setupCode", payload.get("setupCode", ""), problems)
        parse_block(f"{level_id}::cleanupCode", payload.get("cleanupCode", ""), problems)
        checked += 1

    if problems:
        print("PYTHON INVALIDO")
        for problem in problems:
            print("  - " + problem)
        print(f"\n{len(problems)} problema(s) en {checked} nivel(es).")
        return 1

    print(f"PYTHON OK: {checked} nivel(es) con testCode y soluciones validas.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
