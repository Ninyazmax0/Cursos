# Verification report

## Checks executed

- JavaScript syntax: `node --check` over the game source, worker, SDK, scripts, examples and tests.
- Python syntax: `python -m py_compile` over the worker API and Python tests.
- Automated suite: `npm test` (Node unit tests, real Pyodide/WebAssembly integration tests, and CPython API tests).
- Real Python runtime: the bundled Pyodide 314.0.8 distribution starts inside Node.js and reports Python 3.14.2.
- Mission simulation: all 16 configured solution programs execute through `src/runtime/api.py` on the real Pyodide runtime; tests inspect the resulting world JSON and evaluate each mission's configured goal predicates.
- Error diagnostics: the real runtime test verifies a `NameError` includes the user's source line and an educational explanation; CPython tests also cover syntax errors, line budgets, imports and collision behavior.
- Production build: `npm run build` creates `dist/` and copies the bundled Pyodide runtime into it.
- Static serving: the included server is checked for the entry page, modules, catalog, Python API, worker, CSS, atlas, Pyodide module, lock file and WebAssembly MIME type.

## Environment and limits

- Pyodide's runtime core and Python standard library are self-hosted from `vendor/pyodide/`; the project does not require a CDN or external download to initialize Python.
- The compact local runtime is approximately 13 MB. Optional third-party wheels are not bundled; add the selected wheel and all dependencies from the matching Pyodide distribution before enabling new imports.
- Real Pyodide execution is verified in Node.js using the bundled WebAssembly runtime. This validates Python and all mission solutions; it does not replace a full visual browser acceptance test.
- Chromium may be restricted by the container's browser policy, so final visual inspection must be repeated in a normal target browser.

See `SECURITY.md` for the additional controls required before accepting hostile user code on a public service.
