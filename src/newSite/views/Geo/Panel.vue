<template>
  <div class="panel">
    <div class="bar"><strong>新熙 GEO　/　{{ title }}</strong></div>
    <div class="numbers">
      <div v-for="[label, value] in (diagnostic ? sample : groups[slide])" :key="label">
        {{ label }}<b>{{ value }}</b>
      </div>
    </div>
    <div class="bar">
      <span v-if="compare" class="series"><span>品牌提及率</span><span>品牌推荐率</span></span>
      <template v-else>{{ trend }}</template>
      <small>近 7 天</small>
    </div>
    <svg viewBox="0 0 420 104" aria-hidden="true">
      <path stroke="#e2edff" d="M0 15H420M0 42H420M0 69H420M0 96H420" />
      <path :d="curve + ' V100H0Z'" fill="#367aff17" />
      <g v-if="compare">
        <path :d="recommended + ' V100H0Z'" fill="#ff806823" />
        <path :d="recommended" stroke="#fa7965" stroke-width="2.5" fill="none" />
        <circle cx="350" cy="64" r="4" fill="white" stroke="#fa7965" stroke-width="2.5" />
      </g>
      <path :d="curve" stroke="#3376ff" stroke-width="3" fill="none" />
      <circle cx="350" cy="32" r="5" fill="white" stroke="#3376ff" stroke-width="3" />
    </svg>
    <div class="days"><span v-for="d in 7" :key="d">第{{ d }}天</span></div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  compare: Boolean,
  diagnostic: Boolean,
  slide: { type: Number, default: 0 },
  trend: { type: String, default: "品牌提及率趋势" }
});

const sample = [["品牌提及率", "60%"], ["品牌推荐率", "40%"], ["官网引用率", "25%"]];
const groups = [
  [["品牌提及率", "76%"], ["品牌推荐率", "52%"], ["官网引用率", "38%"]],
  [["待创作", "12"], ["待审核", "08"], ["已发布", "36"]],
  [["监测市场", "06"], ["采购问题", "128"], ["品牌提及率", "64%"]],
  [["内容访问", "1,280"], ["客户咨询", "56"], ["有效商机", "18"]]
];
const recommended = "M0 96 Q40 94 70 87 T140 82 T210 72 T280 75 T350 64 T420 49";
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
  text-align: left;
}

.bar,
.days,
.numbers {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.bar {
  font-weight: bold;
}

small,
.days {
  font-size: 0.8em;
  color: #7386a6;
  font-weight: 400;
}

.numbers {
  gap: 1em;
  margin: 1em 0;
}

.numbers div {
  flex: 1;
  background: #f4f8ff;
  padding: 0.8em;
  border-radius: 0.6em;
  font-size: 0.88em;
}

b {
  display: block;
  font: 700 1.8em/1.5 Arial;
  color: #2866ed;
}

svg {
  width: 100%;
  height: auto;
}

.series {
  display: flex;
  gap: 1em;
}

.series span::before {
  content: "";
  display: inline-block;
  width: 0.65em;
  height: 0.65em;
  border-radius: 50%;
  background: #3376ff;
  margin-right: 0.4em;
}

.series span+span::before {
  background: #fa7965;
}
</style>
