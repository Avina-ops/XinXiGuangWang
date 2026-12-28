# 新熙科技官网

使用 Vue 3、Vue Router、JavaScript 和 Vite。建议使用 Node.js 22 LTS 和 npm。

## 本地开发

在本目录运行以下命令，打开终端显示的本地网址。

```sh
npm ci
npm run dev
```

## 文件位置

- `src/main.js` 挂载应用，`src/router/index.js` 定义页面路由、标题及滚动位置。
- `src/layout/SiteNavigation.vue` 管理页头、移动菜单和楼层导航。
- `src/views/Home/index.vue` 组合六屏。各目录内的组件、数据和样式负责对应屏幕。
- `src/views/Home/styles/index.css` 按层叠顺序引入首页样式。首页与演示页通过根元素的 data-page 隔离。
- `src/views/BusinessFlow/` 管理八步演示，`steps.js` 保存步骤文案，`StepPreview.vue` 展示各步内容。
- `src/hooks/` 管理展开和返回、动画、轮播、键盘及滚轮事件。
- `public/website/` 保存图片，archive 存放历史素材，Logo 在 `public/logo-site.webp`。

| 首页目录   | 内容       | 常用编辑位置                            |
| ---------- | ---------- | --------------------------------------- |
| Hero       | 首屏       | HeroSection.vue、BrandEmblem.vue        |
| Platform   | 产品中心   | metrics.js、clouds.js、CloudCatalog.vue |
| Solutions  | 行业方案   | sectors.js、各行业 Detail 组件          |
| Technology | 技术架构   | layers.js                               |
| Services   | 服务版本   | plans.js、routes.js                     |
| Contact    | 咨询与页脚 | ContactSection.vue                      |

## 环境配置

接口地址不写死在代码里，统一由 Vite 环境变量 `VITE_API_BASE` 提供，页面请求为 `VITE_API_BASE + "/inquiries"` 和 `VITE_API_BASE + "/appointments"`。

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

将构建后的 `dist/` 内容部署到静态服务器。请通过 HTTP 访问，直接双击源码入口无法运行 Vue 模块。首页支持 / 和 /index.html，演示页支持 /business.html 及原有的 /业务流程演示.html。两个演示入口在构建时自动生成，共用同一份 Vue 代码。

## 回归检查

- 检查桌面导航、手机菜单、首页六屏和暂停动画。
- 展开产品中心，检查计数、三组产品、切换与返回。
- 打开行业详情，验证浏览器后退和关闭按钮。
- 切换架构层、打开四种服务方案，验证 Esc 返回。
- 从预约演示进入八步流程，测试方向键、步骤链接与返回咨询。

沿用原演示逻辑，开始诊断和咨询打开说明弹窗，未接入后端服务。

## 演示预约

首页和栏目页的预约入口先打开 business.html。演示页的「立即预约」和「预约专属演示」打开同一表单。服务端保存申请后返回编号，时间需要人工确认。

- 开发及预览使用 Vite 内置中间件，修改配置后重新启动已有开发服务。
- 生产环境在服务器运行 `node appointments.js`，默认监听 127.0.0.1:8787，可用 PORT 修改。将 POST /api/appointments 反向代理至该服务。咨询表单的 POST /api/inquiries 同样需要后端接收，可直接把 `src/newSite/server/inquiries.js` 挂到同一个 Node 服务上。只发布 dist 无法保存申请。
- 预约记录默认存入运行服务的用户主目录下的 .xinxi-appointments，每个申请一个 JSON 文件。回执编号为文件名前八位。可用 APPOINTMENT_DIR 指向独立的持久化私有目录，禁止放入网站公开目录。记录包含个人联系方式，上线时限制访问、设置保留期限，在代理层配置 HTTPS 和请求限流。
- 目前由工作人员查看记录、电话确认，不会自动通知销售或占用日历时段。
