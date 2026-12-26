<template>
  <section id="technology" ref="section" class="technology" aria-labelledby="os-title">
    <div class="tech-wrap">
      <div class="os-intro reveal">
        <div class="sec-tag">AGENTIC OS</div>
        <h2 id="os-title">以自主创新的技术体系，支撑企业智能增长</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>新熙将企业知识与现有业务系统连接起来，让多个 AI 智能体分工协作。企业可以明确 AI 能使用哪些资料、执行哪些任务，以及哪些关键操作需要人工确认。</p>
        <RouterLink to="/technology.html" class="os-link">
          了解技术架构
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </RouterLink>
        <RouterLink class="os-link" to="/contact.html?topic=technology#book">预约技术交流 →</RouterLink>
      </div>

      <div class="simulation reveal" :class="{ running: playing }">
        <div class="network" role="group" aria-label="选择技术能力查看业务保障">
          <svg class="connections" viewBox="0 0 720 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <ellipse cx="360" cy="200" rx="290" ry="171" stroke="#7fb6ff2e" stroke-dasharray="3 9" />
            <ellipse cx="360" cy="200" rx="335" ry="144" stroke="#7fb6ff1c" />
            <g v-for="(agent, i) in agents" :key="agent.name">
              <path :d="agent.path" stroke="#86c6ff3d" stroke-width="1.2" stroke-linecap="round" />
              <path v-if="i === active" class="signal" :d="agent.path" stroke="#8ceaff" stroke-width="2"
                stroke-linecap="round" pathLength="100" stroke-dasharray="26 74" />
            </g>
          </svg>
          <div class="core" aria-hidden="true">
            <svg viewBox="0 0 260 260" fill="none">
              <defs>
                <radialGradient id="os-sphere" cx=".43" cy=".38" r=".65">
                  <stop stop-color="#153e86" />
                  <stop offset=".65" stop-color="#0a2967" />
                  <stop offset=".92" stop-color="#1967c8" />
                  <stop offset="1" stop-color="#73dfff" />
                </radialGradient>
                <linearGradient id="os-thread" x2="1" y2="1">
                  <stop stop-color="#85fbff" />
                  <stop offset=".5" stop-color="#337bff" stop-opacity=".14" />
                  <stop offset="1" stop-color="#b2dfff" />
                </linearGradient>
              </defs>
              <circle cx="130" cy="130" r="122" stroke="#7fcbff3d" stroke-dasharray="1 8" />
              <g class="threads" stroke="url(#os-thread)" stroke-width=".8">
                <ellipse v-for="n in 24" :key="n" cx="130" cy="130" rx="116" ry="81"
                  :transform="'rotate(' + (n * 7.5) + ' 130 130)'" />
              </g>
              <circle cx="130" cy="130" r="80" fill="url(#os-sphere)" stroke="#87edff" />
              <circle cx="130" cy="130" r="73" stroke="#82cfff40" />
            </svg>
            <span>Agentic OS</span>
          </div>
          <button v-for="(agent, i) in agents" :key="agent.name" type="button" class="agent"
            :style="{ left: agent.x, top: agent.y }" :aria-pressed="i === active" aria-controls="agent-role"
            @pointerenter="$event.pointerType === 'mouse' && (select(i))" @click="select(i)">
            <span class="symbol">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round" aria-hidden="true">
                <path :d="agent.icon" />
              </svg>
            </span>
            {{ agent.name }}
          </button>
        </div>
        <div class="example">
          <div class="example-head">
            <button type="button" class="playback" :aria-label="paused ? '继续演示' : '暂停演示'" @click="paused = !paused">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path :d="paused ? 'M7 4v16l13-8Z' : 'M6 5h4v14H6zM14 5h4v14h-4z'" />
              </svg>
            </button>
          </div>
          <div id="agent-role" :aria-live="paused ? 'polite' : 'off'" aria-atomic="true">
            <p v-for="(agent, i) in agents" :key="agent.name" :aria-hidden="i !== active">
              <span>{{ agent.task }}</span>{{ agent.responsibility }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";

const agents = [
  {
    name: "企业知识", task: "企业知识与品牌事实",
    responsibility: "以经确认的产品资料、业务规则与专业经验为依据，保持内容准确一致。",
    x: "15%", y: "22%", path: "M108 88 H171 C240 88 244 200 360 200",
    icon: "M18 10a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-4 4V2m0 3h4m-3 11 6 6",
  },
  {
    name: "智能体协同", task: "多智能体协同",
    responsibility: "分工完成需求分析、内容创作与质量检查，让不同环节的工作成果相互衔接。",
    x: "85%", y: "22%", path: "M360 200 C476 200 480 88 549 88 H612",
    icon: "M13 3H5v18h14v-8M8 8h4m-4 4h2m3-1 7-7 2 2-7 7-3 1zM8 17h8",
  },
  {
    name: "系统集成", task: "业务系统集成",
    responsibility: "连接企业已有的业务系统与数据，减少跨部门重复录入和信息遗漏。",
    x: "85%", y: "78%", path: "M360 200 C476 200 480 312 549 312 H612",
    icon: "M3 4h18v13H10l-6 4v-4H3zM8 10l3 3 5-6",
  },
  {
    name: "安全治理", task: "安全与可信治理",
    responsibility: "通过权限管理、关键环节审批和操作记录，明确执行边界，保留核查依据。",
    x: "15%", y: "78%", path: "M108 312 H171 C240 312 244 200 360 200",
    icon: "M3 3v18h18M7 16v-3m5 3V9m5 7v-5M6 9l6-5 4 2 5-4",
  },
];
const section = ref(null);
const active = ref(0);
const visible = ref(false);
const paused = ref(false);
const playing = computed(() => visible.value && !paused.value);

function select(i) {
  paused.value = true;
  active.value = i;
}

watch(playing, (run, _, onCleanup) => {
  if (!run) return;
  const timer = setInterval(() => {
    active.value = (active.value + 1) % agents.length;
  }, 6000);
  onCleanup(() => clearInterval(timer));
});

let observer;
let motion;
function syncMotion() {
  if (motion.matches) paused.value = true;
}
onMounted(() => {
  motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  syncMotion();
  motion.addEventListener("change", syncMotion);
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry.intersectionRatio >= .25;
  }, { threshold: .25 });
  observer.observe(section.value);
});
onUnmounted(() => {
  observer?.disconnect();
  motion?.removeEventListener("change", syncMotion);
});
</script>

