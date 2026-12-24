import { defineConfig } from "vite";
import { globSync, readFileSync } from "node:fs";

import { createHash } from "node:crypto";

// Keep each coded frame intact. Send the first fragment of each loop before any tails.
function packLoops() {
  const rounds: Buffer[][] = [];
  const sizes: [string, number[]][] = [];
  for (const path of globSync("src/loops/*.m4v").sort()) {
    const name = path.split(/[\\/]/).pop()!.slice(0, -4);
    const file = readFileSync(path);
    const avc = file.indexOf("avcC");
    if (avc < 0 || file.toString("hex", avc + 5, avc + 8) !== "64001e") continue;
    const offsets: number[] = [];
    for (let pos = 0; pos + 8 <= file.length;) {
      const length = file.readUInt32BE(pos);
      if (length < 8 || pos + length > file.length) break;
      if (file.toString("ascii", pos + 4, pos + 8) === "moof") offsets.push(pos);
      pos += length;
    }
    if (offsets.length < 2) continue;
    offsets[0] = 0; // Include initialization boxes with the first frames.
    sizes.push([name, offsets.map((start, i) => {
      const part = file.subarray(start, offsets[i+1]);
      (rounds[i] ??= []).push(part);
      return part.length;
    })]);
  }
  const source = Buffer.concat(rounds.flat());
  const fileName = "assets/strip-" + createHash("sha256").update(source).digest("hex").slice(0, 12) + ".bin";
  return {source, fileName, sizes};
}

export default defineConfig(({ mode, command }) => {
  if (command === "build") {
    const previews = new Set(globSync("src/preview/*.{mp4,webm}").map(file => file.slice(0, file.lastIndexOf("."))));
    for (const loop of globSync("src/loops/*.m4v")) {
      if (!previews.has(loop.replace("loops", "preview").slice(0, -4))) {
        throw Error("Remove the unused loop or restore its public preview: " + loop);
      }
    }
  }
  const pack = command === "build" ? packLoops() : null;
  const base = mode === "pages" ? "/BrandBrizeMedia/" : "/";
  return {
    base,
    // Keep the local originals outside the development server's public paths.
    server: { fs: { deny: [".env", ".env.*", "*.{crt,pem,key}", "**/.git/**", "**/src/reels/**", "**/private/**"] } },
    define: { __STRIP__: JSON.stringify(pack?.source.length ? { url: base + pack.fileName, sizes: pack.sizes } : null) },
    appType: "mpa",
    plugins: [{
      name: "shared-navigation",
      buildStart() {
        if (pack?.source.length) this.emitFile({type:"asset", fileName:pack.fileName, source:pack.source});
      },
      transformIndexHtml: {
        order: "pre",
        handler(html, ctx) {
          const current = ctx.path.replace(/index\.html$/, "");
          if (!ctx.server) {
            const policy = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; media-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'";
            html = html.replace('<head>', '<head>\n  <meta http-equiv="Content-Security-Policy" content="' + policy + '">');
          }
          return html.replace(/<!-- (header|footer) -->/g, (_, part) => {
            const markup = (part === "header" ? readFileSync("src/loader.html", "utf8") : "") +
              readFileSync("src/" + part + ".html", "utf8");
            return part === "header" ? markup.replace('href="' + current + '"', 'aria-current="page" href="' + current + '"') : markup;
          }).replace(/(<a\s[^>]*?href=")\/(?!\/)/g, "$1" + base);
        },
      },
    }],
    build: {
      // public/ contains only the fallback studies.
      copyPublicDir: !globSync("src/intro/reel.{mp4,webm}").length || !globSync("src/preview/*.{mp4,webm}").length,
      rollupOptions: {
        input: globSync(["index.html", "{about,services,process,work,contact,privacy,terms}/index.html", "services/*/index.html"]).map(file => file.replaceAll("\\", "/")),
      },
    },
  };
});
