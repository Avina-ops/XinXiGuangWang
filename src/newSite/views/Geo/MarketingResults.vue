<template>
  <section id="marketing-results">
    <div class="results-inner">
      <h2>让 AI 推荐转化为看得见的业务增长</h2>
      <p>追踪品牌在 AI 搜索中的推荐表现，结合客户留资与销售跟进，衡量营销投入带来的商机。</p>
      <div class="report">
        <header>制造业 CRM 选型推广<span>营销效果报告示例</span></header>
        <div class="highlights">
          <div v-for="[label,value,unit] in highlights" :key="label">
            <strong>{{ value }}<small>{{ unit }}</small></strong>{{ label }}
          </div>
        </div>
        <div class="charts">
          <div class="compare">
            <h3>品牌 AI 搜索表现</h3>
            <div class="legend"><span>优化前</span><span>优化后</span></div>
            <div v-for="[label,before,after] in search" :key="label" class="metric">
              <div>{{ label }}<b>↑ {{ after-before }} 个百分点</b></div>
              <div class="bar"><i :style="{width:before+'%'}"></i>{{ before }}%</div>
              <div class="bar"><i :style="{width:after+'%'}"></i>{{ after }}%</div>
            </div>
          </div>
          <div class="sales">
            <h3>全渠道营销转化</h3>
            <div class="funnel">
              <div v-for="([label,value],i) in sales" :key="label" :style="{width:(100-i*9)+'%'}">
                <span>{{ label }}</span><b>{{ value.toLocaleString('en-US') }}</b>
              </div>
            </div>
            <p>全渠道共获得 {{ sales[2][1] }} 条有效销售线索，其中 <b>12 条</b>可验证为 AI 引荐。</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// DOCX 31.5、31.6 的演示报告，非客户实际业绩。
const search = [
  ["品牌自然提及率", 24, 48],
  ["主动推荐率", 16, 32],
  ["官网引用率", 8, 21],
  ["信息准确率", 81, 96]
];
const sales = [
  ["落地页有效访问", 1200],
  ["客户留资", 96],
  ["有效销售线索", 58],
  ["销售合格线索", 32],
  ["销售商机", 15]
];
const highlights = [
  ...search.slice(0, 2).map(([label, , value]) => [label, value, "%"]),
  [sales[2][0], sales[2][1], "条"],
  [sales[4][0], sales[4][1], "个"]
];
</script>

<style scoped>
#marketing-results {
  background: linear-gradient(#edf5ff, #e6efff);
  color: #425777;
}

.results-inner {
  width: min(var(--site-content-max), 92%);
  margin: auto;
}

h2,
h3,
p {
  margin: 0;
}

h2,
h3 {
  color: #122341;
  font-weight: 500;
  line-height: 1.4;
}

h2 {
  font-size: var(--heading-size);
  text-wrap: balance;
}

h2 + p {
  margin: 10px auto 38px;
}

.report {
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 12px 40px #2355990c;
}

header {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  padding-top: 26px;
  font-weight: 600;
  color: #1c3865;
}

header span {
  font-size: 12px;
  font-weight: 400;
  background: #eef5ff;
  border-radius: 5px;
  padding: 2px 8px;
  color: #3466b9;
}

.highlights {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 24px 0 32px;
}

.highlights div + div {
  border-left: 1px solid #e3ecfa;
}

strong {
  display: block;
  font: 700 clamp(36px, 4vw, 54px)/1.25 Arial;
  color: #1764ec;
}

small {
  font-size: .5em;
  margin-left: 4px;
}

.charts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding: 0 3% 3%;
  font-size: 14px;
}

.charts > div {
  padding: 26px 7%;
  border-radius: 14px;
  background: #f6f9ff;
}

h3 {
  font-size: 20px;
}

.legend {
  margin: 12px 0;
  display: flex;
  justify-content: center;
  gap: 24px;
  font-size: 12px;
}

.legend span::before {
  content: "";
  display: inline-block;
  width: 10px;
  height: 10px;
  background: #b6c8e7;
  margin-right: 6px;
  border-radius: 3px;
}

.legend span + span::before {
  background: #377aff;
}

.metric {
  margin-top: 12px;
}

.metric div {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.metric b,
.sales p b {
  color: #1662ce;
}

.metric .bar {
  white-space: nowrap;
  justify-content: start;
  padding-right: 34px;
  font: 12px/17px Arial;
  gap: 6px;
}

.bar i {
  height: 7px;
  flex-shrink: 0;
  border-radius: 5px;
  background: #b6c8e7;
}

.bar:last-child i {
  background: linear-gradient(90deg, #73baff, #316cff);
}

.sales {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.funnel div {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin: 4px auto;
  height: 48px;
  background: linear-gradient(110deg, #518afa, #396def);
  color: white;
  clip-path: polygon(0 0, 100% 0, calc(100% - 17px) 100%, 17px 100%);
}

.funnel div:nth-child(2) {
  background: #386ceb;
}

.funnel div:nth-child(3) {
  background: #405adb;
}

.funnel div:nth-child(4) {
  background: #584ed2;
}

.funnel div:last-child {
  background: #7144c9;
}

.funnel b {
  font: bold 20px Arial;
}

@media (max-width: 800px) {
  .charts {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .charts > div {
    padding: 20px 5%;
  }

  .highlights {
    grid-template-columns: 1fr 1fr;
    gap: 16px 0;
    font-size: 14px;
  }

  .highlights div:nth-child(3) {
    border: none;
  }

  header {
    flex-wrap: wrap;
    gap: 6px;
    font-size: 14px;
  }
}
</style>
