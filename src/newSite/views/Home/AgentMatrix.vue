<template>
  <div class="matrix" @keydown.esc="active = ''">
    <div class="director">
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <path d="M22 2 40 12v20L22 42 4 32V12Z" fill="#fff2" stroke="white" />
        <path d="m22 2 18 10-18 10L4 12Z" fill="#9ef1ff" />
        <path d="M22 22v20L4 32V12Z" fill="#fff" opacity=".85" />
      </svg>
      <div>
        <strong>AI 营销总管 Agent</strong>
        <span>理解业务目标 · 拆解营销任务 · 调度专业智能体 · 协同执行与反馈</span>
      </div>
    </div>
    <svg class="branches" viewBox="0 0 1000 66" preserveAspectRatio="none" aria-hidden="true">
      <g v-for="(group, i) in groups" :key="group.name"
        :class="{ lit: group.agents.some(([name]) => name === active) }">
        <path :d="'M500 0 C500 38 ' + (100 + i * 200) + ' 15 ' + (100 + i * 200) + ' 66'" />
        <circle :cx="100 + i * 200" cy="62" r="4" />
      </g>
    </svg>
    <div class="switcher" role="group" aria-label="智能体类别">
      <button v-for="(group, i) in groups" :key="group.name" :aria-pressed="mobileGroup === i" @click="selectGroup(i)">
        {{ group.name }}
      </button>
    </div>
    <div class="columns">
      <div v-for="(group, i) in groups" :key="group.name" class="column" :class="{ selected: mobileGroup === i }">
        <h3>{{ group.name }}</h3>
        <button v-for="([name, description], j) in group.agents" :key="name" :aria-expanded="active === name"
          :aria-controls="'agent-' + i + '-' + j" @pointerenter="previewAgent($event, name)"
          @pointerleave="previewAgent($event, '')" @focus="$event.target.matches(':focus-visible') && (active = name)"
          @blur="active === name && (active = '')" @click="active = active === name ? '' : name">
          <component :is="icons[i][j]" aria-hidden="true" />
          {{ name }} Agent
          <span v-show="active === name" :id="'agent-' + i + '-' + j" class="description">{{ description }}</span>
        </button>
      </div>
    </div>
    <div class="links">
      <RouterLink to="/technology.html">探索智能体应用</RouterLink>
      <RouterLink :to="{ path: '/contact.html', query: { topic: 'technology', interest: '企业智能体建设' }, hash: '#book' }">
        咨询解决方案
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import {
  Aim, ChatDotRound, CircleCheck, Collection, Connection, DataAnalysis, DocumentChecked,
  EditPen, FolderOpened, Guide, Headset, Link, Microphone, Monitor, Search, SetUp,
  TrendCharts, User, VideoCamera, VideoPlay
} from "@element-plus/icons-vue";

defineProps({ groups: { type: Array, required: true } });
const icons = [
  [Monitor, ChatDotRound, DataAnalysis, Link],
  [Aim, Guide, Collection, SetUp],
  [EditPen, VideoCamera, Microphone, FolderOpened],
  [DocumentChecked, Search, CircleCheck, Headset],
  [User, VideoPlay, Connection, TrendCharts]
];
const mobileGroup = ref(0);
const active = ref("");

// 桌面端悬停跟随指针，触屏端只用点击控制
function previewAgent(event, name) {
  if (event.pointerType === "mouse" && matchMedia("(min-width: 1051px)").matches) active.value = name;
}

function selectGroup(index) {
  mobileGroup.value = index;
  active.value = "";
}
</script>

<style scoped>
.matrix {
  --gap: 14px;
  position: relative;
}

