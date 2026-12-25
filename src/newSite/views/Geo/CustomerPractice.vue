<script setup>
const applications = [
  ['消费电子出海', '这款耳机在德国购买后，能在当地保修吗？', '在当地语言的产品页列明保修期限、适用地区与维修渠道。'],
  ['工业制造', '哪些供应商的设备能在零下 20℃ 连续运行？', '在选型指南中区分工作温度与存储温度，附上对应型号的测试依据。'],
  ['本地生活', '附近哪家门店周末可以预约上门安装？', '统一官网与门店平台的营业时间，逐店标明服务区域和预约方式。'],
  ['跨境电商', '标准版和海外版有什么区别？配件能通用吗？', '用型号对照表说明规格差异，列出各地区版本兼容的配件。'],
]
</script>

<template>
  <div class="examples" role="region" aria-label="GEO 行业应用示例">
    <div class="example-head">
      <span>代表性行业场景</span><span>客户向 AI 提问</span><span>企业如何优化内容</span>
    </div>
    <article v-for="[industry, question, action] in applications" :key="industry" class="reveal">
      <h3>{{ industry }}</h3>
      <p class="question">{{ question }}</p>
      <p>{{ action }}</p>
    </article>
  </div>
</template>

<style scoped>
.example-head,
article {
  display: grid;
  grid-template-columns: 1fr 2fr 2.4fr;
  align-items: center;
  gap: var(--column-gap);
  padding-inline: 16px;
}

.example-head {
  background: #165cc9;
  color: white;
  padding-block: 9px;
  font-size: 14px;
  font-weight: 600;
}

article {
  padding-block: clamp(14px, 2.4vh, 28px);
  border-bottom: 1px solid #d5e0ef;
}

h3,
p {
  margin: 0;
}

h3 {
  color: #0d2445;
  font-size: var(--list-title-size);
}

p {
  color: #48607d;
  font-size: var(--list-body-size);
  line-height: 1.7;
}

.question {
  color: #17345f;
  font-weight: 600;
}

@media (max-width: 900px) {
  .example-head {
    display: none;
  }

  article {
    grid-template-columns: 1fr;
    gap: 6px;
    padding-inline: 0;
  }

  h3 {
    color: #195bc4;
    font-size: 16px;
  }
}
</style>
