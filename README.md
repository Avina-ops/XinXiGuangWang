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
- `public/website/` 保存图片，archive 存放历史素材，Logo 在 `public/logo.png`。

| 首页目录   | 内容       | 常用编辑位置                            |
| ---------- | ---------- | --------------------------------------- |
| Hero       | 首屏       | HeroSection.vue、BrandEmblem.vue        |
| Platform   | 产品中心   | metrics.js、clouds.js、CloudCatalog.vue |
| Solutions  | 行业方案   | sectors.js、各行业 Detail 组件          |
| Technology | 技术架构   | layers.js                               |
| Services   | 服务版本   | plans.js、routes.js                     |
| Contact    | 咨询与页脚 | ContactSection.vue                      |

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
