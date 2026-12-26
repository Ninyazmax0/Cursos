const fs = require('fs');
const path = require('path');
const dir = process.cwd();
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
for (const f of files) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8');
  const extScripts = (s.match(/<script[^>]+src="[^"]+"/g) || []).length;
  const links = (s.match(/<link[^>]+href="[^"]+"/g) || []).length;
  const inlineScripts = [...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)];
  let inlineBytes = 0;
  for (const m of inlineScripts) inlineBytes += m[1].length;
  const monaco = /monaco|jsdelivr|unpkg/.test(s);
  const imgs = (s.match(/<img[^>]+>/g) || []).length;
  console.log(`${f}: bytes=${s.length} extScripts=${extScripts} links=${links} inlineScriptBytes=${inlineBytes} monacoRef=${monaco} imgs=${imgs}`);
}
