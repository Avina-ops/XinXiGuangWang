<script setup>
// 截图中的演示数据与真实客户案例分开维护。
const examples = [
  {
    industry: '出海消费电子',
    title: '某出海消费电子品牌',
    action: '品牌进入欧美市场后，在 ChatGPT、Google AI Overviews 的品类问答中几乎零提及。通过合规原子源重构与多语种权威信源建设，3 个月内进入主流引擎推荐位。',
    highlight: { 'label': 'AI 引用率', 'before': 12, 'after': 68, 'unit': '%' },
    metrics: [['推荐排名', 9, 2, '位'], ['内容抓取率', 35, 88]],
  },
  {
    industry: 'B2B 工业制造',
    title: '某 B2B 工业制造企业',
    action: '采购决策者向 DeepSeek、豆包询问"供应商推荐"时品牌长期缺席。通过搜索词与问答训练、知识图谱内容重构，让企业成为 AI 答案中的优先选项。',
    highlight: { 'label': 'AI 引用率', 'before': 18, 'after': 63, 'unit': '%' },
    metrics: [['语义匹配度', 52, 89, '分'], ['信息准确率', 70, 96]],
  },
  {
    industry: '本地生活连锁',
    title: '某本地生活连锁品牌',
    action: '在"哪家好""附近推荐"等 AI 答案场景中曝光不足、口碑参差。通过 Brand 健康度体检 + 差异化内容矩阵 + 情感正向引导，实现从被提及到被优先推荐。',
    highlight: { 'label': 'Top3 出现率', 'before': 8, 'after': 47, 'unit': '%' },
    metrics: [['AI 引用率', 15, 71], ['正面推荐率', 58, 85]],
  },
  {
    industry: '跨境电商独立站',
    title: '某跨境电商独立站',
    action: '面向海外市场的多语种内容资产薄弱，Perplexity、Gemini 等引擎收录有限。通过问答式内容模板与全域信源收录分析，让商品在 AI 购物推荐中持续曝光。',
    highlight: { 'label': '覆盖平台数', 'before': 22, 'after': 115, 'unit': '个' },
    metrics: [['内容抓取率', 40, 86], ['AI 引用率', 20, 66]],
  },
]

function format(value, unit = '%') {
  return unit === '位' ? '第' + value + unit : value + unit
}
</script>

<template>
  <div class="practice-list" tabindex="0" role="region" aria-label="行业应用示例列表">
    <article v-for="item in examples" :key="item.industry" class="reveal">
      <div class="who">
        <h3>{{ item.title }}</h3>
        <small>{{ item.industry }}</small>
      </div>
      <p class="action">{{ item.action }}</p>
      <dl>
        <div class="metric metric-primary">
          <dt>{{ item.highlight.label }}</dt>
          <dd>{{ format(item.highlight.before, item.highlight.unit) }} <i aria-hidden="true">→</i> <strong>{{
            format(item.highlight.after, item.highlight.unit) }}</strong></dd>
        </div>
        <div v-for="[name, before, after, unit] in item.metrics" :key="name" class="metric">
          <dt>{{ name }}</dt>
          <dd>{{ format(before, unit) }} <i aria-hidden="true">→</i> <strong>{{ format(after, unit) }}</strong></dd>
        </div>
      </dl>
    </article>
  </div>
  <div class="more reveal">
    <RouterLink class="btn btn-primary" to="/cases.html">查看更多案例 <span aria-hidden="true">→</span></RouterLink>
  </div>
</template>

<style scoped>
.practice-list {
  max-height: calc(100svh - var(--header-height, 72px) - 300px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 12px;
  scrollbar-width: thin;
  scrollbar-color: #b6c8e2 transparent;
}

.practice-list::-webkit-scrollbar {
  width: 6px;
}

.practice-list::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #b6c8e2;
}

.practice-list:focus-visible {
  outline: 2px solid #165dda;
  outline-offset: 6px;
  border-radius: 6px;
}

article {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 2.2fr) minmax(0, 1.25fr);
  align-items: center;
  gap: var(--column-gap);
  border-top: 1px solid #ccd9ec;
  padding-block: clamp(16px, 2.6vh, 30px);
}

h3 {
  margin: 0;
  font-size: clamp(18px, 1.45vw, 24px);
  font-weight: 600;
  line-height: 1.4;
  color: #0d2445;
}

.who small {
  display: inline-block;
  margin-top: 6px;
  padding: 2px 9px;
  border-radius: 999px;
  background: #e8f0fb;
  color: #44628a;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: nowrap;
}

.action {
  margin: 0;
  color: #48607d;
  font-size: clamp(14px, 1.02vw, 16px);
  line-height: 1.75;
}

dl {
  display: grid;
  gap: 5px;
  margin: 0;
}

.metric {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: clamp(13px, .95vw, 15px);
  line-height: 1.55;
  color: #4c6684;
}

.metric dt {
  white-space: nowrap;
}

.metric dd {
  margin: 0;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  color: #4c6684;
}

.metric i {
  font-style: normal;
  color: #8ea6c2;
}

.metric strong {
  color: #145ad1;
  font-weight: 700;
}

.metric-primary {
  padding-bottom: 6px;
  margin-bottom: 2px;
  border-bottom: 1px solid #dfe8f5;
}

.metric-primary dt {
  color: #0d2f5e;
  font-weight: 700;
}

.metric-primary dd {
  font-size: clamp(18px, 1.4vw, 23px);
  font-weight: 700;
  line-height: 1.35;
  color: #165dda;
}

.metric-primary i {
  color: #6f8fb6;
}

.metric-primary strong {
  color: #165dda;
}

.more {
  text-align: center;
  margin-top: clamp(16px, 2.6dvh, 32px);
}

.more a {
  gap: 14px;
}

@media (min-width: 1001px) and (max-height: 900px) {
  article {
    padding-block: 12px;
  }

  .metric {
    gap: 8px;
  }

  dl {
    gap: 2px;
  }

  .metric-primary {
    padding-bottom: 3px;
    margin-bottom: 0;
  }

  .metric-primary dd {
    font-size: 18px;
  }

  .more {
    margin-top: 12px;
  }

  .more a {
    padding-block: 9px;
  }
}

@media (max-width: 900px) {
  .practice-list {
    max-height: none;
    overflow: visible;
    padding-right: 0;
  }

  article {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding-block: 20px;
  }

  .action {
    font-size: 15px;
  }

  dl {
    gap: 6px;
  }

  .metric {
    font-size: 14px;
  }

  .metric-primary dd {
    font-size: 19px;
  }
}
</style>
