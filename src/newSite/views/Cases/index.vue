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
      <div class="case-list reveal">
        <article v-for="item in stories" :key="item.cover" class="list-row" :class="{ open: openStory === item.cover }">
          <button type="button" class="list-row-head" :aria-expanded="openStory === item.cover"
            @click="toggleStory(item.cover)">
            <span class="row-title">{{ item.title }}<small lang="en">{{ item.cover }} · {{ item.audience
                }}</small></span>
            <span class="row-desc">{{ item.text }}</span>
            <span class="row-toggle" aria-hidden="true">{{ openStory === item.cover ? "−" : "+" }}</span>
          </button>
          <div v-show="openStory === item.cover" class="list-row-detail">
            <div class="detail-tags">
              <span class="detail-tag">{{ item.tag }}</span>
              <span v-for="metric in item.metrics" :key="metric.label" class="detail-metric">
                <strong>{{ metric.value }}</strong>{{ metric.label }}
              </span>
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
      <div class="value-list reveal">
        <div v-for="(column, ci) in reasonColumns" :key="ci" class="list-column">
          <article v-for="item in column" :key="item.title" class="list-row value-row"
            :class="{ open: openReason === item.title }">
            <button type="button" class="list-row-head" :aria-expanded="openReason === item.title"
              @click="toggleReason(item.title)">
              <span class="row-title">
                <span class="value-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8"
                    viewBox="0 0 24 24">
                    <path v-for="d in item.icon" :key="d" :d="d" />
                  </svg></span>{{ item.title }}
                <small>0{{ reasons.indexOf(item) + 1 }} / 0{{ reasons.length }}</small>
              </span>
              <span class="row-desc">{{ item.text }}</span>
              <span class="row-toggle" aria-hidden="true">{{ openReason === item.title ? "−" : "+" }}</span>
            </button>
            <div v-show="openReason === item.title" class="list-row-detail">
              <div class="detail-tags">
                <span v-for="kw in item.keywords" :key="kw">{{ kw }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="成为下一个增长故事" desc="预约演示，了解我们如何为您的行业场景定制增长解决方案。" primary-text="预约产品演示"
      primary-to="/contact.html#book" secondary-text="查看解决方案" secondary-to="/solutions.html" />
  </PageClosing>
</template>

<script setup>
import { computed, ref } from "vue";
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const openStory = ref("");
const openReason = ref("");
function toggleStory(cover) {
  openStory.value = openStory.value === cover ? "" : cover;
}
function toggleReason(title) {
  openReason.value = openReason.value === title ? "" : title;
}

const stories = [
  {
    cover: "GLOBAL",
    audience: "出海制造企业",
    tag: "出海制造 · GTM",
    title: "让一次参展成为全年获客的起点",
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
    title: "从模型调用到行业应用结算",
    text: "按行业应用归集模型调用成本，将符合 FOCUS 规范的费用明细与 BSS 账单逐项核对。",
    metrics: [
      { value: "FOCUS", label: "费用计量" },
      { value: "BSS", label: "账单核对" },
    ],
  },
  {
    cover: "GEO",
    audience: "本土服务品牌",
    tag: "本地生活 · GEO 优化",
    title: "在 AI 搜索时代被看见",
    text: "围绕品类选购与品牌对比等问题，追溯 AI 引用的信源，针对产品信息缺漏与描述偏差优化品牌内容。",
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
    keywords: ["获客 · 内容 · 经营决策", "避免多系统拼凑"],
    icon: ["M12 2 2 7l10 5 10-5-10-5z", "M2 12l10 5 10-5", "M2 17l10 5 10-5"],
  },
  {
    title: "生产级工程",
    text: "六层架构与六大工程机制，确保智能体应用在生产环境稳定、可控、可观测。",
    keywords: ["六层架构", "六大工程机制", "稳定 · 可控 · 可观测"],
    icon: ["M13 2 3 14h7l-1 8 10-12h-7l1-8z"],
  },
  {
    title: "全球本土双轮",
    text: "同时覆盖海外与本土市场，多语种、多引擎、多平台能力双向增长。",
    keywords: ["海外与本土市场", "多语种 · 多引擎 · 多平台"],
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"],
  },
  {
    title: "安全可信",
    text: "零信任安全、数据不出域、全过程审计，满足政企与强监管行业的合规要求。",
    keywords: ["零信任安全", "数据不出域", "全过程审计"],
    icon: ["M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z", "M9 12l2 2 4-4"],
  },
  {
    title: "数据驱动",
    text: "经营 BI 大屏与创意归因，让每一分投入都可衡量，让决策有据可依。",
    keywords: ["经营 BI 大屏", "创意归因", "投入可衡量"],
    icon: ["M3 3v18h18", "M7 15l4-5 3 3 5-7"],
  },
  {
    title: "分阶段交付",
    text: "从需求确认到场景验证，逐阶段核对业务目标、实施范围与交付成果。",
    keywords: ["需求确认", "场景验证", "逐阶段核对"],
    icon: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"],
  },
];

const reasonColumns = computed(() => [reasons.slice(0, 3), reasons.slice(3)]);
</script>

<style scoped>
/* 与产品中心、首页第二屏统一的细分割线展开列表 */
.case-list,
.value-list {
  --cap-accent: #2f7cf6;
  width: min(100%, 1080px);
  margin-inline: auto;
}

.case-list {
  border-top: 1px solid #dbe5f2;
}

.list-row {
  border-bottom: 1px solid #dbe5f2;
}

.list-row-head {
  font: inherit;
  color: inherit;
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr) 28px;
  align-items: center;
  gap: clamp(12px, 1.3vw, 20px);
  width: 100%;
  padding: clamp(16px, 1.8vw, 24px) 6px;
  background: none;
  border: 0;
  text-align: left;
  cursor: pointer;
  transition: background .2s;
}

