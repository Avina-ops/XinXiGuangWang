import { inquiries } from "./src/newSite/server/inquiries.js";
import { appointments } from "./appointments.js";
import { channels } from "./src/channels.js";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const homePages = ["products.html", "geo.html", "solutions.html", "technology.html", "cases.html", "about.html", "news.html", "contact.html", "demo.html"];
const entries = ["business.html", "业务流程演示.html", ...channels.map(item => item.id + ".html")];
function redirectLegacy(req, res, next) {
  const [path, query] = req.url.split(/\?(.*)/);
  const match = path.match(/^\/(?:new-GuangWang\/(?:home\/)*|(?:home\/){2,})(index|products|geo)?(?:\.html)?$/);
  if (!match && path !== "/" && path !== "/index.html") return next();
  const target = match?.[1] || "index";
  res.writeHead(302, { Location: "/home/" + target + ".html" + (query ? "?" + query : "") });
  res.end();
}

const staticEntries = {
  name: "static-entries",
  configurePreviewServer(server) {
    server.middlewares.use(redirectLegacy);
    server.middlewares.use(inquiries);
    server.middlewares.use(appointments);
  },
  configureServer: (server) => {
    server.middlewares.use(redirectLegacy);
    server.middlewares.use(inquiries);
    server.middlewares.use(appointments);
    server.middlewares.use((req, res, next) => {
      if (entries.some(file => "/" + encodeURIComponent(file) === req.url.split("?")[0]))
        req.url = "/original.html";
      if (homePages.some(file => "/home/" + file === req.url.split("?")[0]))
        req.url = "/home/index.html";
      next();
    });
  },
  writeBundle: ({ dir }, bundle) => {
    const template = readFileSync(join(dir, "home/index.html"), "utf8");
    // Start only the current route's downloads while Vue and the router initialize.
    const routes = new Map();
    for (const chunk of Object.values(bundle)) {
      const view = chunk.facadeModuleId?.match(/\/newSite\/views\/(\w+)\/index\.vue$/)?.[1];
      if (view) routes.set(view.toLowerCase(), chunk);
    }
    for (const file of ["index.html", ...homePages]) {
      const page = file.replace(".html", "");
      const route = routes.get(({ index: "home", demo: "contact" })[page] || page);
      const hints = ['<link rel="preload" as="image" href="/logo-site.webp">'];
      const hero = {
        index: "hero-home-sky",
        technology: "hero-technology",
        solutions: "hero-solutions",
        geo: "hero-geo",
        cases: "hero-solutions",
        about: "global",
      }[page];
      if (hero) {
        hints.push(`<link rel="preload" as="image" fetchpriority="high" media="(max-width: 1000px)" href="/website/${hero}-small.webp">`);
        hints.push(`<link rel="preload" as="image" fetchpriority="high" media="not all and (max-width: 1000px)" href="/website/${hero}.webp">`);
      }
      if (route) {
        hints.push(`<link rel="modulepreload" crossorigin href="../${route.fileName}">`);
        for (const css of route.viteMetadata.importedCss) {
          hints.push(`<link rel="preload" as="style" crossorigin href="../${css}">`);
        }
      }
      writeFileSync(join(dir, "home", file), template.replace("</head>", hints.join("\n    ") + "\n  </head>"));
    }
    for (const file of entries) {
      copyFileSync(join(dir, "original.html"), join(dir, file));
    }
  },
};
export default defineConfig({
  appType: "mpa",
  base: "./",
  build: {
    rollupOptions: { input: ["index.html", "original.html", "home/index.html"] },
  },
  plugins: [vue(), staticEntries],
});
