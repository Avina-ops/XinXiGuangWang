import { appointments } from "./appointments.js";
import { channels } from "./src/channels.js";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { copyFileSync } from "node:fs";
import { join } from "node:path";

const entries = ["business.html", "业务流程演示.html", ...channels.map(item => item.id + ".html")];
const staticEntries = {
  name: "static-entries",
  configurePreviewServer(server) { server.middlewares.use(appointments); },
  configureServer: (server) => {
    server.middlewares.use(appointments);
    server.middlewares.use((req, res, next) => {
      if (entries.some(file => "/" + encodeURIComponent(file) === req.url.split("?")[0]))
        req.url = "/index.html";
      next();
    });
  },
  writeBundle: ({ dir }) => {
    for (const file of entries) {
      copyFileSync(join(dir, "index.html"), join(dir, file));
    }
  },
};
export default defineConfig({ base: "./", plugins: [vue(), staticEntries] });
