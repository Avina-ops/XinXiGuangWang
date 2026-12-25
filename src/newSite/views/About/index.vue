<template>
  <PageBanner class="about-hero" label="ABOUT US" title="关于我们"
    intro="专注于人工智能与营销科技的融合创新，连接全球市场与本土商业实践，以技术、创意与专业服务，助力企业开拓市场、连接客户、实现持续增长。">
    <template #backdrop>
      <div class="office-scenes" aria-hidden="true">
        <img src="/website/global.webp" alt="" fetchpriority="high" />
        <img src="/website/business.webp" alt="" />
        <img src="/website/geo-skyline.jpg" alt="" />
      </div>
    </template>
    <template #headline>以科技之力<br>连接更广阔的市场</template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#company">走进新熙</RouterLink>
      <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html">联系我们</RouterLink>
    </div>
  </PageBanner>

  <!-- 公司简介 -->
  <section id="company" class="section section-white">
    <div class="container about-intro split-layout with-intro">
      <div>
        <div class="sec-tag reveal">WHO WE ARE</div>
        <h2 class="sec-title reveal">立足中国，<span class="hl mobile-line">面向全球的营销科技企业</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="about-text reveal">广东新熙科技有限公司专注于人工智能与营销科技的融合创新，面向全球与本土市场，为企业提供涵盖品牌传播、市场拓展、客户运营与数字化经营的产品及服务。</p>
        <p class="about-text reveal">依托 Agentic OS 企业智能体平台，构建全域获客云、可信内容工场与数智经营云三大核心业务体系，融合 AI
          搜索营销、智能内容创作与客户经营管理能力，连接企业营销与销售的关键环节。</p>
        <p class="about-text reveal">围绕制造业出海、通信运营与政企可信传播等重点领域，将技术研发与行业实践相结合，致力于成为企业全球化发展与数字化转型的长期合作伙伴。</p>
        <RouterLink class="btn btn-primary reveal" to="/products.html">探索产品体系 →</RouterLink>
      </div>
      <div class="about-highlights-grid">
        <article v-for="item in highlights" :key="item.label" class="about-hl-card reveal">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </article>
      </div>
    </div>
  </section>

  <!-- 核心能力 -->
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">OUR STRENGTHS</div>
        <h2 class="sec-title">融合技术创新与行业洞察，<span class="hl">构筑核心竞争力</span></h2>
        <p class="sec-desc">以人工智能技术研发为基础，融合行业经验、全球化营销能力与开放合作生态，为企业提供从技术应用到业务实践的长期支持。</p>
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

  <section class="section section-white" aria-labelledby="team-title">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">OUR TEAM</div>
        <h2 id="team-title" class="sec-title">汇聚多元人才，<span class="hl">凝聚创新力量</span></h2>
        <p class="sec-desc">汇聚人工智能、产品研发、营销创意与行业服务等领域的专业人才，以跨领域协作与持续创新，推动技术、产品与客户需求深度融合。</p>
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
        <h2 class="sec-title">以使命为引领，<span class="hl">以价值观为基石</span></h2>
      </div>
      <div class="purpose-grid">
        <article v-for="item in purpose" :key="item.title" class="mv-card reveal">
          <div class="mv-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <small class="culture-label">{{ item.category }}</small>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
      <div class="values-heading reveal">
        <div class="sec-tag">CORE VALUES</div>
        <h3>以客户价值为先，以诚信创新致远</h3>
      </div>
      <div class="values-grid">
        <article v-for="item in values" :key="item.title" class="mv-card reveal">
          <div class="mv-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="与优秀同行，与未来共成长" desc="期待与志同道合的合作伙伴及优秀人才携手，汇聚专业力量，共同探索人工智能与营销科技的更多可能，创造持久的商业与社会价值。"
      primary-text="商务合作" primary-to="/contact.html?topic=partner#book" secondary-text="加入我们"
      secondary-to="/contact.html?topic=career#book" />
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

const purpose = [
  {
    category: "使命 MISSION", title: "让科技连接更广阔的商业世界",
    text: "让人工智能与营销科技融入企业经营，帮助更多企业跨越市场、语言与渠道的边界，连接客户、发现商机、创造价值。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
  },
  {
    category: "愿景 VISION", title: "成为值得全球客户信赖的营销科技企业",
    text: "以持续的技术创新与专业服务，推动人工智能在全球商业场景中的应用，成为企业数字化发展与全球化经营的长期伙伴。",
    icon: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  },
];

const values = [
  {
    title: "客户为本",
    text: "从客户的实际需求出发，以客户价值衡量产品与服务。",
    icon: ["M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11z"],
  },
  {
    title: "创新进取",
    text: "保持对技术与行业的好奇，以持续创新回应不断变化的市场需求。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "诚信致远",
    text: "尊重每一份信任，恪守商业承诺，坚持真实、透明与负责任的合作。",
    icon: ["M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z"],
  },
  {
    title: "开放共赢",
    text: "尊重多元观点，凝聚团队与合作伙伴的力量，共同创造长期价值。",
    icon: ["M5 21V4", "M5 5h11l-2 4 2 4H5"],
  },
];

const strengths = [
  {
    title: "技术创新",
    text: "持续探索人工智能在营销与经营中的应用，将企业知识、AI 模型与业务系统有效连接，推动智能能力转化为可落地的业务价值。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "行业深耕",
    text: "聚焦制造业出海、通信运营与政企服务等领域，深入理解行业流程与管理需求，将实践经验沉淀为产品能力与解决方案。",
    icon: ["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "M9 9h6v6H9z"],
  },
  {
    title: "全球视野",
    text: "面向多元市场的语言、客户习惯与传播环境，提供多语言内容、海外搜索营销与本地化运营支持，助力企业开拓全球市场。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"],
  },
  {
    title: "开放合作",
    text: "与技术、渠道及行业伙伴协同，推动系统集成、资源互补与联合创新，为客户拓展更多业务可能。",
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

.purpose-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.values-heading {
  margin: 44px 0 18px;
  text-align: center;
}

.values-heading h3 {
  margin: 8px 0 0;
  color: #10244a;
  font-size: clamp(20px, 2vw, 26px);
}

.values-grid {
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

  .values-grid,
  .strength-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {

  .purpose-grid,
  .values-grid,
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
