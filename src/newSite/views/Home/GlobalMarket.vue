<template>
  <div class="ecosystem" role="group" aria-label="国内外主流 AI 平台">
    <div class="map" aria-hidden="true">
      <svg viewBox="0 0 1060 520" fill="none">
        <g v-for="([x, y, peak], i) in destinations" :key="x">
          <path :d="`M881 176 Q${(881 + x) / 2} ${peak} ${x} ${y}`" stroke="#76afff" stroke-width="2" />
          <path :d="`M881 176 Q${(881 + x) / 2} ${peak} ${x} ${y}`" pathLength="100" class="signal"
            :style="{ animationDelay: -i * .7 + 's' }" />
          <circle :cx="x" :cy="y" r="6" fill="#388aff" stroke="white" stroke-width="3" />
        </g>
        <circle cx="881" cy="176" r="22" fill="#0073ff" opacity=".17" />
        <circle cx="881" cy="176" r="10" fill="#0066f8" stroke="white" stroke-width="4" />
      </svg>
    </div>
    <div v-for="names in groups" :key="names[0]" class="platforms">
      <span v-for="(name, i) in names" :key="name" :style="{ animationDelay: -i + 's' }">
        <img :src="platformIcons[name]" alt="" width="28" height="28" loading="lazy" />
        {{ name }}
      </span>
    </div>
  </div>
  <div class="capabilities">
    <div v-for="([name, value], i) in capabilities" :key="name">
      <component :is="icons[i]" aria-hidden="true" />
      <strong>{{ name }}</strong>
      <small>{{ value }}</small>
    </div>
  </div>
</template>

<script setup>
import {
  Aim,
  Monitor,
  Promotion,
  Search,
  Share,
  User
} from "@element-plus/icons-vue";
import { platformIcons } from "../../data/aiPlatforms";

defineProps({ capabilities: { type: Array, required: true } });

const icons = [Promotion, Monitor, Search, Share, Aim, User];
const groups = [
  ["ChatGPT", "Gemini", "Copilot", "Perplexity", "Grok"],
  ["豆包", "DeepSeek", "通义千问", "腾讯元宝", "Kimi", "文心一言"]
];
const destinations = [
  [176, 155, -90],
  [397, 338, 50],
  [536, 122, -18],
  [637, 272, 120],
  [756, 209, 97],
  [968, 371, 205]
];
</script>

<style scoped>
.ecosystem {
  display: grid;
  grid-template-columns: 160px 1fr 160px;
  align-items: center;
  margin-bottom: 26px;
}

.map {
  grid-area: 1/2;
  background: url(/website/geo-world.svg) center/contain no-repeat;
}

.map svg {
  display: block;
  width: 100%;
  height: auto;
}

.signal {
  stroke: #1876ff;
  stroke-width: 4;
  stroke-linecap: round;
  stroke-dasharray: 3 97;
}

.platforms {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.platforms span {
  display: flex;
  align-items: center;
  gap: 9px;
  background: #ffffffeb;
  box-shadow: 0 5px 20px #165ecc12;
  border: 1px solid white;
  border-radius: 12px;
  padding: 8px 14px;
  font-size: 15px;
  font-weight: 500;
}

.platforms img {
  object-fit: contain;
  border-radius: 7px;
}

.capabilities {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  background: #ffffffcf;
  box-shadow: 0 8px 34px #245aa410;
  border-radius: 10px;
  padding: 24px 0;
  row-gap: 24px;
}

.capabilities>div {
  display: grid;
  justify-items: center;
  gap: 7px;
}

.capabilities>div+div {
  border-left: 1px solid #dfebfc;
}

.capabilities svg {
  width: 30px;
  height: 30px;
  color: #0877f8;
}

.capabilities strong {
  font-size: 16px;
}

.capabilities small {
  font-size: 13px;
  color: #526580;
}

@keyframes travel {
  to {
    stroke-dashoffset: -100;
  }
}

@keyframes float-logo {
  50% {
    transform: translateY(-4px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .signal {
    animation: travel 5s linear infinite;
  }

  .platforms span {
    animation: float-logo 5s ease-in-out infinite;
  }
}

@media (max-width: 1060px) {
  .capabilities {
    grid-template-columns: repeat(3, 1fr);
  }

  .capabilities>div:nth-child(4) {
    border: 0;
  }
}

@media (max-width: 900px) {
  .ecosystem {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }

  .map {
    width: 100%;
  }

  .platforms {
    display: contents;
  }

  .platforms span {
    padding: 6px 9px;
    font-size: 13px;
    gap: 5px;
  }

  .platforms img {
    width: 21px;
    height: 21px;
  }
}

@media (max-width: 580px) {
  .capabilities {
    grid-template-columns: repeat(2, 1fr);
  }

  .capabilities>div:nth-child(odd) {
    border: 0;
  }

  .capabilities>div:nth-child(even) {
    border-left: 1px solid #dfebfc;
  }

  .capabilities small {
    font-size: 12px;
  }
}
</style>
