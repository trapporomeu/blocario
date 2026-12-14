// Servidor de desenvolvimento: serve o site e as rotas /api como a Vercel faz.
//   npm run dev          -> http://localhost:8417
// Sem DATABASE_URL usa o banco local (PGlite). Com DATABASE_URL usa o Neon.
import { createServer } from "node:http";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// carrega .env.local / .env se existirem (formato CHAVE=valor)
for (const arq of [".env.local", ".env"]) {
  if (!existsSync(arq)) continue;
  for (const linha of readFileSync(arq, "utf8").split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const RAIZ = resolve(".");
const PORTA = Number(process.env.PORT) || 8417;
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm", ".epk": "application/octet-stream", ".ico": "image/x-icon"
};

function adaptar(res) {
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (o) => { res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(o)); return res; };
  return res;
}

async function lerCorpo(req) {
  const partes = [];
  let total = 0;
  for await (const p of req) {
    total += p.length;
    if (total > 4.5 * 1024 * 1024) throw Object.assign(new Error("corpo grande demais"), { status: 413 });
    partes.push(p);
  }
  const texto = Buffer.concat(partes).toString("utf8");
  try { return texto ? JSON.parse(texto) : {}; } catch { return texto; }
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  adaptar(res);
  try {
    if (url.pathname.startsWith("/api/")) {
      const nome = url.pathname.slice(5).replace(/\/$/, "");
      const arq = join(RAIZ, "api", nome + ".js");
      if (!/^[a-z0-9-]+$/.test(nome) || !existsSync(arq)) return res.status(404).json({ erro: "Rota não encontrada." });
      req.query = Object.fromEntries(url.searchParams);
      req.body = ["POST", "PUT", "PATCH"].includes(req.method) ? await lerCorpo(req) : undefined;
      const mod = await import(pathToFileURL(arq).href);
      return await mod.default(req, res);
    }

    let caminho = normalize(join(RAIZ, decodeURIComponent(url.pathname)));
    if (!caminho.startsWith(RAIZ) || /[\\/](\.|node_modules|api|db)([\\/]|$)/.test(caminho.slice(RAIZ.length))) {
      return res.status(404).end("404");
    }
    // like Vercel's cleanUrls: "/x.html" goes to "/x", "/x/index.html" to "/x/", and "/x" opens x.html
    if (/\.html$/.test(url.pathname) && existsSync(caminho) && !statSync(caminho).isDirectory()) {
      const limpo = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
      res.statusCode = 308; res.setHeader("Location", limpo + url.search); return res.end();
    }
    const pasta = existsSync(caminho) && statSync(caminho).isDirectory();
    if (existsSync(caminho + ".html") && (!existsSync(caminho) || (pasta && !url.pathname.endsWith("/")))) caminho += ".html";
    else if (existsSync(caminho) && statSync(caminho).isDirectory()) caminho = join(caminho, "index.html");
    if (!existsSync(caminho)) return res.status(404).end("404");
    const st = statSync(caminho);
    res.setHeader("Content-Type", TIPOS[extname(caminho).toLowerCase()] || "application/octet-stream");
    res.setHeader("Content-Length", st.size);
    res.setHeader("Cache-Control", "no-cache");
    if (req.method === "HEAD") return res.end();
    createReadStream(caminho).pipe(res);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.status(e.status || 500).json({ erro: e.message });
  }
}).listen(PORTA, () => console.log(`CoalLauncher rodando em http://localhost:${PORTA}/`));
