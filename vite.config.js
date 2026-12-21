import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { copyFileSync } from "node:fs";
import { join } from "node:path";

// 静态服务器直接打开演示链接时也能加载 Vue 入口。
const businessEntry = {
  name: "business-entry",
  configureServer: (server) => {
    server.middlewares.use((req, res, next) => {
      if (
        [
          "/business.html",
          "/" + encodeURIComponent("业务流程演示.html"),
        ].includes(req.url.split("?")[0])
      )
        req.url = "/index.html";
      next();
    });
  },
  writeBundle: ({ dir }) => {
    for (const file of ["business.html", "业务流程演示.html"]) {
      copyFileSync(join(dir, "index.html"), join(dir, file));
    }
  },
};
export default defineConfig({ base: "./", plugins: [vue(), businessEntry] });
