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
      <radialGradient id="planet-blue" fx=".26" fy=".17">
        <stop stop-color="#8ddfff" />
        <stop offset=".22" stop-color="#346dd5" />
        <stop offset=".55" stop-color="#132f77" />
        <stop offset=".85" stop-color="#040d2c" />
        <stop offset=".97" stop-color="#173e89" />
        <stop offset="1" stop-color="#78cdff" />
      </radialGradient>
      <clipPath id="dust-front">
        <rect x="-190" width="380" height="85" />
      </clipPath>
      <clipPath id="dust-back">
        <rect x="-190" y="-85" width="380" height="85" />
      </clipPath>
      <g id="stellar-disk" transform="scale(1 .36)">
        <g class="orbit" stroke-linecap="round">
          <circle r="126" stroke="#508aff" stroke-width="40" opacity=".09" />
          <circle r="122" stroke="#86caff" stroke-width="13" opacity=".17" />
          <circle v-for="i in 25" :key="i" :r="90 + i * 3" stroke="url(#portfolio-edge)" :opacity=".16 + (i % 5) * .09"
            :stroke-width="i % 3 ? 1 : 2.4" :stroke-dasharray="'0.2 ' + (3 + i % 7) + ' 1 ' + (5 + i % 4) + ' .4 9'"
            :stroke-dashoffset="i * 13" />
          <path v-for="a in [0, 120, 240]" :key="a" :transform="'rotate(' + a + ')'"
            d="M-84 0 C-84 -125 133 -161 150 -8 Q161 81 76 147" stroke="url(#portfolio-edge)" stroke-width="2"
            opacity=".75" />
          <circle r="122" stroke="#e0faff" stroke-width="5" stroke-dasharray=".1 91 .2 128 .1 67" />
        </g>
      </g>
      <g id="portfolio-spark">
        <circle r="15" fill="url(#portfolio-halo)" />
        <path d="M0 -8 1 -1 6 0 1 1 0 8 -1 1 -6 0 -1 -1Z" fill="#ccefff" />
      </g>
    </defs>
    <circle r="182" fill="url(#portfolio-halo)" />
    <g class="sparkles">
      <use href="#portfolio-spark" x="-116" y="-103" />
      <use href="#portfolio-spark" transform="translate(118 96) scale(.7)" />
      <path d="M-148 -81h.1 M-67 -127h.1 M98 119h.1 M186 83h.1" stroke="#94ccff" stroke-width="2"
        stroke-linecap="round" />
    </g>
    <g class="sparkles delayed">
      <use href="#portfolio-spark" transform="translate(167 -94) scale(.8)" />
      <use href="#portfolio-spark" x="-146" y="111" />
      <path d="M-183 91h.1 M-89 120h.1 M116 -117h.1 M192 -74h.1" stroke="#b1ddff" stroke-width="2"
        stroke-linecap="round" />
    </g>
    <g transform="rotate(-23)">
      <path d="M-178 0A178 58 0 1 1 178 0" stroke="#889cff" opacity=".3" />
      <path d="M-169 0A169 65 0 1 1 169 0" stroke="#93dfff" opacity=".42" stroke-dasharray="1 6" />
      <g clip-path="url(#dust-back)">
        <use href="#stellar-disk" />
      </g>
      <circle r="78" fill="url(#planet-blue)" stroke="url(#portfolio-edge)" stroke-width="2" />
      <path d="M-67 -26 A72 72 0 0 1 30 -65" stroke="#c9faff" stroke-width="2" opacity=".65" />
      <g clip-path="url(#dust-front)">
        <use href="#stellar-disk" />
      </g>
      <path d="M178 0A178 58 0 0 1 -178 0" stroke="#889cff" opacity=".3" />
      <path d="M169 0A169 65 0 0 1 -169 0" stroke="#93dfff" opacity=".42" stroke-dasharray="1 6" />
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
  {
    name: "品牌传播",
    desc: "扩大品牌影响力",
    position: "translate(0 -180)",
    icon: "M3 9h5l12-5v16L8 15H3z M8 9v6l2 6H6l-2-6 M23 10v4"
  },
  {
    name: "客户获取",
    desc: "触达目标客户",
    position: "translate(220 0)",
    icon: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M5 21a7 7 0 0 1 14 0z M18 5a3 3 0 0 1 0 6 M19 14q4 1 4 6 M6 5a3 3 0 0 0 0 6 M5 14q-4 1-4 6"
  },
  {
    name: "销售转化",
    desc: "推进商机成交",
    position: "translate(0 180)",
    icon: "M2 3h3l3 13h11l3-10H6 M11 20a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0 M20 20a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0"
  },
  {
    name: "经营决策",
    desc: "用数据洞察增长",
    position: "translate(-220 0)",
    icon: "M2 21h20 M5 17v-4 M11 17v-7 M17 17v-5 M3 10l7-6 5 4 6-6 M16 2h5v5"
  }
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

@media (min-width: 851px) {
  .product-orbit {
    position: relative;
    left: min(3vw, 48px);
  }
}

@keyframes starlight {
  from {
    opacity: .28;
  }

  to {
    opacity: .95;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .sparkles {
    animation: starlight 3.6s ease-in-out infinite alternate;
  }

  .sparkles.delayed {
    animation-delay: -3s;
    animation-duration: 4.5s;
  }

  .orbit {
    animation: rotate-ring 52s linear infinite;
  }
}

@keyframes rotate-ring {
  to {
    transform: rotate(360deg);
  }
}
</style>
