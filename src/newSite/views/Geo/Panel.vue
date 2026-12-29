<template>
  <div class="panel">
    <div class="bar"><strong>新熙 GEO　/　{{ title }}</strong><small>示例数据</small></div>
    <div class="numbers">
      <div v-for="[label, value] in groups[slide]" :key="label">
        {{ label }}<b>{{ value }}</b>
      </div>
    </div>
    <div class="bar">{{ trend }}<small>近 7 天</small></div>
    <svg viewBox="0 0 420 104" aria-hidden="true">
      <path stroke="#e2edff" d="M0 15H420M0 42H420M0 69H420M0 96H420" />
      <path :d="curve + ' V100H0Z'" fill="#367aff17" />
      <path :d="curve" stroke="#3376ff" stroke-width="3" fill="none" />
      <circle cx="350" cy="32" r="5" fill="white" stroke="#3376ff" stroke-width="3" />
    </svg>
    <div class="days"><span v-for="d in 7" :key="d">第{{ d }}天</span></div>
  </div>
</template>
<script setup>
defineProps({ title: String, slide: { type: Number, default: 0 }, trend: { type: String, default: "品牌提及率趋势" } });
const groups = [
  [["品牌提及率", "76%"], ["品牌推荐率", "52%"], ["官网引用率", "38%"]],
  [["待创作", "12"], ["待审核", "08"], ["已发布", "36"]],
  [["监测市场", "06"], ["采购问题", "128"], ["品牌提及率", "64%"]],
  [["内容访问", "1,280"], ["客户咨询", "56"], ["有效商机", "18"]]
];
const curve = "M0 86 Q40 92 70 70 T140 63 T210 46 T280 50 T350 32 T420 12";
</script>
<style scoped>
.panel {
  background: white;
  border: 5px solid #ffffff80;
  border-radius: 1.1em;
  padding: 1.5em;
  box-shadow: 0 16px 50px #2460b722;
  color: #213969;
  font-size: clamp(10px, 1vw, 14px);
  text-align: left
}

.bar,
.days,
.numbers {
  display: flex;
  align-items: center;
  justify-content: space-between
}

.bar {
  font-weight: bold
}

small,
.days {
  font-size: .8em;
  color: #7386a6;
  font-weight: 400
}

.numbers {
  gap: 1em;
  margin: 1em 0
}

.numbers div {
  flex: 1;
  background: #f4f8ff;
  padding: .8em;
  border-radius: .6em;
  font-size: .88em
}

b {
  display: block;
  font: 700 1.8em/1.5 Arial;
  color: #2866ed
}

svg {
  width: 100%;
  height: auto
}
</style>
