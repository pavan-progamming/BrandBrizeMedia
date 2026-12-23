import { defineConfig } from "vite";
import { globSync, readFileSync } from "node:fs";

export default defineConfig(({ mode }) => {
  const base = mode === "pages" ? "/BrandBrizeMedia/" : "/";
  return {
    base,
    appType: "mpa",
    plugins: [{
      name: "shared-navigation",
      transformIndexHtml: {
        order: "pre",
        handler(html, ctx) {
          const current = ctx.path.replace(/index\.html$/, "");
          return html.replace(/<!-- (header|footer) -->/g, (_, part) => {
            const markup = (part === "header" ? readFileSync("src/loader.html", "utf8") : "") +
              readFileSync("src/" + part + ".html", "utf8");
            return part === "header" ? markup.replace('href="' + current + '"', 'aria-current="page" href="' + current + '"') : markup;
          }).replace(/(<a\s[^>]*?href=")\/(?!\/)/g, "$1" + base);
        },
      },
    }],
    build: {
      rollupOptions: {
        input: globSync(["index.html", "{about,services,process,work,contact,privacy}/index.html", "services/*/index.html"]).map(file => file.replaceAll("\\", "/")),
      },
    },
  };
});
