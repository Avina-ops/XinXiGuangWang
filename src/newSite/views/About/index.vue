<template>
  <PageBanner class="about-hero" label="ABOUT US" title="关于我们"
    intro="一家专注于人工智能与营销科技融合创新的科技企业，立足中国，服务全球，致力于推动企业营销数智化与经营智能化升级。">
    <template #backdrop>
      <div class="office-scenes" aria-hidden="true">
        <img src="/website/global.webp" alt="" fetchpriority="high" />
        <img src="/website/business.webp" alt="" />
        <img src="/website/geo-skyline.jpg" alt="" />
      </div>
    </template>
    <template #headline>以科技之力<br>连接更广阔的市场</template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#company">了解公司</RouterLink>
      <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html">联系我们</RouterLink>
    </div>
  </PageBanner>

  <!-- 公司简介 -->
  <section id="company" class="section section-white">
    <div class="container about-intro split-layout with-intro">
      <div>
        <div class="sec-tag reveal">WHO WE ARE</div>
        <h2 class="sec-title reveal">以营销科技，<span class="hl mobile-line">驱动企业持续增长</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="about-text reveal">新熙科技专注于人工智能与营销科技的融合创新，帮助企业从市场获客、内容运营到销售管理，建立相互衔接的业务流程。</p>
        <p class="about-text reveal">以 Agentic OS 企业智能体平台为基础，我们构建了全域获客云、可信内容工场与数智经营云三大业务体系，让营销与销售团队共享企业知识、客户需求和商机进展。</p>
        <p class="about-text reveal">面向全球与本土市场，我们结合不同地区的语言、渠道与采购习惯，帮助企业传递品牌价值、建立客户联系，并持续评估营销成效。</p>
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
        <h2 id="team-title" class="sec-title">汇聚多元专业力量，<span class="hl">共创企业增长价值</span></h2>
        <p class="sec-desc">技术研发、行业咨询与营销运营团队共同参与需求分析、方案实施与持续优化。</p>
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
        <h2 class="sec-title">我们的使命、愿景与<span class="hl">价值观</span></h2>
      </div>
      <div class="mv-grid">
        <article v-for="item in missions" :key="item.title" class="mv-card reveal">
          <div class="mv-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <small class="culture-label">{{ item.category }}</small>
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
        <h2 class="sec-title">立足技术创新，<span class="hl">深耕全球与本土市场</span></h2>
        <p class="sec-desc">将技术研发、行业经验与伙伴资源相结合，为企业不同发展阶段提供长期支持。</p>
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
    <PageContact title="携手新熙，共创增长未来" desc="我们期待与企业客户、行业伙伴及专业人才携手，探索人工智能在营销与经营中的更多应用。" primary-text="商务合作"
      primary-to="/contact.html?topic=partner#book" secondary-text="加入我们"
      secondary-to="/contact.html?topic=career#book" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const highlights = [
  { value: "1 个", label: "企业智能体平台" },
  { value: "3 大", label: "核心业务云" },
  { value: "12 款", label: "标准化产品" },
  { value: "60+", label: "建站支持语种" },
];

const team = [
  {
    title: "技术研发与产品创新",
    image: "/website/team-dev.jpg",
    alt: "开发人员在工位上讨论代码",
    description: "围绕企业知识管理、智能体协同与系统集成开展研发，根据一线使用反馈持续改进产品。",
  },
  {
    title: "行业咨询与客户服务",
    image: "/website/team-sales.jpg",
    alt: "销售顾问在会议室倾听客户需求",
    description: "深入客户业务现场，梳理关键流程，明确项目目标与验收标准，协调各方推进实施。",
  },
  {
    title: "品牌传播与数字运营",
    image: "/website/team-content.jpg",
    alt: "内容团队讨论品牌素材与版面设计",
    description: "结合品牌定位与目标市场，策划多语言内容，跟踪品牌在 AI 搜索与不同传播渠道中的表现。",
  },
];

const missions = [
  {
    category: "使命", title: "科技赋能增长",
    text: "让人工智能融入企业日常经营，帮助团队更好地理解客户、把握商机。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
  },
  {
    category: "愿景", title: "赢得全球信赖",
    text: "成为值得信赖的全球营销科技企业，与客户和合作伙伴共同成长。",
    icon: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  },
  {
    category: "价值观", title: "创新进取",
    text: "从真实业务需求出发，在实践中验证技术价值，持续改进产品与服务。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    category: "价值观", title: "诚信致远",
    text: "尊重客户利益，明确服务边界，履行每一项交付承诺。",
    icon: ["M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z"],
  },
];

const strengths = [
  {
    title: "技术创新",
    text: "将企业知识、模型与业务系统连接起来，让智能体承担重复任务，由业务人员审核关键结果。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "行业深耕",
    text: "深入了解客户的业务规则，将项目中验证过的方法转化为可复用的行业流程与工具。",
    icon: ["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "M9 9h6v6H9z"],
  },
  {
    title: "全球视野",
    text: "根据当地语言、搜索习惯与服务需求调整品牌内容，帮助企业进入新市场。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"],
  },
  {
    title: "开放合作",
    text: "携手技术伙伴、渠道伙伴与行业服务机构，探索产品协同、技术集成与联合服务。",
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

.culture-label {
  display: block;
  color: #2462c8;
  font-size: 14px;
  letter-spacing: .1em;
  margin-top: 12px;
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