<style scoped>
.technology {
  position: relative;
  isolation: isolate;
  color: white;
  background:
    radial-gradient(ellipse at 72% 44%, #103774 0%, #091f47 26%, transparent 58%),
    radial-gradient(ellipse at 16% 82%, #0c2a5c 0%, transparent 52%),
    #04132b;
}

/* 网格底纹 + 金色角标，沿用「深入行业场景」板块的装饰语言 */
.technology::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(to right, #8dbeff0f 1px, transparent 1px),
    linear-gradient(to bottom, #8dbeff0f 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 72% 82% at 50% 48%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 72% 82% at 50% 48%, #000 30%, transparent 100%);
}

.technology::after {
  content: "";
  position: absolute;
  inset: clamp(12px, 1.8vw, 26px);
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold));
  background-repeat: no-repeat;
  background-size: 18px 2px, 2px 18px, 18px 2px, 2px 18px, 18px 2px, 2px 18px, 18px 2px, 2px 18px;
  background-position:
    left top, left top,
    right top, right top,
    left bottom, left bottom,
    right bottom, right bottom;
  opacity: .35;
}

.tech-wrap {
  display: grid;
  grid-template-columns: var(--intro-columns);
  gap: var(--column-gap);
  align-items: center;
}

.os-intro p {
  color: #bfcee4;
  line-height: 1.9;
  font-size: var(--intro-size);
  max-width: 26em;
  margin: 0
}

.os-link {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  margin-top: clamp(28px, 5vh, 54px);
  border-bottom: 1px solid #80dcff;
  padding-bottom: 8px;
  color: #8ae5ff;
  font-size: 17px;
}

.os-link:hover {
  color: white
}

.simulation {
  container-type: inline-size;
  min-width: 0
}

.network {
  position: relative;
  height: clamp(316px, 55cqi, 52dvh)
}

.connections,
.core svg {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0
}

.core,
.agent {
  position: absolute;
  transform: translate(-50%, -50%)
}

.core {
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: min(38cqi, 43dvh);
  aspect-ratio: 1;
  background: radial-gradient(circle, #1877ff59, transparent 72%);
}

.core span {
  position: relative;
  font: 600 min(3.3cqi, 3.7dvh)/1.2 var(--font-en);
  letter-spacing: -.025em;
}

button {
  background: none;
  border: 0;
  font: inherit;
  color: inherit;
  cursor: pointer
}

button:focus-visible,
.os-link:focus-visible {
  outline: 2px solid #9ceeff;
  outline-offset: 5px
}

.agent {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 8px;
  font-size: clamp(16px, 2.25cqi, 21px);
  white-space: nowrap;
  color: #d1def5;
}

.symbol {
  display: grid;
  place-items: center;
  width: clamp(54px, 8.5cqi, 80px);
  aspect-ratio: 1;
  border: 1px solid #7fc7ff59;
  border-radius: 50%;
  color: #a9cdf0;
  background: radial-gradient(circle at 50% 30%, #14376e, #081d3d 74%);
  box-shadow: inset 0 0 18px #2f7bff2e;
}

.symbol svg {
  width: 46%;
  height: 46%
}

.agent[aria-pressed=true],
.agent:hover {
  color: white
}

.agent[aria-pressed=true] .symbol,
.agent:hover .symbol {
  color: #04203f;
  background: radial-gradient(circle at 50% 28%, #b9f4ff, #6cd3ff 72%);
  box-shadow: 0 0 0 6px #77daff12, 0 0 30px #409bff4d;
}

.example {
  width: min(92%, 680px);
  margin: 18px auto 0;
  padding: 10px 16px 14px;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff0f, #ffffff04);
  border: 1px solid #8ec4ff24;
  box-shadow: inset 0 1px #ffffff12;
}

.example-head {
  display: flex;
  gap: 16px;
  align-items: center;
  font-size: 17px
}

.example-head span {
  color: #91b9e6;
  font-size: 14px
}

.playback {
  margin-left: auto;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid #8ab5e35c;
  border-radius: 50%;
}

.playback svg {
  width: 16px;
  height: 16px
}

.playback:hover {
  background: #ffffff14;
  border-color: #a7d8ff99
}

.signal {
  filter: drop-shadow(0 0 5px #7ee7ff8c)
}

#agent-role {
  display: grid
}

#agent-role p {
  grid-area: 1/1;
  color: #c4d4ec;
  margin: 10px 0 0;
  font-size: clamp(16px, 2cqi, 18px);
  line-height: 1.8;
}

#agent-role span {
  margin-right: 1em;
  color: #83e2ff
}

#agent-role [aria-hidden=true] {
  visibility: hidden
}

@media(prefers-reduced-motion:no-preference) {
  .threads {
    transform-origin: center;
    animation: spin 36s linear infinite paused
  }

  .signal {
    animation: flow 2s linear infinite paused
  }

  .running :is(.threads, .signal) {
    animation-play-state: running
  }

  .symbol {
    transition: background .3s, color .3s, box-shadow .3s
  }

  #agent-role [aria-hidden=false] {
    animation: appear .32s ease-out
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg)
  }
}

@keyframes flow {
  to {
    stroke-dashoffset: -100
  }
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(6px)
  }
}

@media(max-width: 960px) {
  .tech-wrap {
    grid-template-columns: 1fr;
    gap: 24px
  }

  .os-intro p {
    max-width: 36em
  }

  .network {
    height: clamp(290px, 56cqi, 380px)
  }

  .example {
    width: 100%
  }
}

@media(max-width: 560px) {
  .tech-wrap {
    gap: 12px
  }

  .os-intro h2 {
    margin: 12px 0
  }

  .os-intro p {
    line-height: 1.65
  }

  .network {
    height: clamp(238px, 65cqi, 290px)
  }

  .example {
    margin-top: 8px;
    padding: 8px 12px 12px
  }

  .os-link {
    margin-top: 20px
  }

  .core {
    width: 45cqi
  }

  .core span {
    font-size: 3.8cqi
  }

  .agent {
    font-size: 14px;
    padding: 4px;
    gap: 6px
  }

  .symbol {
    width: 44px
  }
}
</style>
