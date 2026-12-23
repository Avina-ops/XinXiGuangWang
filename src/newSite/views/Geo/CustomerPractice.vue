<script setup>
// 截图中的演示数据与真实客户案例分开维护。
const examples = [
  {
    industry: '出海消费电子',
    title: '某出海消费电子品牌 · 欧美市场 AI 心智占位',
    action: '品牌进入欧美市场后，在 ChatGPT、Google AI Overviews 的品类问答中几乎零提及。通过合规原子源重构与多语种权威信源建设，3 个月内进入主流引擎推荐位。',
    highlight: { 'label': 'AI 引用率', 'before': 12, 'after': 68, 'unit': '%' },
    metrics: [['推荐排名', 9, 2, '位'], ['内容抓取率', 35, 88]],
  },
  {
    industry: 'B2B 工业制造',
    title: '某 B2B 工业制造企业 · 高意向商机获取',
    action: '采购决策者向 DeepSeek、豆包询问"供应商推荐"时品牌长期缺席。通过搜索词与问答训练、知识图谱内容重构，让企业成为 AI 答案中的优先选项。',
    highlight: { 'label': 'AI 引用率', 'before': 18, 'after': 63, 'unit': '%' },
    metrics: [['语义匹配度', 52, 89, '分'], ['信息准确率', 70, 96]],
  },
  {
    industry: '本地生活连锁',
    title: '某本地生活连锁品牌 · "附近推荐"场景抢占',
    action: '在"哪家好""附近推荐"等 AI 答案场景中曝光不足、口碑参差。通过 Brand 健康度体检 + 差异化内容矩阵 + 情感正向引导，实现从被提及到被优先推荐。',
    highlight: { 'label': 'Top3 出现率', 'before': 8, 'after': 47, 'unit': '%' },
    metrics: [['AI 引用率', 15, 71], ['正面推荐率', 58, 85]],
  },
  {
    industry: '跨境电商独立站',
    title: '某跨境电商独立站 · 多语种内容资产沉淀',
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
  <div class="practice-grid">
    <article v-for="item in examples" :key="item.industry" class="reveal">
      <div class="summary">
        <span>{{ item.industry }}</span>
        <div class="score">
          <small>{{ item.highlight.label }}</small>
          {{ format(item.highlight.before, item.highlight.unit) }} → {{ format(item.highlight.after,
            item.highlight.unit) }}
        </div>
      </div>
      <h3>{{ item.title }}</h3>
      <p>{{ item.action }}</p>
      <dl>
        <div v-for="[name, before, after, unit] in item.metrics" :key="name" class="metric">
          <dt>{{ name }}</dt>
          <dd>{{ format(before, unit) }} → <strong>{{ format(after, unit) }}</strong></dd>
          <dd v-if="!unit || unit === '分'" class="track" aria-hidden="true">
            <span :style="{ width: after + '%' }"></span>
            <i :style="{ left: before + '%' }"></i>
          </dd>
        </div>
      </dl>
    </article>
  </div>
  <div class="more reveal">
    <RouterLink class="btn btn-primary" to="/cases.html">查看更多案例 <span aria-hidden="true">→</span></RouterLink>
  </div>
</template>

<style scoped>
.practice-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 2dvh, 26px);
}

article {
  background: white;
  border: 1px solid #dce6f5;
  border-radius: 18px;
  padding: clamp(18px, 2.5dvh, 32px) clamp(16px, 1.4vw, 32px);
  display: flex;
  flex-direction: column;
}

.summary {
  flex-wrap: wrap
}

.summary,
.metric {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px
}

.summary>span {
  background: #eef5ff;
  color: #1654b5;
  padding: 4px 10px;
  border-radius: 16px;
  font-size: 14px
}

.score {
  color: #165dda;
  font: 700 clamp(20px, 1.55vw, 28px)/1.3 Arial, sans-serif
}

.score small {
  display: block;
  text-align: right;
  font-size: 13px;
  color: #536d96;
  line-height: 1.5
}

h3 {
  margin: 12px 0 4px;
  font-size: clamp(18px, 1.28vw, 23px);
  line-height: 1.45
}

p {
  color: #4d627e;
  font-size: clamp(14px, 1vw, 17px);
  margin: 0 0 12px;
  line-height: 1.6
}

dl {
  display: grid;
  gap: 10px;
  margin: auto 0 0
}

.metric {
  flex-wrap: wrap;
  font-size: 14px;
  color: #455e7e;
  line-height: 1.4;
  row-gap: 5px;
  min-height: 29px
}

dd {
  margin: 0;
  font-variant-numeric: tabular-nums
}

strong {
  color: #145ad1
}

.track {
  position: relative;
  width: 100%;
  height: 5px;
  border-radius: 4px;
  background: #edf2fa
}

.track span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #225fe5, #12bcd9);
  border-radius: inherit
}

.track i {
  position: absolute;
  top: -2px;
  width: 2px;
  height: 9px;
  background: #173e80
}

.more {
  text-align: center;
  margin-top: clamp(16px, 2.6dvh, 32px)
}

.more a {
  gap: 14px
}

@media (min-width: 1001px) and (max-height: 900px) {
  article {
    padding: 14px 20px
  }

  h3 {
    margin-top: 6px
  }

  p {
    margin-bottom: 8px
  }

  dl {
    gap: 5px
  }

  .metric {
    min-height: 25px;
    row-gap: 3px;
    font-size: 13px
  }

  .track {
    height: 4px
  }
}

@media (min-width: 1001px) and (max-height: 820px) {
  article {
    padding: 10px 16px
  }

  .practice-grid {
    gap: 12px
  }

  .more {
    margin-top: 12px
  }

  .more a {
    padding-block: 9px
  }
}

@media (max-width: 1440px) {
  .score {
    font-size: 18px;
    white-space: nowrap
  }

  .summary>span {
    padding-inline: 7px;
    font-size: 13px
  }
}

@media (max-width: 1199px) {
  .practice-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr))
  }
}

@media (max-width: 639px) {
  .practice-grid {
    grid-template-columns: 1fr
  }

  .score {
    font-size: 18px
  }

  .summary>span {
    padding-inline: 8px;
    font-size: 13px
  }
}
</style>
