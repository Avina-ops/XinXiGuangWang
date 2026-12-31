<template>
  <section id="engines" aria-labelledby="engines-title">
    <h2 id="engines-title">七大 AI 核心引擎，构建智能营销技术底座</h2>
    <p>融合大语言模型、企业知识库、多智能体协同与营销数据分析能力，为企业提供覆盖营销洞察、智能决策、内容生产与增长验证的技术支撑。</p>
    <div class="network">
      <svg class="paths" fill="none" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="500" cy="240" rx="340" ry="176" stroke="#c5dcfa" />
        <g v-for="({ path }, i) in engines" :key="i" :class="{ lit: active === i }">
          <path :d="path" />
          <path class="pulse" pathLength="100" :d="path" />
        </g>
      </svg>
      <div class="core">
        <strong>Agentic OS</strong>
        <span>企业智能体平台</span>
      </div>
      <button v-for="({ name, text, icon, x, y }, i) in engines" :key="name" type="button" :aria-pressed="active === i"
        :style="{ left: x / 10 + '%', top: y / 460 * 100 + '%' }"
        @pointerenter="$event.pointerType === 'mouse' && (active = i)" @focus="active = i" @click="active = i">
        <component :is="icon" aria-hidden="true" />
        <span><strong>{{ name }}</strong><small>{{ text }}</small></span>
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import {
  Aim,
  ChatDotRound,
  Collection,
  DataAnalysis,
  Film,
  Link,
  View
} from "@element-plus/icons-vue";

const active = ref(0);
const engines = [
  {
    name: "AI 品牌认知引擎",
    text: "洞察 AI 如何理解、评价和推荐企业品牌",
    icon: View,
    x: 500,
    y: 52,
    path: "M500 240V52"
  },
  {
    name: "AI 引用信源引擎",
    text: "识别影响品牌认知的关键信息来源",
    icon: Link,
    x: 195,
    y: 90,
    path: "M500 240C393 187 285 120 195 90"
  },
  {
    name: "用户需求洞察引擎",
    text: "从搜索、社媒与客户反馈中发现真实需求",
    icon: ChatDotRound,
    x: 805,
    y: 90,
    path: "M500 240C607 187 715 120 805 90"
  },
  {
    name: "企业品牌事实引擎",
    text: "沉淀企业知识，保障内容准确与品牌口径统一",
    icon: Collection,
    x: 152,
    y: 245,
    path: "M500 240C370 242 272 245 152 245"
  },
  {
    name: "智能营销决策引擎",
    text: "将市场机会转化为可执行的营销策略",
    icon: Aim,
    x: 848,
    y: 245,
    path: "M500 240C630 242 728 245 848 245"
  },
  {
    name: "多模态内容编排引擎",
    text: "围绕营销目标协同生成图文、视频与直播内容",
    icon: Film,
    x: 220,
    y: 395,
    path: "M500 240C400 295 315 365 220 395"
  },
  {
    name: "营销效果分析与归因引擎",
    text: "追踪营销表现与商机来源，持续优化增长策略",
    icon: DataAnalysis,
    x: 780,
    y: 395,
    path: "M500 240C600 295 685 365 780 395"
  }
];
</script>

<style scoped>
#engines {
  padding: 66px 4% 48px;
  color: #102b53;
  background: radial-gradient(ellipse at 50% 65%, #d8eaff, transparent 48%), linear-gradient(155deg, #f7faff, #edf3fc 65%, #e6effc);
}

h2 {
  margin: 0;
  text-wrap: balance;
}

#engines p {
  color: #526681;
  margin: 12px auto 28px;
  max-width: 940px;
  line-height: 1.8;
  text-wrap: balance;
}

.network {
  position: relative;
  max-width: var(--site-content-max);
  height: 460px;
  margin: auto;
}

.paths {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  stroke: #bad7fa;
}

.paths g {
  stroke-width: 1.6;
}

.lit {
  stroke: #67b3ff;
}

.pulse {
  stroke: #46a5ff;
  stroke-dasharray: 14 86;
  stroke-linecap: round;
}

.lit .pulse {
  stroke: #007aff;
  stroke-width: 2.5;
}

.core,
button {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
}

.core {
  left: 50%;
  top: 52.17%;
  flex-direction: column;
  justify-content: center;
  width: 158px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: linear-gradient(155deg, #f0f8ff, #bfdcff 57%, #87baff);
  box-shadow: inset 0 0 26px white, 0 16px 44px #3284ed42, 0 0 0 16px #d4e8ff8c;
  border: 1px solid #ffffffde;
  gap: 6px;
  font-size: 16px;
  font-weight: 500;
}

.core strong {
  font: 600 24px Arial, sans-serif;
}

.core::before {
  content: "";
  position: absolute;
  pointer-events: none;
  inset: -21px;
  border: 1px dashed #86bcfc;
  border-radius: 50%;
}

button {
  width: 28%;
  min-height: 94px;
  gap: 13px;
  padding: 13px 17px;
  box-sizing: border-box;
  text-align: left;
  background: linear-gradient(120deg, #e2efffee, #ffffffdb 80%);
  border: 1px solid #ffffffed;
  border-radius: 16px;
  box-shadow: 0 12px 30px #204a8312;
  backdrop-filter: blur(10px);
  font: inherit;
  cursor: pointer;
  color: #122d55;
}

button svg {
  color: #168eff;
  width: 27px;
  height: 27px;
  flex: none;
}

button strong {
  display: block;
  font-size: 16px;
}

button small {
  text-wrap: balance;
  display: block;
  margin-top: 4px;
  color: #465975;
  font-size: 13px;
  line-height: 1.55;
}

button[aria-pressed="true"] {
  border-color: #93caff;
  box-shadow: 0 9px 26px #3386ee26;
}

button:focus-visible {
  outline: 2px solid #0073ed;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: no-preference) {
  button {
    transition: border-color .25s, box-shadow .25s;
  }

  .pulse {
    animation: connect 4s ease-in-out infinite;
  }

  .core::before {
    animation: orbit 60s linear infinite;
  }
}

@keyframes connect {
  to {
    stroke-dashoffset: -100;
  }
}

@keyframes orbit {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 960px) {
  #engines {
    padding-block: 46px;
  }

  .network {
    height: auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .paths {
    display: none;
  }

  .core,
  button {
    position: static;
    transform: none;
  }

  .core {
    position: relative;
    inset: auto;
    grid-column: 1/-1;
    margin: 26px auto;
    width: 140px;
  }

  button {
    width: 100%;
  }

  button:last-child {
    grid-column: 1/-1;
    justify-content: center;
  }
}

@media (max-width: 620px) {
  .network {
    grid-template-columns: 1fr;
  }

  button,
  button:last-child {
    min-height: 80px;
    justify-content: start;
  }
}
</style>