.list-row-head:hover {
  background: #f5f9ff;
}

.row-title {
  font-size: clamp(16px, 1.3vw, 19px);
  font-weight: 700;
  color: #17345f;
  line-height: 1.45;
}

.row-title small {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  letter-spacing: .04em;
  color: #6f88ab;
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
}

.row-desc {
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #5a7091;
  font-size: clamp(14px, 1vw, 17px);
  line-height: 1.7;
}

.list-row.open .row-desc {
  display: block;
  overflow: visible;
  -webkit-line-clamp: unset;
}

.row-toggle {
  justify-self: end;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--cap-accent);
  font-size: 20px;
  line-height: 1;
}

.list-row.open .row-toggle {
  background: var(--cap-accent);
  color: #fff;
}

.list-row-detail {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr) 28px;
  gap: clamp(12px, 1.3vw, 20px);
  padding: 0 6px clamp(18px, 1.8vw, 24px);
}

.detail-tags {
  grid-column: 2 / 3;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.detail-tags span {
  padding: 5px 11px;
  border-radius: 20px;
  background: #e7f1ff;
  color: #2c63b8;
  font-size: 12px;
  font-weight: 600;
}

.detail-tags .detail-metric strong {
  margin-right: 5px;
  color: #165dda;
  font: 800 13px/1 var(--font-en);
}

.case-note {
  margin: 26px 0 0;
  color: #8696ad;
  font-size: 12.5px;
  text-align: center;
}

/* 深色屏「客户选择我们的六大理由」：同款列表，暗色适配 */
.value-list {
  --cap-accent: #2fe0f2;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 3vw, 56px);
  align-items: start;
}

.value-list .list-column {
  border-top: 1px solid #ffffff26;
}

.value-list .list-row {
  border-bottom: 1px solid #ffffff26;
}

.value-list .list-row-head,
.value-list .list-row-detail {
  grid-template-columns: 168px minmax(0, 1fr) 24px;
  gap: clamp(8px, 1vw, 14px);
  padding-inline: 2px;
}

.value-list .list-row-head:hover {
  background: #ffffff0a;
}

.value-list .row-title {
  color: #f4f8ff;
  font-size: clamp(15px, 1.2vw, 17px);
}

.value-list .row-title small {
  color: #6aa9c4;
  letter-spacing: .08em;
}

.value-list .row-desc {
  color: var(--text-dim);
  font-size: clamp(13px, .9vw, 15px);
}

.value-list .row-toggle {
  width: 22px;
  height: 22px;
  font-size: 18px;
}

.value-list .list-row.open .row-toggle {
  color: #0b1a33;
}

.value-icon {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin-right: 8px;
  vertical-align: -5px;
  border: 1px solid #1b4a63;
  border-radius: 7px;
  background: #0b2f45;
  color: #2fe0f2;
}

.value-icon svg {
  width: 14px;
  height: 14px;
}

.value-list .detail-tags {
  grid-column: 2 / 3;
}

.value-list .detail-tags span {
  background: #10324a;
  color: #8be8f5;
}

@media (max-width: 1000px) {
  .value-list {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .value-list .list-column+.list-column {
    margin-top: 24px;
  }
}

@media (max-width: 620px) {

  .list-row-head,
  .list-row-detail {
    grid-template-columns: 1fr 28px;
    row-gap: 8px;
  }

  .list-row-head .row-title {
    grid-column: 1;
  }

  .list-row-head .row-desc {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .list-row-head .row-toggle {
    grid-column: 2;
    grid-row: 1;
  }

  .list-row-detail .detail-tags {
    grid-column: 1 / -1;
  }

  .value-list .list-row-head,
  .value-list .list-row-detail {
    grid-template-columns: 1fr 24px;
  }
}

@media (min-width: 1001px) and (max-height: 850px) {
  .list-row-head {
    padding-block: 14px;
  }

  .case-note {
    margin-top: 14px;
  }
}
</style>
