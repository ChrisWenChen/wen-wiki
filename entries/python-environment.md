---
{
  "title": "Checking that Python and pip use the same environment",
  "summary": "Use the interpreter and pip paths to diagnose packages that install successfully but still fail to import.",
  "updated": "2026-11-28",
  "aliases": ["virtualenv", "venv", "conda", "ModuleNotFoundError"],
  "sample": true
}
---
In the terminal where you run your code, check the paths of the interpreter and its package manager.

```sh
python -c "import sys; print(sys.executable)"
python -m pip --version
```

Once you have confirmed the paths point to the intended environment, use that interpreter to install the package and check that it imports.

```sh
python -m pip install numpy
python -c "import numpy; print(numpy.__file__)"
```

In Jupyter, check `sys.executable` inside the notebook and choose the kernel that uses the intended interpreter.
