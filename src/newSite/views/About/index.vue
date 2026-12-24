<template>
  <PageBanner class="about-hero" label="ABOUT US" title="关于新熙" intro="专注 AI 营销科技，帮助企业拓展市场、连接客户、提升经营效率。">
    <template #backdrop>
      <div class="office-scenes" aria-hidden="true">
        <img v-for="role in team" :key="role.image" :src="role.image" alt="" />
      </div>
    </template>
  </PageBanner>

  <!-- 公司简介 -->
  <section class="section section-white">
    <div class="container about-intro split-layout with-intro">
      <div>
        <div class="sec-tag reveal">WHO WE ARE</div>
        <h2 class="sec-title reveal">一家专注 AI 的<span class="hl">营销科技公司</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="about-text reveal">广东新熙科技有限公司为企业提供市场获客、内容生产与经营管理产品及服务。</p>
        <p class="about-text reveal">我们将 AI 搜索优化、多语言内容与客户管理融入日常业务，帮助企业在本土与海外市场发现商机、跟进客户、评估营销成效。</p>
        <p class="about-text reveal">我们重点关注制造业出海、通信运营商与政企传播三类业务场景。</p>
        <RouterLink class="btn btn-primary reveal" to="/products.html">了解我们的产品 →</RouterLink>
      </div>
      <div class="about-highlights-grid">
        <article v-for="item in highlights" :key="item.label" class="about-hl-card reveal">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-white" aria-labelledby="team-title">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">OUR TEAM</div>
        <h2 id="team-title" class="sec-title">我们的<span class="hl">团队</span></h2>
      </div>
      <div class="team-grid">
        <article v-for="role in team" :key="role.title" class="reveal">
          <img :src="role.image" :alt="role.alt" width="720" height="480" loading="lazy" decoding="async" />
          <h3>{{ role.title }}</h3>
          <p>{{ role.description }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- 使命 · 愿景 · 价值观 -->
  <section class="section section-light">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">MISSION &amp; VISION</div>
        <h2 class="sec-title">使命 · 愿景 · <span class="hl">价值观</span></h2>
      </div>
      <div class="mv-grid">
        <article v-for="item in missions" :key="item.title" class="mv-card reveal">
          <div class="mv-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- 核心能力 -->
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">OUR EXPERTISE</div>
        <h2 class="sec-title">我们的<span class="hl">核心能力</span></h2>
      </div>
      <div class="strength-grid">
        <article v-for="item in strengths" :key="item.title" class="strength-card reveal">
          <div class="strength-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="与新熙科技合作" desc="欢迎与我们交流业务需求，探讨适合您的 AI 营销方案。" primary-text="联系我们" primary-to="/contact.html"
      secondary-text="查看 GEO 营销 →" secondary-to="/geo.html" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const highlights = [
  { value: "1 个", label: "企业智能体平台" },
  { value: "3 大", label: "核心业务云" },
  { value: "12 款", label: "标准产品" },
  { value: "3 大", label: "行业解决方案" },
];

const team = [
  {
    title: "产品研发",
    image: "/website/team-dev.jpg",
    alt: "开发人员在工位上讨论代码",
    description: "开发工程师负责 AI 应用开发与系统对接，根据用户反馈持续改进产品。",
  },
  {
    title: "销售顾问",
    image: "/website/team-sales.jpg",
    alt: "销售顾问在会议室倾听客户需求",
    description: "销售顾问与客户梳理业务需求，协调研发和营销团队制定实施方案。",
  },
  {
    title: "内容营销",
    image: "/website/team-content.jpg",
    alt: "内容团队讨论品牌素材与版面设计",
    description: "内容营销人员围绕客户关心的问题策划选题、撰写内容，跟踪品牌在 AI 搜索中的表现。",
  },
];

const missions = [
  {
    title: "使命",
    text: "以 AI 驱动的营销科技，为企业智慧经营与全域增长全面赋能。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
  },
  {
    title: "愿景",
    text: "成为全球领先的 AI 驱动营销科技公司。",
    icon: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  },
  {
    title: "创新",
    text: "以生产级智能体工程，持续推动营销科技的时代跃迁。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "可信",
    text: "安全合规、数据可信，做企业值得长期信赖的增长伙伴。",
    icon: ["M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z"],
  },
];

const strengths = [
  {
    title: "AI 技术研发",
    text: "连接企业数据、业务系统与 AI 模型，让智能体参与日常业务流程。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "营销产品体系",
    text: "企业可按需组合获客、内容制作与客户管理工具。",
    icon: ["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "M9 9h6v6H9z"],
  },
  {
    title: "全球市场服务",
    text: "通过多语言建站、AI 搜索优化与询盘管理，帮助企业开拓海外市场。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"],
  },
  {
    title: "行业解决方案",
    text: "围绕外贸询盘跟进、运营商费用核算与政企内容审核，提供相应的实施方案。",
    icon: ["M5 21V4", "M5 5h11l-2 4 2 4H5"],
  },
];
</script>

<style scoped>
.office-scenes {
  position: absolute;
  inset: var(--header-height) 0 0 35%;
  z-index: -1;
  pointer-events: none;
  mask-image: linear-gradient(to right, transparent, #000 62%),
    linear-gradient(to bottom, transparent, #000 12%);
  mask-composite: intersect;
  opacity: .85;
}

.office-scenes img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.office-scenes img:not(:first-child) {
  opacity: 0;
  animation: office-fade 18s ease-in-out infinite;
}

.office-scenes img:nth-child(2) {
  animation-delay: 3s;
}

.office-scenes img:nth-child(3) {
  animation-delay: 9s;
}

@keyframes office-fade {

  0%,
  50%,
  100% {
    opacity: 0;
  }

  8.333%,
  41.667% {
    opacity: 1;
  }
}

.about-hero :deep(.page-banner-desc) {
  max-width: min(42%, 26em);
  color: #e1ecff;
}

@media (max-width: 760px) {
  .office-scenes {
    inset: var(--header-height) 0 0;
    mask-image: linear-gradient(to bottom, transparent, #000 12%, #0003 42%, transparent 85%);
  }

  .about-hero :deep(.page-banner-desc) {
    max-width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .office-scenes img:not(:first-child) {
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

.about-text {
  margin: 0 0 14px;
  color: var(--text-dim);
  font-size: 15px;
  line-height: 1.95;
}

.about-intro .btn {
  margin-top: 10px;
}

.about-highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.about-hl-card {
  padding: 22px 24px;
  border: 1px solid #dce8f9;
  border-radius: 14px;
  background: #f6f9ff;
}

.about-hl-card strong {
  display: block;
  color: #2160e6;
  font: 800 30px/1.2 var(--font-en);
}

.about-hl-card span {
  display: block;
  margin-top: 6px;
  color: #60738f;
  font-size: 13px;
}

.mv-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.mv-card {
  padding: 28px 24px;
  border: 1px solid #e1eaf7;
  border-radius: 16px;
  background: #fff;
  text-align: center;
}

.mv-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: #e8f2ff;
  color: #2160e6;
}

.mv-icon svg {
  width: 24px;
  height: 24px;
}

.mv-card h3 {
  margin: 0 0 10px;
  color: #10244a;
  font-size: 18px;
}

.mv-card p {
  margin: 0;
  color: #5d6f8b;
  font-size: 13.5px;
  line-height: 1.85;
}

.strength-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.strength-card {
  padding: 26px;
  border: 1px solid #ffffff1f;
  border-radius: 14px;
  background: #0f1d3b;
}

.strength-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid #1b4a63;
  border-radius: 10px;
  background: #0b2f45;
  color: #2fe0f2;
}

.strength-icon svg {
  width: 20px;
  height: 20px;
}

.strength-card h3 {
  margin: 16px 0 8px;
  color: #fff;
  font-size: 18px;
}

.strength-card p {
  margin: 0;
  color: var(--text-dim);
  font-size: 13.5px;
  line-height: 1.8;
}

@media (max-width: 1000px) {

  .mv-grid,
  .strength-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {

  .mv-grid,
  .strength-grid,
  .about-highlights-grid {
    grid-template-columns: 1fr;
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
