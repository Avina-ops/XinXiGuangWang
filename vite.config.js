import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { inquiries } from "./src/newSite/server/inquiries.js";
import { appointments } from "./appointments.js";
import { aiApps } from "./src/newSite/data/aiApps.js";

const homePages = [
  "products.html",
  "geo.html",
  "solutions.html",
  "technology.html",
  "cases.html",
  "about.html",
  "news.html",
  "contact.html",
  "demo.html",
];
const sites = { home: "newSite", original: "originalSite" };
const pagesFor = (site) =>
  site === "home"
    ? [
        ...homePages,
        ...aiApps.map((app) => app.path.slice(1)),
        "geo-new.html",
        "geo-old.html",
        "geo-functions.html",
        "geo-service.html",
        "geo-overseas.html",
        "geo-report.html",
      ]
    : homePages;

function redirectLegacy(req, res, next) {
  const [path, query] = req.url.split(/\?(.*)/);
  const match = path.match(
    /^\/(?:new-GuangWang\/(?:home\/)*|(?:home\/){2,})(index|products|geo)?(?:\.html)?$/,
  );
  if (!match && path !== "/" && path !== "/index.html") return next();
  const target = match?.[1] || "index";
  res.writeHead(302, {
    Location: "/home/" + target + ".html" + (query ? "?" + query : ""),
  });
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
      const [path, query] = req.url.split(/\?(.*)/);
      for (const site of Object.keys(sites)) {
        if (pagesFor(site).some((file) => "/" + site + "/" + file === path)) {
          req.url = "/" + site + "/index.html" + (query ? "?" + query : "");
        }
      }
      next();
    });
  },
  writeBundle: ({ dir }, bundle) => {
    for (const [site, source] of Object.entries(sites)) {
      const assets = site === "original" ? "/original-assets" : "";
      const template = readFileSync(join(dir, site, "index.html"), "utf8");
      // 只预加载当前路由的资源，等 Vue 与路由初始化完成后再加载其它页面
      const routes = new Map();
      for (const chunk of Object.values(bundle)) {
        if (!chunk.facadeModuleId?.includes("/" + source + "/")) continue;
        const view = chunk.facadeModuleId.match(
          /\/views\/(\w+)\/index\.vue$/,
        )?.[1];
        if (view) routes.set(view.toLowerCase(), chunk);
      }
      for (const file of ["index.html", ...pagesFor(site)]) {
        const page = file.replace(".html", "");
        const route = routes.get(
          {
            index: "home",
            "geo-new": "geo",
            "geo-functions": "geofunctions",
            demo: "contact",
          }[page] || page,
        );
        const hints = [
          `<link rel="preload" as="image" href="${assets}/logo-site.webp">`,
        ];
        // 新版首页各页面首屏均为渐变/CSS 图形，只有关于我们页使用横幅底图
        const hero =
          site === "original"
            ? {
                index: "hero-home-sky",
                technology: "hero-technology",
                solutions: "hero-solutions",
                geo: "hero-geo",
                cases: "hero-solutions",
                about: "global",
              }[page]
            : page === "about"
              ? "global"
              : null;
        if (site === "home" && (page === "geo" || page.startsWith("geo-"))) {
          hints.push(
            '<link rel="preload" as="image" href="/website/geo-hero-atlas.webp" fetchpriority="high">',
          );
        }
        if (hero) {
          hints.push(
            `<link rel="preload" as="image" fetchpriority="high" media="(max-width: 1000px)" href="${assets}/website/${hero}-small.webp">`,
          );
          hints.push(
            `<link rel="preload" as="image" fetchpriority="high" media="not all and (max-width: 1000px)" href="${assets}/website/${hero}.webp">`,
          );
        }
        if (route) {
          hints.push(
            `<link rel="modulepreload" crossorigin href="../${route.fileName}">`,
          );
          for (const css of route.viteMetadata.importedCss) {
            hints.push(
              `<link rel="preload" as="style" crossorigin href="../${css}">`,
            );
          }
        }
        writeFileSync(
          join(dir, site, file),
          template.replace("</head>", hints.join("\n    ") + "\n  </head>"),
        );
      }
    }
  },
};

export default defineConfig({
  appType: "mpa",
  base: "./",
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "original.html",
        "home/index.html",
        "original/index.html",
      ],
    },
  },
  plugins: [vue(), staticEntries],
});
