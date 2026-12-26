// The outer page downloads only the fixed runtime. Student programs run inside a fresh
// worker in an opaque-origin iframe with no network access or access to the learner profile.
const wheel = 'sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl';
const files = ['python.js', 'python_stdlib.zip', 'pyodide-lock.json', 'pyodide.asm.wasm', wheel];
const shell = `<!doctype html><meta http-equiv="Content-Security-Policy"
content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'">
<script>
let worker;
onmessage = ({source,ports,data})=>{
 if(source!==parent)return;
 if(worker) worker.terminate();
 if(!ports.length)return;
 const port=ports[0];
 const url=URL.createObjectURL(new Blob([data.script],{type:"text/javascript"}));
 worker=new Worker(url);
 URL.revokeObjectURL(url);
 worker.onmessage=e=>port.postMessage(e.data);
 worker.onerror=()=>port.postMessage({error:'Could not start Python'});
 worker.postMessage(data.request);
};
</script>`;
let assets;
async function fetchRuntime() {
  const items = await Promise.all(
    files.map(async (name) => {
      const response = await fetch('assets/ict/' + name);
      if (!response.ok) throw Error('Missing ' + name);
      return [name, name === 'python.js' ? await response.text() : await response.arrayBuffer()];
    }),
  );
  return Object.fromEntries(items);
}
export function runner() {
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.setAttribute('sandbox', 'allow-scripts');
  const ready = new Promise((resolve) => {
    frame.onload = resolve;
  });
  frame.srcdoc = shell;
  document.body.append(frame);
  let cancel;
  function stop() {
    cancel?.();
  }
  return {
    stop,
    destroy() {
      stop();
      frame.remove();
    },
    run(code, inputs, page, onStart) {
      stop();
      return new Promise((resolve, reject) => {
        const pipe = new MessageChannel();
        let timer = setTimeout(() => finish(null, 'load'), 60000);
        function finish(data, error) {
          if (!cancel) return;
          clearTimeout(timer);
          pipe.port1.close();
          frame.contentWindow?.postMessage(null, '*');
          cancel = null;
          if (error) reject(Error(error));
          else resolve(data);
        }
        cancel = () => finish(null, 'stopped');
        const current = cancel;
        pipe.port1.onmessage = ({ data }) => {
          if (cancel !== current) return;
          if (data.ready) {
            onStart();
            clearTimeout(timer);
            timer = setTimeout(() => finish(null, 'timeout'), 4500);
          } else finish(data.results, data.error);
        };
        assets ??= fetchRuntime().catch((e) => {
          assets = null;
          throw e;
        });
        Promise.all([ready, assets])
          .then(([, pack]) => {
            if (cancel !== current) return;
            const { 'python.js': lib, ...buffers } = pack;
            frame.contentWindow.postMessage(
              {
                script: lib + '\n;(' + pythonWorker.toString() + ')();',
                request: { buffers, code, inputs, page },
              },
              '*',
              [pipe.port2],
            );
          })
          .catch(() => {
            if (cancel === current) finish(null, 'load');
          });
      });
    },
  };
}
function pythonWorker() {
  self.onmessage = async ({ data: { buffers, code, inputs, page } }) => {
    try {
      self.fetch = async (path) => {
        const name = String(path).split('/').pop();
        if (!Object.hasOwn(buffers, name)) throw Error('Offline');
        return new Response(buffers[name], {
          headers: {
            'Content-Type': name.endsWith('.wasm')
              ? 'application/wasm'
              : 'application/octet-stream',
          },
        });
      };
      const py = await self.loadPyodide({
        indexURL: 'https://runtime.invalid/',
        jsglobals: Object.create(null),
      });
      if (page === 75 || page === 'sql') await py.loadPackage('sqlite3');
      py.globals.set('_source', code);
      py.globals.set('_page', page);
      py.globals.set('_inputs', JSON.stringify(inputs));
      self.postMessage({ ready: true });
      const results = py.runPython(`
import io, sys, json, traceback, contextlib
class Output(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 8000:
            raise ValueError("Output exceeds 8000 characters")
        return super().write(text)
def run_case(text):
    out = Output()
    env = {"__name__":"__main__"}
    err = ""
    line = 0
    sys.stdin = io.StringIO(text + "\\n")
    try:
        if _page == 74:
            with open("marks.csv","w",encoding="utf-8") as file:
                file.write(text+"\\n")
        if _page == 75:
            import sqlite3
            db = env["db"] = sqlite3.connect(":memory:")
            db.execute("CREATE TABLE Result(mark INTEGER)")
            db.executemany("INSERT INTO Result VALUES (?)",[(x,) for x in [35,40,60,85]])
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            exec(compile(_source,"main.py","exec"),env)
    except BaseException as ex:
        lines = [f.lineno for f in traceback.extract_tb(ex.__traceback__) if f.filename == "main.py"]
        line = getattr(ex,"lineno",None) or (lines[-1] if lines else 0)
        err = type(ex).__name__ + ": " + str(ex)[:500]
    return dict(output=out.getvalue().rstrip(),error=err,line=line)
json.dumps([run_case(case) for case in json.loads(_inputs)])
`);
      self.postMessage({ results: JSON.parse(results) });
    } catch (e) {
      self.postMessage({ error: String(e).slice(0, 400) });
    }
  };
}
