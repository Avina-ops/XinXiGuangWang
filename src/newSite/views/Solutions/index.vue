<template>
  <PageBanner label="SOLUTIONS" title="解决方案" intro="深耕出海、运营商、政企等战略场景，以三大行业增强套件为核心，为不同行业客户提供确定性增长的完整路径。" />

  <!-- 三大行业解决方案 -->
  <section v-for="(suite, i) in suites" :id="suite.id" :key="suite.id" class="section"
    :class="i === 1 ? 'section-light' : 'section-white'">
    <div class="container about-intro">
      <div>
        <div class="sec-tag">{{ suite.tag }}</div>
        <h2 class="sec-title">{{ suite.title }}<br><span class="hl">{{ suite.focus }}</span></h2>
        <p class="suite-intro">{{ suite.intro }}</p>
        <div v-if="suite.stats" class="suite-stats">
          <div v-for="stat in suite.stats" :key="stat.label" class="suite-stat">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>
        <RouterLink class="btn btn-primary" :to="suite.to">{{ suite.cta }} →</RouterLink>
      </div>
      <div class="suite-features">
        <article v-for="[name, text] in suite.features" :key="name">
          <span class="suite-check">✓</span>
          <div>
            <strong>{{ name }}</strong>
            <p>{{ text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 更多行业 -->
  <section id="industries" class="section section-light">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">More Industries</div>
        <h2 class="sec-title">更多行业<span class="hl">全域增长场景</span></h2>
        <p class="sec-desc">三大业务云与标准化产品矩阵，灵活适配制造业、消费零售、医疗健康、教育培训、本地生活等多行业场景。</p>
      </div>
      <div class="industry-grid">
        <article v-for="[tag, name, text] in industries" :key="tag" class="industry-card reveal">
          <div class="industry-tag">{{ tag }}</div>
          <h3>{{ name }}</h3>
          <p>{{ text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageContact title="您的行业，我们懂" desc="告诉我们您的业务场景，我们将为您定制专属的数智化全域增长解决方案。" />
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";

const suites = [
  {
    id: "global",
    tag: "SUITE B · GLOBAL GTM",
    title: "出海制造与广交会",
    focus: "GTM 增长解决方案",
    intro: "面向出口制造企业、专精特新工厂与广交会 / 海外参展商，整合工业规格书解析、海外多引擎 GEO、多语种 AI 创译与展中扫码捕获能力，构建从流量到商机的全链路出海增长体系。",
    stats: [
      { value: "14+", label: "覆盖海外主流 AI 引擎" },
      { value: "60+", label: "多语种创译支持" },
    ],
    cta: "获取出海方案",
    to: "/contact.html",
    features: [
      ["工业规格书智能解析", "版面表格精准还原，产品资料一键数字化"],
      ["海外多引擎 GEO", "让品牌在 ChatGPT、Gemini 等 AI 搜索中被看见"],
      ["展中移动端扫码捕获", "将 5 天展会流量转化为全年数字资产"],
      ["14+ 语种 AI 创译", "突破语言障碍，实现真正的本地化运营"],
      ["海外建站与 B2A 门户", "快速搭建符合海外买家习惯的品牌门户"],
      ["全链路商机闭环", "从曝光、询盘到成交的全流程追踪运营"],
    ],
  },
  {
    id: "operator",
    tag: "SUITE A · OPERATOR ECOSYSTEM",
    title: "运营商 Token FinOps",
    focus: "与渠道赋能方案",
    intro: "面向三大运营商集团、省地市产品部、政企 DICT 部与渠道网格，通过场景 Token 封装工具、FOCUS v1.5 计量与 BSS 对账能力，将低毛利裸 Token 升级为高留存行业 SKU，拉动 ARPU 与云网云专线续费。",
    cta: "了解运营商方案",
    to: "/contact.html",
    features: [
      ["场景 Token 封装", "将通用算力封装为行业可用的场景化产品"],
      ["FOCUS v1.5 计量", "标准化云成本计量，实现精细化管理"],
      ["BSS 对账系统", "打通业务支撑系统，结算清晰透明"],
      ["渠道赋能工具包", "助力渠道网络高效拓客与服务客户"],
    ],
  },
  {
    id: "public",
    tag: "SUITE C · GOVERNMENT",
    title: "政企 / 央国企可信传播",
    focus: "与品牌声誉治理方案",
    intro: "面向政企宣传部、融媒体中心、央国企品宣与党群部门，提供红头文件与政策 T+0 时效图谱、\"一条多解\" 分众派生、全过程审计留痕与舆情口碑监测能力，严守\"数据不出域、人责可追溯\"的安全红线。",
    cta: "了解政企方案",
    to: "/contact.html",
    features: [
      ["政策 T+0 时效图谱", "红头文件与政策第一时间智能解读"],
      ["\"一条多解\" 分众派生", "一份内容智能适配多渠道分众传播"],
      ["全过程审计留痕", "每项内容生产与传播全程可追溯"],
      ["舆情口碑监测", "国内外声音实时感知与风险预警"],
    ],
  },
];

const industries = [
  ["MANUFACTURING", "实体制造", "从品牌建站、智能拓客到内容营销与线索闭环，助力制造企业获取高质量 B2B 商机，实现内外贸全域增长。"],
  ["RETAIL", "消费零售", "全域会员运营、私域裂变、短视频种草与内容量产，帮助零售品牌实现线上线下一体化的增长闭环。"],
  ["HEALTHCARE", "医疗健康", "合规内容生产与品牌声誉管理，在满足行业监管要求的前提下实现专业内容的高效传播与获客。"],
  ["EDUCATION", "教育培训", "全渠道线索归集、智能 SDR 触达与私域运营，提升招生转化效率与学员生命周期价值。"],
  ["LOCAL LIFE", "本地生活", "短视频同城裂变、GEO 本地搜索优化与会员复购运营，助力本地商家实现高效获客与持续经营。"],
  ["BUSINESS SERVICE", "商务服务", "智慧名片、行为雷达与 AI 陪练质检，让专业服务团队的每一次客户接触都转化为可衡量的增长。"],
];
</script>

<style scoped>
.suite-intro {
  max-width: 560px;
  color: var(--text-dim);
  font-size: 15px;
  line-height: 1.9;
}

.suite-stats {
  display: flex;
  gap: 14px;
  margin: 22px 0 24px;
}

.suite-stat {
  flex: 1;
  max-width: 220px;
  padding: 16px 20px;
  border: 1px solid #dce7f7;
  border-radius: 12px;
  background: #f6f9ff;
}

.suite-stat strong {
  display: block;
  color: #2160e6;
  font-family: var(--font-en);
  font-size: 26px;
  font-weight: 800;
  line-height: 1.3;
}

.suite-stat span {
  color: #60738f;
  font-size: 13px;
}

.suite-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.suite-features article {
  display: flex;
  gap: 10px;
  padding: 18px;
  border: 1px solid #dfe8f6;
  border-radius: 12px;
  background: #fff;
}

.suite-check {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  border-radius: 50%;
  background: #e6f1ff;
  color: #2160e6;
  font-size: 12px;
  font-weight: 700;
}

.suite-features strong {
  display: block;
  margin-bottom: 4px;
  color: #10244a;
  font-size: 15px;
}

.suite-features p {
  margin: 0;
  color: #5d6f8b;
  font-size: 13px;
  line-height: 1.75;
}

.industry-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.industry-card {
  padding: 24px;
  border: 1px solid #dfe8f6;
  border-radius: 14px;
  background: #fff;
}

.industry-tag {
  color: #2160e6;
  font: 700 12px/1.6 var(--font-en);
  letter-spacing: 1.2px;
}

.industry-card h3 {
  margin: 10px 0 8px;
  color: #10244a;
  font-size: 18px;
}

.industry-card p {
  margin: 0;
  color: #5d6f8b;
  font-size: 13.5px;
  line-height: 1.8;
}

@media (max-width: 1000px) {
  .industry-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {

  .suite-features,
  .industry-grid {
    grid-template-columns: 1fr;
  }

  .suite-stats {
    flex-wrap: wrap;
  }
}
</style>
