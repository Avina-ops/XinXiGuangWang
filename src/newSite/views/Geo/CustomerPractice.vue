<script setup>
// 截图中的演示数据与真实客户案例分开维护。
const examples = [
  {
    industry: '出海消费电子',
    title: '某出海消费电子品牌',
    action: '品牌进入欧美市场后，在 AI 产品选购问答中较少被提及。通过完善多语言产品资料、补充评测信息与官方引用来源，对比优化前后的品牌引用率和推荐表现。',
    highlight: { 'label': 'AI 引用率', 'before': 12, 'after': 68, 'unit': '%' },
    metrics: [['推荐排名', 9, 2, '位'], ['内容抓取率', 35, 88]],
  },
  {
    industry: 'B2B 工业制造',
    title: '某 B2B 工业制造企业',
    action: '采购人员通过 AI 寻找供应商时，企业较少出现在推荐结果中。针对常见采购问题，补充产品规格、企业资质与选型说明，持续观察品牌提及和信息准确性的变化。',
    highlight: { 'label': 'AI 引用率', 'before': 18, 'after': 63, 'unit': '%' },
    metrics: [['语义匹配度', 52, 89, '分'], ['信息准确率', 70, 96]],
  },
  {
    industry: '本地生活连锁',
    title: '某本地生活连锁品牌',
    action: '客户通过 AI 查询附近门店或比较服务品牌时，部分门店信息不完整。通过统一营业时间、服务范围与门店资料，持续评估品牌在本地搜索场景中的推荐表现。',
    highlight: { 'label': 'Top3 出现率', 'before': 8, 'after': 47, 'unit': '%' },
    metrics: [['AI 引用率', 15, 71], ['正面推荐率', 58, 85]],
  },
  {
    industry: '跨境电商独立站',
    title: '某跨境电商独立站',
    action: '海外商品页面缺少完整的多语言规格与选购说明。通过补充产品参数、常见问答和购买条件，跟踪商品信息在不同 AI 平台中的引用与推荐变化。',
    highlight: { label: 'AI 引用率', before: 20, after: 66, unit: '%' },
    metrics: [['内容抓取率', 40, 86]],
  },
]

function format(value, unit = '%') {
  return unit === '位' ? '第' + value + unit : value + unit
}
</script>

<template>
  <div role="region" aria-label="行业应用列表">
    <div class="geo-list-head">
      <span>行业应用</span>
      <span>优化动作</span>
      <span>可见度指标变化</span>
    </div>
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
    <RouterLink class="btn btn-primary" to="/cases.html">查看更多行业应用 <span aria-hidden="true">→</span></RouterLink>
  </div>
</template>

<style scoped>
article {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 2.2fr) minmax(0, 1.25fr);
  align-items: center;
  gap: var(--column-gap);
  border-top: 1px solid #ccd9ec;
  padding-block: clamp(14px, 2.1vh, 24px);
}

[role="region"]>.geo-list-head {
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 2.2fr) minmax(0, 1.25fr);
  background: #c62828;
}

[role="region"]>.geo-list-head+article {
  border-top: 0;
}

h3 {
  margin: 0;
  font-size: var(--list-title-size, clamp(20px, 1.35vw, 26px));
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
  font-size: var(--list-meta-size, clamp(12.5px, 0.85vw, 15px));
  line-height: 1.6;
  white-space: nowrap;
}

.action {
  margin: 0;
  color: #48607d;
  font-size: var(--list-body-size, clamp(15px, 0.95vw, 18px));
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
  font-size: var(--list-body-size, clamp(15px, 0.95vw, 18px));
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
  font-size: calc(var(--list-body-size, clamp(15px, 0.95vw, 18px)) + 3px);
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
    padding-block: 9px;
  }

  .metric {
    gap: 8px;
  }

  dl {
    gap: 1px;
  }

  .metric-primary {
    padding-bottom: 2px;
    margin-bottom: 0;
  }

  .more {
    margin-top: 8px;
  }

  .more a {
    padding-block: 9px;
  }
}

@media (max-width: 900px) {
  article {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding-block: 20px;
  }

  dl {
    gap: 6px;
  }
}
</style>
