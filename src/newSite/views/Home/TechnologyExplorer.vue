<template>
  <section id="technology" ref="section" class="technology" aria-labelledby="os-title">
    <div class="tech-wrap">
      <div class="os-intro reveal">
        <div class="sec-tag">AGENTIC OS</div>
        <h2 id="os-title">让 AI 智能体协同工作， 让复杂业务有序推进</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>连接企业知识、业务系统与 AI 模型，让智能体分工处理获客、内容制作、销售跟进和效果分析。关键决策由团队审核。</p>
        <RouterLink to="/technology.html" class="os-link">
          深入了解技术架构
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </RouterLink>
      </div>

      <div class="simulation reveal" :class="{ running: playing }">
        <div class="network" role="group" aria-label="选择智能体查看分工">
          <svg class="connections" viewBox="0 0 720 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <ellipse cx="360" cy="200" rx="290" ry="171" stroke="#799ed840" stroke-dasharray="2 7" />
            <ellipse cx="360" cy="200" rx="335" ry="144" stroke="#799ed82e" />
            <g v-for="(agent, i) in agents" :key="agent.name">
              <path :d="agent.path" stroke="#70b9ff4d" />
              <path v-if="i === active" class="signal" :d="agent.path" stroke="#7ee7ff" stroke-width="2"
                stroke-linecap="round" pathLength="100" stroke-dasharray="22 78" />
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
              <circle cx="130" cy="130" r="122" stroke="#7fcbff55" stroke-dasharray="1 6" />
              <g class="threads" stroke="url(#os-thread)" stroke-width=".9">
                <ellipse v-for="n in 32" :key="n" cx="130" cy="130" rx="116" ry="81"
                  :transform="'rotate(' + (n * 5.625) + ' 130 130)'" />
              </g>
              <circle cx="130" cy="130" r="80" fill="url(#os-sphere)" stroke="#87edff" />
              <circle cx="130" cy="130" r="73" stroke="#82cfff55" />
            </svg>
            <span>Agentic OS</span>
          </div>
          <button v-for="(agent, i) in agents" :key="agent.name" type="button" class="agent"
            :style="{ left: agent.x, top: agent.y }" :aria-pressed="i === active" aria-controls="agent-example"
            @pointerenter="$event.pointerType === 'mouse' && (select(i))" @click="select(i)">
            <span class="symbol">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round" aria-hidden="true">
                <path :d="agent.icon" />
              </svg>
            </span>
            {{ agent.name }}智能体
          </button>
        </div>
        <div class="example">
          <div class="example-head">
            <span>协同示例</span>海外询盘跟进
            <button type="button" class="playback" :aria-label="paused ? '继续演示' : '暂停演示'" @click="paused = !paused">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path :d="paused ? 'M7 4v16l13-8Z' : 'M6 5h4v14H6zM14 5h4v14h-4z'" />
              </svg>
            </button>
          </div>
          <div id="agent-example" :aria-live="paused ? 'polite' : 'off'" aria-atomic="true">
            <p v-for="(agent, i) in agents" :key="agent.name" :aria-hidden="i !== active">
              <span>{{ agent.task }}</span>{{ agent.example }}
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
    name: "获客", task: "识别商机",
    example: "海外买家从英文官网询问工业泵选型。获客智能体提取流量、扬程和交付地区，登记询盘来源。",
    x: "15%", y: "22%", path: "M108 88 H171 C240 88 244 200 360 200",
    icon: "M18 10a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-4 4V2m0 3h4m-3 11 6 6",
  },
  {
    name: "内容", task: "准备回复",
    example: "内容智能体根据询盘参数查找产品规格书，起草英文选型建议，并附上对应的资料出处。",
    x: "85%", y: "22%", path: "M360 200 C476 200 480 88 549 88 H612",
    icon: "M13 3H5v18h14v-8M8 8h4m-4 4h2m3-1 7-7 2 2-7 7-3 1zM8 17h8",
  },
  {
    name: "销售", task: "安排跟进",
    example: "销售智能体把英文草稿交给客户经理核对。负责人确认报价和交期后发送回复，并安排下次回访。",
    x: "85%", y: "78%", path: "M360 200 C476 200 480 312 549 312 H612",
    icon: "M3 4h18v13H10l-6 4v-4H3zM8 10l3 3 5-6",
  },
  {
    name: "分析", task: "复盘渠道",
    example: "分析智能体把这条询盘的来源、报价和跟进记录关联起来，帮助团队比较不同渠道的有效询盘与成交情况。",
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
  color: white;
  background: radial-gradient(ellipse at 72% 44%, #103774 0%, #091f47 26%, transparent 58%), #04132b;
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
  background: radial-gradient(circle, #1877ff70, transparent 70%);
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
  border: 1px solid #79baf98c;
  border-radius: 50%;
  color: #a7d9ff;
  background: #092349;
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
  color: #031d43;
  background: #8de7ff;
  box-shadow: 0 0 0 6px #77daff1a, 0 0 36px #409bff55;
}

.example {
  width: min(92%, 680px);
  margin: 16px auto 0;
  border-top: 1px solid #a1ceff47;
  padding-top: 14px;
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
  border: 1px solid #8ab5e380;
  border-radius: 50%;
}

.playback svg {
  width: 16px;
  height: 16px
}

.playback:hover {
  background: #195199
}

#agent-example {
  display: grid
}

#agent-example p {
  grid-area: 1/1;
  color: #c4d4ec;
  margin: 10px 0 0;
  font-size: clamp(16px, 2cqi, 18px);
  line-height: 1.8;
}

#agent-example span {
  margin-right: 1em;
  color: #83e2ff
}

#agent-example [aria-hidden=true] {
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

  #agent-example [aria-hidden=false] {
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
    padding-top: 10px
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
