<template>
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path :d="icons[name]" />
  </svg>
</template>

<script setup>
defineProps({ name: String });

// 每个产品对应一条描边路径，统一在外层 svg 中渲染。
const icons = {
  智站通: "M3 5h26v22H3zM3 11h26M8 8h1m3 0h1M9 16h14M9 21h8",
  智名片: "M2 6h28v20H2zM7 21q4-6 8 0M11 12a2 2 0 1 0 .1 0M19 13h6m-6 5h6",
  商机引擎: "M14 4a10 10 0 1 0 .1 0M22 22l7 7M9 17l4-5 3 3 4-5",
  智播矩阵: "M8 9h16v14H8zM14 13l5 3-5 3zM4 8q-5 8 0 16M28 8q5 8 0 16",
  矩阵通: "M4 4h9v9H4zM19 4h9v9h-9zM4 19h9v9H4zM19 19h9v9h-9z",
  鹰眼拓客: "M2 16Q16-4 30 16Q16 36 2 16ZM16 10a6 6 0 1 0 .1 0",
  "全栈 GEO 智擎": "M16 3a13 13 0 1 0 .1 0M3 16h26M16 3q-12 13 0 26q12-13 0-26",
  智文工场: "M6 3h13l7 7v19H6zM19 3v8h7M11 16h10m-10 5h7",
  智图工场: "M3 4h26v24H3zM3 24l9-10 6 7 5-5 6 7M21 9a2 2 0 1 0 .1 0",
  智视工场: "M3 7h18v18H3zM21 13l8-4v14l-8-4zM10 13l5 3-5 3z",
  增长闭环云: "M5 13a12 12 0 0 1 22-3l-6-1m6 1V4M27 19a12 12 0 0 1-22 3l6 1m-6-1v6M11 16l4 4 7-8",
  "经营驾驶舱 BI": "M4 4v24h25M10 22v-6m7 6V9m7 13V5",
};
</script>
