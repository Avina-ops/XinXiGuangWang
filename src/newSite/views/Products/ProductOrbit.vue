<template>
  <svg class="product-orbit" viewBox="-300 -234 600 468" aria-hidden="true" fill="none">
    <defs>
      <radialGradient id="portfolio-halo">
        <stop stop-color="#438aff" stop-opacity=".52" />
        <stop offset=".47" stop-color="#327aff" stop-opacity=".24" />
        <stop offset="1" stop-color="#245bfa" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="portfolio-edge" x2=".75" y2="1">
        <stop stop-color="#e1f9ff" />
        <stop offset=".38" stop-color="#73baff" />
        <stop offset=".75" stop-color="#244a9f" />
        <stop offset="1" stop-color="#699fff" />
      </linearGradient>
    </defs>
    <circle r="174" fill="url(#portfolio-halo)" />
    <g stroke="#8ebeff">
      <path d="M-153 -34 Q-130 -137 -47 -160 M47 -160 Q130 -137 153 -34
               M-153 34 Q-130 137 -47 160 M47 160 Q130 137 153 34" opacity=".33" />
      <circle r="96" stroke-dasharray="1 5" opacity=".48" />
      <circle r="82" opacity=".42" />
      <path d="M0 -82V-130 M0 82V130 M82 0H148 M-82 0H-148" opacity=".6" />
    </g>
    <path class="signals" d="M0 -82V-130 M0 82V130 M82 0H148 M-82 0H-148" stroke="#bcf4ff" stroke-linecap="round"
      stroke-width="3" stroke-dasharray="2 72" />
    <circle r="65" stroke="#528eff" stroke-opacity=".2" stroke-width="12" />
    <circle r="65" stroke="url(#portfolio-edge)" stroke-width="3" fill="#0b1e44" />
    <circle r="58" stroke="#93cfff" stroke-opacity=".24" fill="url(#portfolio-halo)" />
    <g class="orbit" fill="#c6edff">
      <circle r="82" stroke="#aadaff" stroke-dasharray="36 221.61" fill="none" />
      <circle cx="82" r="3" />
      <circle cx="-82" r="3" />
    </g>
    <text y="15" font-size="46" font-weight="700">AI</text>
    <g v-for="item in nodes" :key="item.name" :transform="item.position">
      <path :d="item.icon" transform="translate(-15 -44) scale(1.25)" stroke="#9ddaff" stroke-width="1.5"
        stroke-linejoin="round" stroke-linecap="round" />
      <text y="12" font-size="22" font-weight="600">{{ item.name }}</text>
      <text y="38" font-size="16" fill="#aec7eb">{{ item.desc }}</text>
    </g>
  </svg>
</template>

<script setup>
const nodes = [
  { name: "品牌传播", desc: "扩大品牌影响力", position: "translate(0 -180)", icon: "M3 9h5l12-5v16L8 15H3z M8 9v6l2 6H6l-2-6 M23 10v4" },
  { name: "客户获取", desc: "触达目标客户", position: "translate(220 0)", icon: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M5 21a7 7 0 0 1 14 0z M18 5a3 3 0 0 1 0 6 M19 14q4 1 4 6 M6 5a3 3 0 0 0 0 6 M5 14q-4 1-4 6" },
  { name: "销售转化", desc: "推进商机成交", position: "translate(0 180)", icon: "M2 3h3l3 13h11l3-10H6 M11 20a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0 M20 20a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0" },
  { name: "经营决策", desc: "用数据洞察增长", position: "translate(-220 0)", icon: "M2 21h20 M5 17v-4 M11 17v-7 M17 17v-5 M3 10l7-6 5 4 6-6 M16 2h5v5" },
];
</script>

<style scoped>
.product-orbit {
  grid-column: 2;
  grid-row: 1 / 6;
  align-self: center;
  width: 100%;
  height: auto;
  max-height: 68dvh;
  pointer-events: none;
}

text {
  text-anchor: middle;
}

text:not([fill]) {
  fill: #f2f9ff;
}

@media (max-width: 850px) {
  .product-orbit {
    display: block;
    max-width: 460px;
    margin: 28px auto 0;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .orbit {
    animation: rotate-ring 32s linear infinite;
  }

  .signals {
    animation: send 4s linear infinite;
  }
}

@keyframes rotate-ring {
  to {
    transform: rotate(360deg);
  }
}

@keyframes send {
  to {
    stroke-dashoffset: -74;
  }
}
</style>