.director {
  width: fit-content;
  max-width: 100%;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 18px 38px;
  color: white;
  border: 1px solid #73caff;
  border-radius: 12px;
  background: linear-gradient(115deg, #114acb, #087bff 65%, #19aaff);
  box-shadow: 0 5px 0 #0856d5, 0 16px 32px #006aff33;
}

.director svg {
  width: 44px;
  height: 44px;
  flex: none;
}

.director strong {
  font-size: 22px;
  line-height: 1.4;
}

.director span {
  display: block;
  font-size: 13px;
  margin-top: 5px;
}

.branches {
  display: block;
  width: calc(100% + var(--gap));
  height: 66px;
  margin: 4px 0 0 calc(var(--gap) / -2);
  overflow: visible;
}

.branches g {
  stroke: #97bff5;
  fill: #97bff5;
}

.branches path {
  fill: none;
  stroke-width: 1.5;
}

.branches .lit {
  stroke: #0073ff;
  fill: #0073ff;
  filter: drop-shadow(0 0 3px #63cfff);
}

.branches .lit path {
  stroke-width: 2.5;
}

.columns,
.switcher {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--gap);
}

.column {
  padding: 0 12px 14px;
  border-radius: 8px;
  background: white;
  box-shadow: 0 8px 28px #1f5faf12;
}

.column h3 {
  margin: 0 -12px 12px;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(110deg, #1858cb, #147df8);
  color: white;
  font-size: 18px;
  font-weight: 500;
  line-height: 52px;
}

.column:nth-child(odd) h3 {
  background: linear-gradient(110deg, #0079e6, #00a1e9);
}

button {
  border: 1px solid transparent;
  font: inherit;
  cursor: pointer;
  color: #18325b;
}

.column button {
  width: 100%;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #f3f8ff;
  margin-top: 9px;
  border-radius: 5px;
  min-height: 50px;
  font-size: 15px;
}

button svg {
  font-size: 17px;
  color: #1176f7;
}

button:focus-visible,
.links a:focus-visible {
  outline: 3px solid #f5ac27;
  outline-offset: 2px;
}

.column button[aria-expanded=true] {
  z-index: 2;
  background: #fff;
  color: #0065ed;
  border-color: #70b0ff;
  box-shadow: 0 6px 16px #136ff22b;
}

.description {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  width: 220px;
  padding: 12px 16px;
  background: #102f61;
  color: #fff;
  box-shadow: 0 8px 24px #0b32762b;
  border-radius: 6px;
  font-size: 14px;
  text-align: left;
  pointer-events: none;
}

.description::after {
  content: "";
  position: absolute;
  top: 100%;
  left: calc(50% - 6px);
  border: 6px solid transparent;
  border-top-color: #102f61;
}

.switcher {
  display: none;
}

.links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 36px;
}

.links a {
  padding: 10px 24px;
  border: 1px solid var(--blue);
  color: var(--blue);
  border-radius: 3px;
}

.links a:first-child,
.links a:hover {
  color: white;
  background: var(--blue);
}

.links a:first-child:hover {
  background: #005ccc;
}

@media (prefers-reduced-motion: no-preference) {
  .column button {
    transition: transform .2s, box-shadow .2s, border-color .2s;
  }

  .branches .lit path {
    stroke-dasharray: 8 5;
    animation: flow 1s linear infinite;
  }

  @keyframes flow {
    to {
      stroke-dashoffset: -26;
    }
  }
}

@media (min-width: 1051px) and (prefers-reduced-motion: no-preference) {
  .column button[aria-expanded=true] {
    transform: translateY(-3px);
  }
}

@media (max-width: 1050px) {

  .branches,
  .column:not(.selected),
  .column h3 {
    display: none;
  }

  .columns {
    grid-template-columns: minmax(0, 1fr);
  }

  .switcher {
    display: grid;
    gap: 4px;
    margin: 24px auto 10px;
  }

  .switcher button {
    font-size: 14px;
    border-radius: 4px;
    padding: 10px 0;
    background: #fff;
  }

  .switcher [aria-pressed=true] {
    background: var(--blue);
    color: white;
  }

  .column {
    padding: 6px 12px 14px;
  }

  .column button {
    flex-wrap: wrap;
    padding: 12px;
  }

  .description {
    position: static;
    transform: none;
    width: 100%;
    text-align: center;
    color: #435772;
    background: transparent;
    box-shadow: none;
    padding: 0;
  }

  .description::after {
    display: none;
  }
}

@media (max-width: 600px) {
  .director {
    padding: 14px 12px;
    gap: 8px;
  }

  .director strong {
    font-size: 18px;
  }

  .director svg {
    display: none;
  }

  .director span {
    font-size: 12px;
    text-wrap: balance;
  }

  .links {
    gap: 8px;
    margin-top: 24px;
  }

  .links a {
    padding: 10px;
    font-size: 14px;
  }
}
</style>
