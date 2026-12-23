<template>
  <PageBanner label="NEWS &amp; INSIGHTS" title="新闻动态" intro="了解新熙科技的最新动态、产品进展与行业洞察，把握 Agentic MarTech 时代的增长脉搏。" />

  <section v-for="(group, gi) in groups" :key="group.label" class="section"
    :class="gi === 0 ? 'section-white' : 'section-light'">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">{{ group.label }}</div>
        <h2 class="sec-title">{{ group.title }}</h2>
      </div>
      <div class="news-list">
        <article v-for="(post, i) in group.posts" :id="'post' + (gi * 3 + i + 1)" :key="post.title"
          class="news-card reveal" :class="i ? 'reveal-delay-' + i : ''">
          <div class="news-cover"><span>{{ post.type }}</span></div>
          <div class="news-body">
            <div class="news-date">{{ post.date }}</div>
            <h3 class="news-title">{{ post.title }}</h3>
            <p class="news-excerpt">{{ post.text }}</p>
            <RouterLink class="link-arrow" :to="post.to">查看相关专题 →</RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact title="保持关注，与增长同行" desc="订阅我们的动态，第一时间获取 Agentic MarTech 的最新洞察与产品进展。" primary-text="联系我们"
      primary-to="/contact.html" secondary-text="" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";

const groups = [
  {
    label: "LATEST NEWS",
    title: "最新动态",
    posts: [
      {
        type: "COMPANY NEWS",
        date: "2026.11.25",
        title: "新熙科技发布《面向全球与本土的 AI 全域增长平台完整解决方案》",
        text: "以 1 个 Agentic OS 底座、3 大核心业务云、12 款标准产品与 3 大战略行业套件，构建生产级智能体工程体系，100% 覆盖企业全链路营销痛点。",
        to: "/products.html",
      },
      {
        type: "PRODUCT",
        date: "2026.10.18",
        title: "全栈 GEO 智擎升级：覆盖海内外 14+ 主流 AI 引擎",
        text: "通过跨平台监测，从提及频率、引用来源与推荐顺位分析品牌在 AI 搜索中的表现。",
        to: "/geo.html",
      },
      {
        type: "INDUSTRY",
        date: "2026.09.12",
        title: "三大战略行业套件发布，深耕出海、运营商与政企场景",
        text: "本次发布的套件分别面向运营商、出海制造企业和政企机构，支持费用核对、展会线索跟进和政策信息发布。",
        to: "/solutions.html",
      },
    ],
  },
  {
    label: "INSIGHTS",
    title: "行业洞察",
    posts: [
      {
        type: "INSIGHT",
        date: "2026.08.30",
        title: "Agentic MarTech：营销科技的下一站",
        text: "从营销自动化到智能体协同，解析生产级智能体工程如何重塑企业的增长逻辑与组织能力。",
        to: "/technology.html",
      },
      {
        type: "INSIGHT",
        date: "2026.07.22",
        title: "GEO 时代：让品牌在 AI 搜索中被看见",
        text: "当消费者开始向 AI 提问，品牌如何重构内容资产与搜索策略，抢占生成式搜索的曝光先机。",
        to: "/geo.html",
      },
      {
        type: "INSIGHT",
        date: "2026.06.15",
        title: "全球与本土双轮驱动：企业出海增长新范式",
        text: "解析出海制造企业如何借助多语种建站、海外 GEO 与展会 GTM，将短期流量转化为长期数字资产。",
        to: "/solutions.html#global",
      },
    ],
  },
];
</script>

<style scoped>
.news-card {
  display: flex;
  flex-direction: column;
  cursor: default;
}

.news-card .news-title {
  margin: 8px 0;
  font-size: 17px;
  line-height: 1.55;
}

.news-card .link-arrow {
  display: inline-block;
  margin-top: 14px;
  font-size: 13px;
}

.news-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
}

.news-excerpt {
  margin: 0;
  line-height: 1.8;
}
</style>
