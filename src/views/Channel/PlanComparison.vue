<template>
  <section id="compare" class="extra">
    <small>Compare plans</small>
    <h2>服务版本对比</h2>
    <p>按主要使用需求对比，具体产品权益与交付范围以双方确认的方案为准。</p>
    <div class="comparison" tabindex="0" role="region" aria-label="版本对比，可横向滚动">
      <table>
        <thead>
          <tr>
            <th scope="col">对比项</th>
            <th v-for="plan in plans" :key="plan.code" scope="col">{{ plan.title }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[label, ...values] in differences" :key="label">
            <th scope="row">{{ label }}</th>
            <td v-for="value in values" :key="value">{{ value }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <RouterLink to="/business.html">预约演示 →</RouterLink>
  </section>
</template>

<script setup>
import { plans } from "../catalog";

const differences = [
  ["首要目标", "搭建线上入口", "协同获客与经营", "开拓海外市场", "管控内容与部署"],
  ["渠道与获客", "基础站点、智能名片", "多渠道获客与线索归集", "多语种门户、展会获客", "按项目对接业务系统"],
  ["内容与知识", "基础内容创作", "图文与视频协同生产", "本地化内容与海外 GEO", "权威知识库、三审三校"],
  ["经营与治理", "基础 GEO", "商机跟进与经营分析", "海外商机管理", "私有化部署、AI 成本治理"],
  ["服务方式", "按需订阅", "年度订阅", "专业服务", "项目定制"]
];
</script>

<style scoped>
.channel .comparison {
  overflow-x: auto;
  margin: 24px 0;
}

table {
  width: 100%;
  min-width: 850px;
  border-collapse: collapse;
  text-align: left;
}

td,
th {
  padding: 16px;
  border-bottom: 1px solid #dce5f1;
}

th {
  background: #eff5fe;
}

th:first-child {
  position: sticky;
  left: 0;
  white-space: nowrap;
}
</style>
