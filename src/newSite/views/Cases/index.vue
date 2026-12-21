<template>
  <PageBanner label="CUSTOMER CASES" title="客户案例" intro="从出海制造到政企传播，从全域获客到数智经营，看新熙科技如何助力企业实现确定性增长。" />

  <!-- 行业实践与增长成效 -->
  <section class="section section-white">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">SUCCESS STORIES</div>
        <h2 class="sec-title">行业实践与<span class="hl">增长成效</span></h2>
        <p class="sec-desc">以下为典型行业场景的实践示意，展示平台能力在不同业务场景中的应用方式与价值路径。</p>
      </div>
      <div class="case-grid">
        <article v-for="item in stories" :key="item.cover" class="case-card reveal">
          <div class="case-cover">
            <span class="case-cover-en">{{ item.cover }}</span>
            <span class="case-cover-label">{{ item.audience }}</span>
          </div>
          <div class="case-body">
            <div class="case-tag">{{ item.tag }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <div class="case-metrics">
              <div v-for="metric in item.metrics" :key="metric.label">
                <strong>{{ metric.value }}</strong>
                <span>{{ metric.label }}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
      <p class="case-note">* 以上为典型行业场景的能力应用示意，具体客户案例与数据可联系商务团队获取。</p>
    </div>
  </section>

  <!-- 客户选择我们的理由 -->
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">CUSTOMER VALUE</div>
        <h2 class="sec-title">客户选择我们的<span class="hl">六大理由</span></h2>
      </div>
      <div class="value-grid">
        <article v-for="item in reasons" :key="item.title" class="value-card reveal">
          <div class="value-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageContact title="成为下一个增长故事" desc="预约演示，了解我们如何为您的行业场景定制增长解决方案。" primary-text="预约产品演示"
    primary-to="/contact.html#book" secondary-text="查看解决方案" secondary-to="/solutions.html" />
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";

const stories = [
  {
    cover: "GLOBAL",
    audience: "出海制造企业",
    tag: "出海制造 · GTM",
    title: "从广交会到全年数字增长飞轮",
    text: "通过智站通多语种建站、全栈 GEO 智擎与展中扫码捕获，将 5 天展会流量沉淀为可长期运营的数字资产。",
    metrics: [
      { value: "60+", label: "语种覆盖" },
      { value: "14+", label: "AI 引擎覆盖" },
    ],
  },
  {
    cover: "CRM",
    audience: "实体制造企业",
    tag: "实体制造 · 全域获客",
    title: "线索归集与销售效能双提升",
    text: "部署增长闭环云与鹰眼探客，打通多渠道线索归集、公海流转与 AI 陪练质检，实现销售全流程可视化管理。",
    metrics: [
      { value: "100%", label: "线索归集" },
      { value: "AI", label: "陪练质检" },
    ],
  },
  {
    cover: "CONTENT",
    audience: "消费零售品牌",
    tag: "消费零售 · 内容营销",
    title: "可信内容工场驱动内容量产",
    text: "依托智文、智图、智视三大工场，在品牌 VI 约束下实现文案、视觉、视频的规模化合规生产，产能显著提升。",
    metrics: [
      { value: "3 大", label: "内容工场" },
      { value: "VI", label: "品牌合规" },
    ],
  },
  {
    cover: "GOV",
    audience: "政企宣传部门",
    tag: "政企 · 可信传播",
    title: "政策内容的高效分众传播",
    text: "通过政策 T+0 时效图谱与“一条多解”分众派生，实现红头文件的智能解读与多渠道适配传播，全过程审计留痕。",
    metrics: [
      { value: "T+0", label: "政策时效" },
      { value: "全程", label: "审计留痕" },
    ],
  },
  {
    cover: "OPERATOR",
    audience: "运营商省公司",
    tag: "运营商 · 渠道赋能",
    title: "裸 Token 升级为高留存行业 SKU",
    text: "借助场景 Token 封装、FOCUS 计量与 BSS 对账，将低毛利算力转化为高留存行业产品，拉动 ARPU 增长。",
    metrics: [
      { value: "ARPU", label: "价值提升" },
      { value: "高留存", label: "行业 SKU" },
    ],
  },
  {
    cover: "GEO",
    audience: "本土服务品牌",
    tag: "本地生活 · GEO 优化",
    title: "在 AI 搜索时代被看见",
    text: "通过全栈 GEO 智擎的合规原子源重构与 L1-L4 探针监测，持续提升品牌在主流 AI 引擎中的曝光与推荐率。",
    metrics: [
      { value: "L1-L4", label: "探针监测" },
      { value: "持续", label: "曝光优化" },
    ],
  },
];

const reasons = [
  {
    title: "全链路覆盖",
    text: "从获客、内容到经营决策，一个平台覆盖企业全域增长全链路，避免多系统拼凑。",
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "生产级工程",
    text: "六层架构与六大工程机制，确保智能体应用在生产环境稳定、可控、可观测。",
    icon: ["M13 2 3 14h7l-1 8 10-12h-7l1-8z"],
  },
  {
    title: "全球本土双轮",
    text: "同时覆盖海外与本土市场，多语种、多引擎、多平台能力双向增长。",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"],
  },
  {
    title: "安全可信",
    text: "零信任安全、数据不出域、全过程审计，满足政企与强监管行业的合规要求。",
    icon: ["M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z", "M9 12l2 2 4-4"],
  },
  {
    title: "数据驱动",
    text: "经营 BI 大屏与创意归因，让每一分投入都可衡量，让决策有据可依。",
    icon: ["M3 3v18h18", "M7 15l4-5 3 3 5-7"],
  },
  {
    title: "务实落地",
    text: "18 个月四阶段路线，5 人精锐团队即可启动，V1/V2 双版本交付保障落地。",
    icon: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"],
  },
];
</script>

<style scoped>
.case-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.case-card {
  overflow: hidden;
  border: 1px solid #dce6f5;
  border-radius: 16px;
  background: #fff;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.case-card:hover {
  transform: translateY(-4px);
  border-color: #9cc6ff;
  box-shadow: 0 16px 36px #19377718;
}

.case-cover {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 168px;
  background: linear-gradient(120deg, #1f63e8, #18b9df);
  color: #fff;
}

.case-card:nth-child(6n + 2) .case-cover {
  background: linear-gradient(120deg, #2b3ec9, #6b5cf2);
}

.case-card:nth-child(6n + 3) .case-cover {
  background: linear-gradient(120deg, #0a8ea8, #22c4d6);
}

.case-card:nth-child(6n + 4) .case-cover {
  background: linear-gradient(120deg, #3427a8, #5d4be8);
}

.case-card:nth-child(6n + 5) .case-cover {
  background: linear-gradient(120deg, #1a43c4, #2f78f4);
}

.case-card:nth-child(6n) .case-cover {
  background: linear-gradient(120deg, #0b8fa0, #17c2c8);
}

.case-cover-en {
  font: 800 30px/1 var(--font-en);
  letter-spacing: 3px;
  opacity: 0.32;
}

.case-cover-label {
  position: absolute;
  left: 20px;
  bottom: 16px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.case-body {
  padding: 20px 22px 22px;
}

.case-tag {
  color: #2160e6;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.case-body h3 {
  margin: 8px 0 8px;
  color: #10244a;
  font-size: 17px;
  line-height: 1.45;
}

.case-body p {
  margin: 0;
  color: #5d6f8b;
  font-size: 13px;
  line-height: 1.8;
}

.case-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e6eef9;
}

.case-metrics strong {
  display: block;
  color: #2160e6;
  font: 800 22px/1.2 var(--font-en);
}

.case-metrics span {
  display: block;
  margin-top: 4px;
  color: #7b8ca6;
  font-size: 11.5px;
}

.case-note {
  margin: 26px 0 0;
  color: #8696ad;
  font-size: 12.5px;
  text-align: center;
}

.value-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.value-card {
  padding: 26px;
  border: 1px solid #ffffff1f;
  border-radius: 14px;
  background: #0f1d3b;
}

.value-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid #1b4a63;
  border-radius: 10px;
  background: #0b2f45;
  color: #2fe0f2;
}

.value-icon svg {
  width: 20px;
  height: 20px;
}

.value-card h3 {
  margin: 16px 0 8px;
  color: #fff;
  font-size: 18px;
}

.value-card p {
  margin: 0;
  color: var(--text-dim);
  font-size: 13.5px;
  line-height: 1.8;
}

@media (max-width: 1000px) {

  .case-grid,
  .value-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {

  .case-grid,
  .value-grid {
    grid-template-columns: 1fr;
  }
}
</style>
