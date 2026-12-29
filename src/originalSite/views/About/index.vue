<template>
  <PageBanner
    class="about-hero"
    label="ABOUT US"
    title="关于我们"
    intro="专注于人工智能与营销科技的融合创新，连接全球市场与本土商业实践，以技术、创意与专业服务，助力企业开拓市场、连接客户、实现持续增长。"
  >
    <template #backdrop>
      <div class="office-scenes" aria-hidden="true"></div>
      <div class="hero-mesh" aria-hidden="true"></div>
      <div class="hero-orbits" aria-hidden="true">
        <span class="orbit-ring"></span>
        <span class="orbit-ring orbit-ring--inner"></span>
        <span class="orbit-ring orbit-ring--arc"></span>
        <span class="orbit-dot"></span>
        <span class="orbit-dot orbit-dot--inner"></span>
        <span class="orbit-mark orbit-mark--a"></span>
        <span class="orbit-mark orbit-mark--b"></span>
      </div>
    </template>
    <template #headline>以科技之力<br />连接更广阔的市场</template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#company"
        >走进新熙</RouterLink
      >
      <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html"
        >联系我们</RouterLink
      >
    </div>
  </PageBanner>

  <!-- 公司简介 -->
  <section id="company" class="section section-white company-intro">
    <div class="container company-intro-inner">
      <div class="company-copy center">
        <div class="sec-tag reveal">WHO WE ARE</div>
        <h2 class="sec-title reveal">
          立足中国，<span class="hl mobile-line">面向全球的营销科技企业</span>
        </h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="about-text reveal">
          广东新熙科技有限公司专注于人工智能与营销科技的融合创新，面向全球与本土市场，为企业提供涵盖品牌传播、市场拓展、客户运营与数字化经营的产品及服务。
        </p>
        <p class="about-text reveal">
          依托 Agentic OS
          企业智能体平台，构建全域获客云、可信内容工场与数智经营云三大核心业务体系，融合
          AI
          搜索营销、智能内容创作与客户经营管理能力，连接企业营销与销售的关键环节。
        </p>
        <p class="about-text reveal">
          围绕制造业出海、通信运营与政企可信传播等重点领域，将技术研发与行业实践相结合，致力于成为企业全球化发展与数字化转型的长期合作伙伴。
        </p>
        <RouterLink class="btn btn-primary reveal" to="/products.html"
          >探索产品体系 →</RouterLink
        >
      </div>
      <ul class="company-stats">
        <li v-for="item in highlights" :key="item.label" class="reveal">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </li>
      </ul>
    </div>
  </section>

  <!-- 核心能力 -->
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">OUR STRENGTHS</div>
        <h2 class="sec-title">
          融合技术创新与行业洞察，<span class="hl">构筑核心竞争力</span>
        </h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">
          以人工智能技术研发为基础，融合行业经验、全球化营销能力与开放合作生态，为企业提供从技术应用到业务实践的长期支持。
        </p>
      </div>
      <div class="strength-grid">
        <article
          v-for="item in strengths"
          :key="item.title"
          class="strength-card reveal"
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-white" aria-labelledby="team-title">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">OUR TEAM</div>
        <h2 id="team-title" class="sec-title">
          汇聚多元人才，<span class="hl">凝聚创新力量</span>
        </h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">
          汇聚人工智能、产品研发、营销创意与行业服务等领域的专业人才，以跨领域协作与持续创新，推动技术、产品与客户需求深度融合。
        </p>
      </div>
      <div class="team-grid">
        <article v-for="role in team" :key="role.title" class="reveal">
          <img
            :src="role.image"
            :alt="role.alt"
            width="720"
            height="480"
            loading="lazy"
            decoding="async"
          />
          <h3>{{ role.title }}</h3>
          <p>{{ role.description }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- 使命 · 愿景 · 创新 · 可信 -->
  <section class="section about-principles">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">OUR PURPOSE &amp; PRINCIPLES</div>
        <h2 class="sec-title">
          以 AI 驱动增长，<span class="hl">以可信创造价值</span>
        </h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">
          以智能技术回应企业真实需求，以长期主义携手客户与伙伴共同成长。
        </p>
      </div>
      <div class="principles-grid">
        <article
          v-for="item in purpose"
          :key="item.title"
          class="principle-item reveal"
        >
          <div class="principle-title">
            <svg
              class="principle-icon"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg>
            <h3>{{ item.title }}</h3>
          </div>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact
      title="与优秀同行，与未来共成长"
      desc="期待与志同道合的合作伙伴及优秀人才携手，汇聚专业力量，共同探索人工智能与营销科技的更多可能，创造持久的商业与社会价值。"
      primary-text="商务合作"
      primary-to="/contact.html?topic=partner#book"
      secondary-text="加入我们"
      secondary-to="/contact.html?topic=career#book"
    />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const highlights = [
  { value: "14+", label: "主流 AI 引擎" },
  { value: "3 大", label: "核心业务云" },
  { value: "12 款", label: "标准化产品" },
  { value: "60+", label: "建站支持语种" },
];

const team = [
  {
    title: "技术研发与产品创新",
    image: "/original-assets/website/team-dev.webp",
    alt: "开发人员在工位上讨论代码",
    description:
      "围绕企业知识管理、智能体协同与系统集成开展研发，根据一线使用反馈持续改进产品。",
  },
  {
    title: "行业咨询与客户服务",
    image: "/original-assets/website/team-sales.webp",
    alt: "销售顾问在会议室倾听客户需求",
    description:
      "深入客户业务现场，梳理关键流程，明确项目目标与验收标准，协调各方推进实施。",
  },
  {
    title: "品牌传播与数字运营",
    image: "/original-assets/website/team-content.webp",
    alt: "内容团队讨论品牌素材与版面设计",
    description:
      "结合品牌定位与目标市场，策划多语言内容，跟踪品牌在 AI 搜索与不同传播渠道中的表现。",
  },
];

const purpose = [
  {
    title: "使命",
    text: "以 AI 驱动的营销科技，为企业智慧经营与全域增长赋能。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
  },
  {
    title: "愿景",
    text: "致力于成为全球领先的 AI 驱动营销科技公司。",
    icon: [
      "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z",
      "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    ],
  },
  {
    title: "创新",
    text: "以生产级智能体工程，推动营销科技持续演进。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "可信",
    text: "坚持安全合规与数据可信，做企业长期信赖的增长伙伴。",
    icon: [
      "M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z",
      "M8 12l2.5 2.5L16 9",
    ],
  },
];

const strengths = [
  {
    title: "技术创新",
    text: "持续探索人工智能在营销与经营中的应用，将企业知识、AI 模型与业务系统有效连接，推动智能能力转化为可落地的业务价值。",
  },
  {
    title: "行业深耕",
    text: "聚焦制造业出海、通信运营与政企服务等领域，深入理解行业流程与管理需求，将实践经验沉淀为产品能力与解决方案。",
  },
  {
    title: "全球视野",
    text: "面向多元市场的语言、客户习惯与传播环境，提供多语言内容、海外搜索营销与本地化运营支持，助力企业开拓全球市场。",
  },
  {
    title: "开放合作",
    text: "与技术、渠道及行业伙伴协同，推动系统集成、资源互补与联合创新，为客户拓展更多业务可能。",
  },
];
</script>

<style scoped>
.office-scenes {
  position: absolute;
  inset: var(--header-height) 0 0 35%;
  z-index: -1;
  pointer-events: none;
  mask-image:
    linear-gradient(to right, transparent, #000 62%),
    linear-gradient(to bottom, transparent, #000 12%);
  mask-composite: intersect;
  opacity: 0.85;
}

.about-hero .office-scenes {
  background: var(--hero-image) center / cover no-repeat;
}

/* 首屏右侧点缀：复用技术架构首屏的点阵，只铺右半侧并径向渐隐 */
.hero-mesh {
  position: absolute;
  inset: var(--header-height) 0 0 45%;
  z-index: -1;
  pointer-events: none;
  opacity: 0.45;
  background:
    radial-gradient(circle, #96eaff 1px, transparent 1.6px) 0 0 / 139px 113px,
    radial-gradient(circle, #77adff 1px, transparent 1.5px) 29px 37px / 91px
      87px,
    radial-gradient(circle, #60adff66 1px, transparent 1.3px) 0 0 / 24px 24px;
  mask-image: radial-gradient(ellipse at 62% 50%, #000 6%, transparent 70%);
}

/* 首屏右侧点缀：两层轨道环 + 两颗沿环缓慢运动的光点 */
.hero-orbits {
  position: absolute;
  top: 50%;
  right: clamp(-48px, 2vw, 56px);
  z-index: -1;
  width: clamp(260px, 30vw, 460px);
  aspect-ratio: 1;
  translate: 0 -50%;
  pointer-events: none;
  background: radial-gradient(circle, #2f7dff2e, transparent 62%);
}

.orbit-ring,
.orbit-dot {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}

.orbit-ring {
  border: 1px solid #9fdcff2e;
}

.orbit-ring--inner {
  inset: 20%;
  border-color: #9fdcff42;
}

/* 沿内环缓慢扫过的一段高亮弧线 */
.orbit-ring--arc {
  inset: 10%;
  border: 1px solid transparent;
  border-top-color: #9fe6ffb3;
  border-right-color: #9fe6ff33;
  animation: orbit-spin 14s linear infinite;
}

.orbit-dot {
  animation: orbit-spin 24s linear infinite;
}

.orbit-dot--inner {
  inset: 20%;
  animation: orbit-spin 16s linear infinite reverse;
}

.orbit-dot::before {
  content: "";
  position: absolute;
  top: 0;
  left: 50%;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 50%;
  background: #8ae6ff;
  box-shadow:
    0 0 10px #46b8ff,
    0 0 24px #2f7dffb3;
}

.orbit-dot--inner::before {
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
}

/* 环外两个十字刻度，呼应技术架构首屏的坐标符号 */
.orbit-mark {
  position: absolute;
  width: 9px;
  height: 9px;
  opacity: 0.6;
}

.orbit-mark::before,
.orbit-mark::after {
  content: "";
  position: absolute;
  background: #9fe6ff;
}

.orbit-mark::before {
  top: 50%;
  left: 0;
  width: 100%;
  height: 1px;
}

.orbit-mark::after {
  top: 0;
  left: 50%;
  width: 1px;
  height: 100%;
}

.orbit-mark--a {
  top: 2%;
  right: 6%;
}

.orbit-mark--b {
  bottom: 8%;
  left: 1%;
}

@keyframes orbit-spin {
  to {
    rotate: 360deg;
  }
}

.about-hero :deep(.page-banner-desc) {
  max-width: min(42%, 26em);
  color: #e1ecff;
}

@media (max-width: 760px) {
  .office-scenes {
    inset: var(--header-height) 0 0;
    mask-image: linear-gradient(
      to bottom,
      transparent,
      #000 12%,
      #0003 42%,
      transparent 85%
    );
  }

  .hero-mesh,
  .hero-orbits {
    display: none;
  }

  .about-hero :deep(.page-banner-desc) {
    max-width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-dot {
    animation: none;
  }
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2vw, 32px);
}

.team-grid img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 16px;
}

.team-grid h3 {
  margin: 18px 0 8px;
  color: #10244a;
  font-size: 20px;
}

.team-grid p {
  margin: 0;
  color: #526580;
  font-size: 15px;
  line-height: 1.8;
}

@media (min-width: 1001px) {
  .team-grid img {
    max-height: 32vh;
    object-fit: cover;
  }
}

@media (max-width: 760px) {
  .team-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

/* 公司简介：标题与正文整体居中，四项数据横向排在首屏最底部 */
.company-intro {
  padding-block: 0;
}

.company-intro-inner {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding-block: calc(var(--header-height) + clamp(24px, 6dvh, 72px))
    clamp(18px, 2.6dvh, 32px);
}

@media (min-width: 1001px) {
  .company-intro-inner {
    padding-block: clamp(18px, 2.6dvh, 32px);
  }
}

.company-copy {
  margin-block: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.about-text {
  max-width: 46em;
  margin: 0 0 14px;
  color: var(--text-dim);
  font-size: 15px;
  line-height: 1.95;
}

.company-copy .btn {
  margin-top: 10px;
}

.company-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(16px, 2vw, 32px);
  margin: 0;
  padding: clamp(18px, 2.6dvh, 28px) 0 0;
  border-top: 1px solid #dbe5f2;
  list-style: none;
  text-align: center;
}

.company-stats strong {
  display: block;
  color: #2160e6;
  font: 800 clamp(24px, 2vw, 32px)/1.2 var(--font-en);
}

.company-stats span {
  display: block;
  margin-top: 6px;
  color: #5a7091;
  font-size: clamp(13px, 0.9vw, 15px);
}

.about-principles {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #f8fbff;
}

.about-principles::before,
.about-principles::after {
  content: "";
  position: absolute;
  z-index: -1;
  width: min(46%, 760px);
  aspect-ratio: 12 / 7;
  background: url("../Geo/visibility-glow.svg") center / contain no-repeat;
  pointer-events: none;
}

.about-principles::before {
  top: 0;
  right: 0;
}

.about-principles::after {
  bottom: 0;
  left: 0;
  transform: rotate(180deg);
  opacity: 0.55;
}

.principles-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: clamp(22px, 3vh, 40px);
}

.principle-item {
  min-width: 0;
  padding: clamp(12px, 1.8vw, 28px) clamp(14px, 1.8vw, 30px);
}

.principle-item + .principle-item {
  border-left: 1px solid #bfd4f3;
}

.principle-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #165cc9;
}

.principle-icon {
  width: 30px;
  height: 30px;
  flex: none;
}

.principle-title h3 {
  margin: 0;
  color: #165cc9;
  font-size: clamp(20px, 1.55vw, 26px);
  line-height: 1.35;
}

.principle-item p {
  margin: 16px 0 0;
  color: #526b8f;
  font-size: clamp(14px, 0.95vw, 16px);
  line-height: 1.85;
}

/* 四张卡片沿用技术架构页部署板块的效果：顶部光线、底部虚线光带与居中发光标题 */
.strength-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(18px, 2vw, 36px);
  margin-top: clamp(20px, 3.5dvh, 42px);
  text-align: center;
  background: radial-gradient(
    ellipse 55% 48% at center,
    #287eff36,
    transparent
  );
}

.strength-card {
  position: relative;
  padding: clamp(16px, 2.6dvh, 32px) 4%;
}

.strength-card::before,
.strength-card::after {
  content: "";
  position: absolute;
  pointer-events: none;
}

.strength-card::before {
  inset: 0 10% auto;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a4e4ff, transparent);
}

.strength-card::after {
  inset: auto 0 0;
  height: 4px;
  background: radial-gradient(circle, #9adaff 1px, transparent 2px) center /
    10px 4px;
  filter: drop-shadow(0 0 4px #328aff);
  mask-image: linear-gradient(90deg, transparent, black, transparent);
}

.strength-card h3 {
  margin: 0 0 10px;
  color: #c7edff;
  text-shadow: 0 0 28px #318aff66;
  font-size: clamp(24px, 2.3vw, 38px);
  line-height: 1.3;
}

.strength-card p {
  margin: 0 auto;
  max-width: 21em;
  color: #dbebff;
  font-size: clamp(15px, 1vw, 17px);
  line-height: 1.85;
  text-wrap: pretty;
}

@media (max-width: 1000px) {
  .principles-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .principle-item:nth-child(3) {
    border-left: 0;
  }

  .principle-item:nth-child(n + 3) {
    border-top: 1px solid #bfd4f3;
  }

  .strength-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .strength-grid {
    grid-template-columns: 1fr;
  }

  .principles-grid {
    grid-template-columns: 1fr;
  }

  .principle-item + .principle-item {
    border-top: 1px solid #bfd4f3;
    border-left: 0;
  }

  .company-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 18px;
  }
}

@media (min-width: 1001px) and (max-height: 960px) {
  .strength-card {
    padding: 16px;
  }

  .strength-card h3 {
    margin: 8px 0 4px;
  }
}
</style>
