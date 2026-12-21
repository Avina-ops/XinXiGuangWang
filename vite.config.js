import { inquiries } from "./src/newSite/server/inquiries.js";
import { appointments } from "./appointments.js";
import { channels } from "./src/channels.js";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { copyFileSync } from "node:fs";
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
  writeBundle: ({ dir }) => {
    for (const file of homePages) {
      copyFileSync(join(dir, "home/index.html"), join(dir, "home", file));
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
