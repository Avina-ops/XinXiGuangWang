<template>
  <PageBanner label="ABOUT US" title="关于我们" intro="广东新熙科技有限公司，一家 AI 驱动的营销科技公司，以智能体工程为核心，为企业智慧经营与全域增长全面赋能。" />

  <!-- 公司简介 -->
  <section class="section section-white">
    <div class="container about-intro split-layout with-intro">
      <div>
        <div class="sec-tag">WHO WE ARE</div>
        <h2 class="sec-title">AI 驱动的<span class="hl">营销科技公司</span></h2>
        <p class="about-text">广东新熙科技有限公司是一家 <strong>AI 驱动的营销科技公司</strong>，致力于在人工智能时代，为企业智慧经营与全域增长全面赋能。我们以 Agentic
          MarTech 为核心，将营销科技（Marketing Technology）与生产级智能体工程深度融合。</p>
        <p class="about-text">我们以“1 个 Agentic OS 底座 + 3 大核心业务云 + 12 款标准产品 + 3
          大战略行业套件”的产品矩阵，构建面向全球与本土的数智化全域增长平台，系统解决企业从全域获客、内容生产到数智经营的全链路痛点。</p>
        <p class="about-text">依托六层分布式架构与六大核心工程机制，我们让 AI 能力真正落地到业务场景，帮助企业在全球与本土市场实现确定性、可持续的增长，让增长持续发生。</p>
        <RouterLink class="btn btn-primary" to="/contact.html">与我们联系 →</RouterLink>
      </div>
      <div class="about-highlights-grid">
        <article v-for="item in highlights" :key="item.label" class="about-hl-card">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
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
        <div class="sec-tag cyan">OUR STRENGTH</div>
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

  <!-- 发展路线图 -->
  <section class="section section-white">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">MILESTONES</div>
        <h2 class="sec-title">发展<span class="hl">路线图</span></h2>
        <p class="sec-desc">四阶段务实落地，从筑基验证到规模化生态共建，每一步都扎实可控。</p>
      </div>
      <div class="roadmap about-roadmap">
        <span class="rm-line" aria-hidden="true"></span>
        <article v-for="(p, i) in milestones" :key="p.phase" class="rm-item"
          :class="i % 2 === 0 ? 'is-right' : 'is-left'">
          <div class="rm-card">
            <div class="rm-phase">{{ p.phase }}</div>
            <h3 class="rm-title">{{ p.title }}</h3>
            <p class="rm-desc">{{ p.desc }}</p>
          </div>
          <span class="rm-dot" aria-hidden="true"></span>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="与新熙科技一同成长" desc="无论是商务合作还是加入团队，我们都期待与您相遇。" primary-text="联系我们" primary-to="/contact.html"
      secondary-text="加入我们" secondary-to="/contact.html?topic=career" />
  </PageClosing>
</template>

<script setup>
import "../../styles/roadmap.css";
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const highlights = [
  { value: "12+3", label: "标准产品 + 战略行业套件" },
  { value: "71 项", label: "标准化能力组件" },
  { value: "100%", label: "全链路营销覆盖" },
  { value: "18 个月", label: "产品发展规划" },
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
    title: "全栈产品能力",
    text: "基于 Agentic OS 平台，企业可按需组合使用 12 款标准产品和三大行业套件。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "生产级工程",
    text: "六层分布式架构与多纵治理体系，确保系统稳定、安全、可观测。",
    icon: ["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "M9 9h6v6H9z"],
  },
  {
    title: "全球化视野",
    text: "覆盖海外与本土市场，多语种、多引擎、多平台能力支撑双向增长。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"],
  },
  {
    title: "务实交付",
    text: "以真实业务流程为验证场景，分阶段推进产品部署、运行评估与持续优化。",
    icon: ["M5 21V4", "M5 5h11l-2 4 2 4H5"],
  },
];

const milestones = [
  {
    phase: "PHASE 01",
    title: "核心平台与场景验证",
    desc: "以 Agentic OS 为基础，在典型业务流程中验证智能体的任务执行与人工审核机制。",
  },
  {
    phase: "PHASE 02",
    title: "业务云协同",
    desc: "计划发布全域获客云与可信内容工场的核心功能，贯通内容发布、线索获取与销售跟进流程。",
  },
  {
    phase: "PHASE 03",
    title: "行业套件发布",
    desc: "面向制造业出海、运营商和政企传播推出行业套件，完善各场景的审核规则与效果评估标准。",
  },
  {
    phase: "PHASE 04",
    title: "行业伙伴协作",
    desc: "与行业伙伴共同提炼项目经验，形成可复用的实施方案与服务规范。",
  },
];
</script>

<style scoped>
.about-text {
  margin: 0 0 14px;
  color: var(--text-dim);
  font-size: 15px;
  line-height: 1.95;
}

.about-text strong {
  color: #10244a;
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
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

.about-roadmap {
  gap: 22px;
}

.about-roadmap .rm-card {
  max-width: 340px;
  padding: 22px 24px;
}

.about-roadmap .rm-title {
  font-size: 18px;
}

.about-roadmap .rm-desc {
  font-size: 13.5px;
  line-height: 1.75;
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
  .about-roadmap .rm-card {
    padding: 8px 18px;
  }

  .about-roadmap .rm-desc {
    line-height: 1.5;
  }

  .strength-card {
    padding: 16px;
  }

  .strength-card h3 {
    margin: 8px 0 4px;
  }
}
</style>
