/**
 * Python Code Executor using Pyodide
 * Provides a safe environment to run Python code in the browser
 */

let pyodideReady: Promise<any> | null = null;

/**
 * Initialize Pyodide
 */
export async function initPyodide() {
  if (pyodideReady) {
    return pyodideReady;
  }

  pyodideReady = (async () => {
    try {
      // @ts-ignore
      const { loadPyodide } = await import('pyodide');
      const pyodide = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.4/full/',
      });
      return pyodide;
    } catch (error) {
      console.error('Failed to initialize Pyodide:', error);
      throw error;
    }
  })();

  return pyodideReady;
}

/**
 * Execute Python code and capture output
 */
export async function executePythonCode(code: string): Promise<{
  output: string;
  error: string | null;
}> {
  try {
    const pyodide = await initPyodide();

    // Capture stdout and stderr
    const output: string[] = [];
    const errors: string[] = [];

    // Create a custom print function that captures output
    pyodide.globals.set('__output__', output);
    pyodide.globals.set('__errors__', errors);

    // Redirect print to our capture function
    const setupCode = `
import sys
import io
from contextlib import redirect_stdout, redirect_stderr

__stdout_capture__ = io.StringIO()
__stderr_capture__ = io.StringIO()

def print(*args, **kwargs):
    sep = kwargs.get('sep', ' ')
    end = kwargs.get('end', '\\n')
    message = sep.join(str(arg) for arg in args) + end
    __output__.append(message)
    sys.__stdout__.write(message)
`;

    // Execute setup code
    pyodide.runPython(setupCode);

    // Execute user code
    try {
      const result = pyodide.runPython(code);
      const capturedOutput = pyodide.globals.get('__output__');
      const outputStr = capturedOutput
        .toJs()
        .join('')
        .trim();

      return {
        output: outputStr || 'Code executed successfully (no output)',
        error: null,
      };
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      return {
        output: '',
        error: errorMsg,
      };
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return {
      output: '',
      error: `Execution error: ${errorMsg}`,
    };
  }
}

/**
 * Check if Pyodide is available in the browser
 */
export function isPyodideAvailable(): boolean {
  try {
    // Check if we can load from CDN
    return typeof fetch !== 'undefined';
  } catch {
    return false;
  }
}

/**
 * Get Pyodide version info
 */
export async function getPyodideInfo() {
  try {
    const pyodide = await initPyodide();
    return {
      pythonVersion: pyodide.runPython('import sys; sys.version'),
      pyodideVersion: '0.29.4',
    };
  } catch (error) {
    return null;
  }
}
