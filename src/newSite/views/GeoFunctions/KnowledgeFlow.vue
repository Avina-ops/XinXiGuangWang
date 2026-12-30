<template>
  <figure aria-label="企业资料汇入 AI 品牌知识库，核验后用于内容创作">
    <div class="nodes">
      <div v-for="[icon, name] in sources" :key="name">
        <component :is="icon" />{{ name }}
      </div>
    </div>
    <svg class="links" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 25C50 25 40 100 100 100M0 100H100M0 175C50 175 40 100 100 100" />
      <path d="M90 94L99 100L90 106" />
    </svg>
    <div class="core">
      <svg viewBox="0 0 160 142" aria-hidden="true">
        <defs>
          <linearGradient id="layer" x2="1" y2="1">
            <stop stop-color="#95c6ff" />
            <stop offset=".6" stop-color="#397eff" />
            <stop offset="1" stop-color="#1249de" />
          </linearGradient>
        </defs>
        <g v-for="y in [53, 31, 9]" :key="y" :transform="'translate(0 ' + y + ')'">
          <path d="M14 36V46Q14 50 20 53L74 81Q80 84 86 81L140 53Q146 50 146 46V36" fill="#2564ed" />
          <path d="M20 30L74 3Q80 0 86 3L140 30Q152 36 140 42L86 70Q80 73 74 70L20 42Q8 36 20 30Z" fill="url(#layer)"
            stroke="#dbeeff" stroke-width="2" />
        </g>
        <text x="80" y="55" text-anchor="middle" font-size="30" font-weight="bold" fill="white">AI</text>
      </svg>
      <b>AI 品牌知识库</b>
    </div>
    <svg class="links" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 100C60 100 50 25 100 25M0 100H100M0 100C60 100 50 175 100 175" />
      <path v-for="y in [25, 100, 175]" :key="y" :transform="'translate(0 ' + y + ')'" d="M90 -6L99 0L90 6" />
    </svg>
    <div class="nodes">
      <div v-for="[icon, name] in outputs" :key="name">
        <component :is="icon" />{{ name }}
      </div>
    </div>
  </figure>
</template>

<script setup>
import {
  Box,
  ChatDotRound,
  Collection,
  OfficeBuilding,
  Reading,
  VideoCamera
} from "@element-plus/icons-vue";

const sources = [
  [OfficeBuilding, "企业资料"],
  [Box, "产品手册"],
  [Collection, "客户案例"]
];
const outputs = [
  [Reading, "官网文章"],
  [ChatDotRound, "社媒图文"],
  [VideoCamera, "视频脚本"]
];
</script>

<style scoped>
figure {
  display: grid;
  grid-template-columns: 20% 18% 24% 18% 20%;
  align-items: center;
  max-width: 800px;
  margin: 32px auto 10px;
  color: #173569;
}

.nodes {
  display: grid;
  gap: 25px;
}

.nodes div {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 6px 20px #235ab510;
  font-size: 15px;
}

.nodes svg {
  width: 22px;
  color: #2765ef;
}

.links {
  width: 100%;
  height: 200px;
  fill: none;
  stroke: #80acff;
  stroke-width: 1.6;
}

.core {
  background: radial-gradient(#cfe3ff, transparent 70%);
  font-size: 17px;
}

.core svg {
  display: block;
  width: 78%;
  margin: 0 auto 8px;
  filter: drop-shadow(0 9px 9px #2063d426);
}

@media (max-width: 680px) {
  figure {
    grid-template-columns: 1fr;
    margin: 18px auto 0;
  }

  .nodes {
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }

  .nodes div {
    flex-direction: column;
    font-size: 13px;
    height: 66px;
    gap: 4px;
  }

  .links {
    display: none;
  }

  .core {
    font-size: 15px;
  }

  .core::before,
  .core::after {
    content: "↓";
    display: block;
    color: #397eff;
    font-size: 19px;
    line-height: 1.6;
  }

  .core svg {
    width: 100px;
    margin-bottom: 3px;
  }
}
</style>
