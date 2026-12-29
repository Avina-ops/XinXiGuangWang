# 新熙科技官网

使用 Vue 3、Vue Router、JavaScript 和 Vite。建议使用 Node.js 22 LTS 和 npm。

## 本地开发

在本目录运行以下命令，打开终端显示的本地网址。

```sh
npm ci
npm run dev
```

## 版本入口

- 新版开发使用 /home/index.html，源码在 src/newSite/，图片在 public/website/。
- “查看原版”打开 /original/index.html，保留 6a2c004 的页面和动画。快照使用 src/originalSite/ 和 public/original-assets/，原版导航可返回新版。/original.html 兼容旧书签。
- 两版共用 Vue、Vite 与咨询服务。新增页面时同步检查 vite.config.js 中的静态页面列表和预加载配置。

## 环境配置

接口地址不写死在代码里，统一由 Vite 环境变量 `VITE_API_BASE` 提供，页面请求为 `VITE_API_BASE + "/inquiries"`。

| 文件               | 生效命令                        | 默认值 | 说明                               |
| ------------------ | ------------------------------- | ------ | ---------------------------------- |
| `.env.development` | `npm run dev`、`npm run preview` | `/api` | 本地由 Vite 中间件接收并保存申请    |
| `.env.production`  | `npm run build`                 | `/api` | 线上由服务器把 `/api` 反向代理到后端 |

- 值末尾不带斜杠。后端使用独立域名时只改 `.env.production`，例如 `VITE_API_BASE=https://api.example.com/api`，不需要改业务代码。
- 网站部署在子目录时改成子目录地址，例如 `VITE_API_BASE=/newsite/api`。
- 构建前先在测试环境用 `npm run build` 加 `npm run preview` 回归表单提交，再发布 `dist/`。

## 构建与部署

```sh
npm run build
npm run preview
```

将构建后的 `dist/` 内容部署到静态服务器。请通过 HTTP 访问，直接双击源码入口无法运行 Vue 模块。两版子页面均生成独立 HTML 入口。生产环境需配置 /api/inquiries 后端，静态文件本身不能接收咨询。
