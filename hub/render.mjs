// Transparent WebP renders for the hub. The page is changed in memory only. Usage: node hub/render.mjs [cutaway] [exploded] [target]
// Needs Node 22+, Chrome and Python with Pillow. Approach copied from the hub's scripts/render-devices.mjs.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { spawn, execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(here, '..');
const only = process.argv.slice(2), want = (k) => !only.length || only.includes(k);
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const swap = (s, a, b, label) => { const out = s.replace(a, () => b); if (out === s) throw new Error('page changed, pattern not found: ' + label); return out; };
function transparent(html) {
  let h = swap(html.replace(/\r\n/g, '\n'), 'antialias: false, preserveDrawingBuffer: true', 'antialias: false, alpha: true, preserveDrawingBuffer: true', 'alpha renderer');
  h = swap(h, /function insets\(\)\s*\{[\s\S]*?\r?\n\}/, 'function insets() { return { l: 0, r: 0, t: 0, b: 0 }; }', 'insets');
  h = swap(h, 'renderer.setRenderTarget(output); renderer.render(postScene, postCam);', 'renderer.setRenderTarget(output); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(postScene, postCam);', 'clear');
  // Colour is premultiplied in this pass: without a backdrop the page's own alpha is what is left.
  h = swap(h, 'vec3 bg = backgroundAt(px);\n        if (uHolo', 'vec3 bg = vec3(0.0);\n        if (uHolo', 'empty sky');
  h = swap(h, 'backgroundAt(px) * (1.0 - col.a) + col.rgb', 'col.rgb', 'glass');
  return swap(h, 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), 1.0);', 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), clamp(col.a, 0.0, 1.0));', 'alpha');
}
const srv = http.createServer((q, r) => {
  const rel = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html', full = path.join(ROOT, rel);
  if (!full.startsWith(ROOT) || !fs.existsSync(full)) { r.writeHead(404); r.end(); return; }
  const body = fs.readFileSync(full); r.writeHead(200, { 'content-type': TYPES[path.extname(full)] || 'application/octet-stream', 'cache-control': 'no-store' });
  r.end(rel === 'index.html' ? transparent(body.toString('utf8')) : body);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), prof = fs.mkdtempSync(path.join(os.tmpdir(), 'nif-hub-')), raw = fs.mkdtempSync(path.join(os.tmpdir(), 'nif-raw-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
let failed = 0;
try {
  let url; for (let i = 0; i < 80 && !url; i++) { await sleep(250); try { const port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; url = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch { /* starting */ } }
  if (!url) throw new Error('Chrome did not start');
  const ws = new WebSocket(url), wait = new Map(); let id = 0; await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') console.log('[page]', d.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 300)); if (wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } });
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (js) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{const A=window.__app;${js}})()`, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400)); return r.result?.result?.value; };
  await send('Page.enable'); await send('Runtime.enable'); await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send('Emulation.setDeviceMetricsOverride', { width: 1500, height: 1200, deviceScaleFactor: 2, mobile: false });
  await send('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/index.html` });
  let ready = false; for (let i = 0; i < 160 && !ready; i++) { await sleep(150); ready = await run('return !!(A&&A.ready&&A.ready())').catch(() => false); }
  if (!ready) throw new Error('page not ready');
  const css = 'html,body,.app,#card,#stage,#canvas{background:transparent!important;border:0!important}body>*:not(.app),.app>*:not(#card),#card>*:not(#stage),#stage>*:not(#canvas){display:none!important}.app,#card,#stage{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;display:block!important;margin:0!important;padding:0!important}#canvas{width:100vw!important;height:100vh!important;display:block!important}';
  await run(`document.head.insertAdjacentHTML('beforeend','<style>${css}</style>');dispatchEvent(new Event('resize'))`); await sleep(500);
  const SHOTS = {
    cutaway: `A.setTheme('lab');A.setStage('chamber');A.setMode('cut');A.setBeams(true);A.homeView()`,
    exploded: `A.setTheme('lab');A.setStage('chamber');A.setMode('explode');A.homeView()`,
    target: `A.setTheme('lab');A.setStage('target');A.setMode('cut');A.setBeams(true);A.homeView();await new Promise(r=>setTimeout(r,900));A.goal.zoom*=0.66;A.setBeams(false);A.setBeams(true)`
  };
  for (const [name, js] of Object.entries(SHOTS)) {
    if (!want(name)) continue; await run(js); await sleep(1200);
    for (let i = 0; i < 80 && !(await run('return !!A.still()')); i++) await sleep(100);
    await sleep(600); const s = await send('Page.captureScreenshot', { format: 'png', fromSurface: true, clip: { x: 0, y: 0, width: 1500, height: 1200, scale: 1 } });
    fs.writeFileSync(path.join(raw, name + '.png'), Buffer.from(s.result.data, 'base64'));
  }
  ws.close();
  execFileSync('python', ['-c', `
import os,sys
from PIL import Image
raw,out=sys.argv[1:3]
for f in sorted(os.listdir(raw)):
    n=f[:-4]; im=Image.open(os.path.join(raw,f)).convert('RGBA'); w,h=im.size
    assert all(im.getpixel(p)[3]==0 for p in ((0,0),(w-1,0),(0,h-1),(w-1,h-1))), n+': background is not transparent'
    box=im.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox(); assert box, n+': empty'
    assert box[0]>0 and box[1]>0 and box[2]<w and box[3]<h, n+': the drawing touches the edge %s'%(box,)
    c=im.crop(box); cw,ch=c.size
    if n=='cutaway':
        for s in (1800,900,240):
            p=os.path.join(out,'hero-nif-cutaway%s.webp'%('' if s==1800 else '-%d'%s)); c.resize((s,round(ch*s/cw)),Image.LANCZOS).save(p,'WEBP',quality=86,method=6); print(p,s,'from',cw,os.path.getsize(p))
    k=min(980/cw,980/ch); c=c.resize((round(cw*k),round(ch*k)),Image.LANCZOS); sq=Image.new('RGBA',(1100,1100)); sq.paste(c,((1100-c.width)//2,(1100-c.height)//2))
    p=os.path.join(out,'nif-%s.webp'%n); sq.save(p,'WEBP',quality=90,method=6); print(p,os.path.getsize(p))
`, raw, here], { stdio: 'inherit' });
} catch (e) { failed = 1; console.error(String(e.stack || e).slice(0, 1200)); }
finally { chrome.kill(); srv.close(); await sleep(400); for (const d of [prof, raw]) try { fs.rmSync(d, { recursive: true, force: true }); } catch { /* Chrome may still hold a file */ } }
process.exit(failed);
