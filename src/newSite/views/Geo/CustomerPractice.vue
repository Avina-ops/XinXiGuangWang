<script setup>
const applications = [
  ['出海消费电子', '海外市场拓展', '不同语种的产品资料不一致', '统一多语言规格与售后条款，补充本地评测及官方资料链接。', '品牌引用率、推荐表现'],
  ['B2B 工业制造', '供应商选型', '采购方难以判断设备是否满足工况要求', '补充参数范围、资质证明和选型指南，明确产品适用条件。', '品牌提及率、信息准确率'],
  ['本地生活连锁', '门店服务查询', '不同平台的门店服务信息存在偏差', '核对门店地址与营业时间，逐店标明可预约项目及服务半径。', '信息准确率、品牌提及率'],
  ['跨境电商', '跨境商品选购', '相近型号的功能与购买条件容易混淆', '制作型号对照表，按地区补充配送、退换与保修说明。', '品牌引用率、信息准确率'],
]
</script>

<template>
  <div role="region" aria-label="行业应用列表">
    <div class="geo-list-head">
      <span>行业应用</span>
      <span>业务问题与优化措施</span>
      <span>评估指标</span>
    </div>
    <article v-for="[industry, scene, problem, action, metrics] in applications" :key="industry" class="reveal">
      <div class="who">
        <h3>{{ industry }}</h3><small>{{ scene }}</small>
      </div>
      <p class="action"><strong>{{ problem }}</strong><br>{{ action }}</p>
      <p class="measures" aria-label="评估指标">{{ metrics }}</p>
    </article>
  </div>
  <div class="more reveal">
    <RouterLink class="btn btn-primary" to="/cases.html">查看客户案例 <span aria-hidden="true">→</span></RouterLink>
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

.measures {
  margin: 0;
  color: #195bc4;
  font-size: var(--list-body-size);
}

.action strong {
  color: #0d2445;
  font-weight: 600;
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

}
</style>
