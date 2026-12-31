<template>
  <div class="strategy-board">
    <header>
      <h4>✦ AI 诊断与优化任务</h4>
      <span>诊断完成</span>
    </header>
    <div class="metrics">
      <div>营销机会 <b>{{ tasks.length }}</b> 项</div>
      <div>优先优化任务 <b>{{ urgent }}</b> 项</div>
    </div>
    <table aria-label="制造业 CRM 营销优化任务">
      <thead>
        <tr>
          <th>发现的问题</th>
          <th>AI 优化建议</th>
          <th>优先级</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="[issue, action, priority] in tasks" :key="issue">
          <td>{{ issue }}</td>
          <td>{{ action }}</td>
          <td><span :class="{ high: priority === '高' }">{{ priority }}</span></td>
        </tr>
      </tbody>
    </table>
    <div class="ready">✓ 优化方案已生成</div>
  </div>
</template>

<script setup>
const tasks = [
  ["私有化部署场景推荐率偏低", "补充部署能力说明", "高"],
  ["官网引用率落后于竞品", "新增产品选型指南", "高"],
  ["产品参数存在错误描述", "更新官方 FAQ", "高"],
  ["行业案例覆盖不足", "补充制造业应用案例", "中"]
];
const urgent = tasks.filter(([, , priority]) => priority === "高").length;
</script>

<style scoped>
.strategy-board {
  min-width: 0;
  background: white;
  border: 1px solid #e1ecff;
  border-radius: 16px;
  box-shadow: 0 16px 42px #1849980c;
  padding: clamp(12px, 2vw, 24px);
  container-type: inline-size;
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

h4 {
  margin: 0;
  color: #173569;
  font-size: clamp(15px, 4.4cqw, 18px);
}

span {
  display: inline-block;
  border-radius: 6px;
  color: #215eca;
  background: #edf4ff;
  padding: 3px 9px;
  font-size: 12px;
}

table {
  border-collapse: collapse;
  table-layout: fixed;
  width: 100%;
  font-size: clamp(12px, 3cqw, 14px);
}

th,
td {
  text-align: left;
  padding: 14px 1.6%;
}

th {
  white-space: nowrap;
  background: #f3f7ff;
  color: #37527b;
  font-weight: 500;
}

th:first-child {
  width: 45%;
  border-radius: 6px 0 0 6px;
}

th:last-child,
td:last-child {
  width: 46px;
  text-align: center;
}

td {
  border-bottom: 1px solid #eaf0fa;
}

tr:last-child td {
  border: none;
}

td:nth-child(2) {
  color: #185dc3;
}

.metrics {
  display: flex;
  gap: 10px;
  font-size: 13px;
}

.metrics div {
  flex: 1;
  padding: 10px 4px;
  text-align: center;
  background: #eff6ff;
  border-radius: 8px;
  margin-bottom: 14px;
}

.metrics div+div {
  background: #f4f1ff;
}

.metrics b {
  color: #236afa;
  font-size: 21px;
}

.metrics div+div b {
  color: #7154db;
}

.ready {
  margin-top: 10px;
  color: #07806a;
  font-size: 13px;
}

.high {
  color: #bd481b;
  background: #fff0e7;
}

@container (max-width: 290px) {

  th,
  td {
    padding: 12px 2px;
  }

  th:first-child {
    width: 42%;
  }

  th:last-child,
  td:last-child {
    width: 42px;
  }
}
</style>
