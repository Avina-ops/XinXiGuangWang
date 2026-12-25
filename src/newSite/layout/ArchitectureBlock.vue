<template>
  <section id="technology" class="section section-white">
    <div class="container">
      <div class="sec-head center reveal">
        <div v-if="tag" class="sec-tag cyan">{{ tag }}</div>
        <h2 class="sec-title">{{ title }}<span class="hl">{{ hl }}</span></h2>
        <div v-if="desc" class="heading-rule" aria-hidden="true"></div>
        <p v-if="desc" class="sec-desc">{{ desc }}</p>
      </div>
      <div class="layer-view reveal">
        <div class="layer-stack" role="group" aria-label="选择架构层">
          <button v-for="(layer, i) in layers" :key="layer.en" type="button" :aria-expanded="activeLayer === i"
            :aria-controls="'layer-detail-' + i" :style="{ '--inset': (5 - i) * 1.25 + '%' }"
            @pointerenter="if ($event.pointerType === 'mouse') activeLayer = i;"
            @pointerleave="if ($event.pointerType === 'mouse' && activeLayer === i) activeLayer = null;"
            @click="if ($event.detail === 0 || $event.pointerType !== 'mouse') activeLayer = activeLayer === i ? null : i;"
            @blur="if (activeLayer === i) activeLayer = null;" @keydown.esc="activeLayer = null">
            <span class="layer-name">
              <component :is="layerIcons[i][0]" aria-hidden="true" />
              <small lang="en">LAYER 0{{ i + 1 }}　{{ layer.en }}</small>
              <strong>{{ layer.title }}</strong>
            </span>
            <span class="layer-items">
              <span v-for="(item, j) in layer.items" :key="item">
                <component :is="layerIcons[i][j + 1]" aria-hidden="true" />
                {{ item }}
              </span>
            </span>
            <span :id="'layer-detail-' + i" class="layer-role" :aria-hidden="activeLayer !== i">
              <span>{{ layer.role }}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
  <section id="engineering" class="section section-white">
    <div class="container mechanisms">
      <div class="mechanism-intro reveal">
        <div v-if="mechTag" class="sec-tag cyan">{{ mechTag }}</div>
        <h2 class="sec-title">{{ mechTitle }}<span class="hl">{{ mechHl }}</span></h2>
        <div v-if="mechDesc" class="heading-rule" aria-hidden="true"></div>
        <p v-if="mechDesc" class="sec-desc">{{ mechDesc }}</p>
        <svg class="core-orbit" viewBox="0 0 420 248" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="core-glass" x2="1" y2="1">
              <stop stop-color="#79f2ff" />
              <stop offset=".55" stop-color="#348cff" />
              <stop offset="1" stop-color="#2445dc" />
            </linearGradient>
            <path id="core-plate" d="M210 61 278 96 210 131 142 96Z" />
          </defs>
          <g stroke="#548ee4">
            <ellipse cx="210" cy="124" rx="202" ry="111" stroke-dasharray="2 6" />
            <ellipse cx="210" cy="124" rx="177" ry="92" stroke-width="1.6" />
            <ellipse cx="210" cy="124" rx="148" ry="74" opacity=".5" />
          </g>
          <g v-for="(point, i) in orbitPoints" :key="i" :class="{ lit: expanded === i }">
            <path :d="'M210 124L' + point.join(' ')" stroke="currentColor" stroke-dasharray="4 4" />
            <g :transform="'translate(' + point.join(' ') + ')'">
              <circle r="22" fill="currentColor" opacity=".15" />
              <circle r="15" fill="white" stroke="currentColor" stroke-width="2" />
              <text y="5" text-anchor="middle" fill="currentColor">0{{ i + 1 }}</text>
            </g>
          </g>
          <g class="plates" stroke="#dcfaff" stroke-width="1.6" fill="url(#core-glass)">
            <use href="#core-plate" y="58" />
            <use href="#core-plate" y="39" />
            <use href="#core-plate" y="20" />
            <use href="#core-plate" />
            <path d="M210 78 245 96 210 114 175 96Z" fill="#efffff" />
            <path d="M210 86 229 96 210 106 191 96Z" stroke="none" />
          </g>
        </svg>
      </div>
      <ul class="mechanism-list reveal">
        <li v-for="(item, i) in mechanisms" :key="item.title"
          @pointerleave="$event.pointerType === 'mouse' && expanded === i && (expanded = null)">
          <button type="button" :aria-expanded="expanded === i" :aria-controls="'mechanism-' + i"
            @pointerenter="$event.pointerType === 'mouse' && (expanded = i)"
            @click="expanded = $event.detail && $event.pointerType === 'mouse' ? i : expanded === i ? null : i">
            <span class="name"><span class="mechanism-index" aria-hidden="true">0{{ i + 1 }}</span>{{ item.title
              }}<small lang="en">{{ item.en }}</small></span>
            <span class="summary">{{ item.summary }}</span>
            <span class="toggle" aria-hidden="true">{{ expanded === i ? '−' : '+' }}</span>
          </button>
          <div class="expand-panel" :inert="expanded !== i">
            <div class="expand-clip">
              <p :id="'mechanism-' + i">{{ item.desc }}</p>
            </div>
          </div>
        </li>
      </ul>
      <div v-if="more" class="reveal arch-more">
        <RouterLink class="btn btn-primary" to="/technology.html">深入了解技术架构
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>
  <GovernanceSection />
</template>

<script setup>
import { ref } from "vue";
import { layers, mechanisms } from "../data/architecture";

import GovernanceSection from "../views/Technology/GovernanceSection.vue";

import {
  Platform, Sunrise, Document, DataAnalysis, Briefcase, Connection, Share, Switch,
  Tools, User, SetUp, Cpu, Lock, Tickets, Wallet, Coin, Files, Collection, Notebook,
  Refresh, Link, Box, Grid, OfficeBuilding, MostlyCloudy, Cloudy, FullScreen,
} from "@element-plus/icons-vue";

// 每行首个图标对应层级，其余按组件顺序排列。
const layerIcons = [
  [Platform, Sunrise, Document, DataAnalysis, Briefcase],
  [Connection, Share, Switch, Tools, User],
  [SetUp, Cpu, Lock, Tickets, Wallet],
  [Coin, Files, Collection, Notebook, Refresh],
  [Link, Tools, Share, Grid, OfficeBuilding],
  [MostlyCloudy, Cloudy, Box, Cpu, FullScreen],
];

const activeLayer = ref(null);
const expanded = ref(null);
const orbitPoints = [[122, 44], [298, 44], [387, 124], [298, 204], [122, 204], [33, 124]];

defineProps({
  tag: {
    type: String, default: ""
  },
  title: {
    type: String, required: true
  },
  hl: {
    type: String, default: ""
  },
  desc: {
    type: String, default: ""
  },
  mechTag: {
    type: String, default: ""
  },
  mechTitle: {
    type: String, default: "六大核心"
  },
  mechHl: {
    type: String, default: "工程机制"
  },
  mechDesc: {
    type: String, default: ""
  },
  more: {
    type: {
      type: Boolean, default: false
    }
  }
});

</script>

<style scoped>
#technology {
  position: relative;
  isolation: isolate;
  background:
    radial-gradient(ellipse 48% 42% at left 63%, #dce9fc, transparent),
    radial-gradient(ellipse 52% 48% at right 44%, #dce8fa, transparent),
    linear-gradient(white, #f4f8ff 60%, white);
}

#technology::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(ellipse 70% 48% at 50% 5%, transparent 99.4%, #ffffffdb 99.8%, transparent 100%),
    radial-gradient(ellipse 68% 46% at 50% 104%, transparent 99.4%, #ffffffdb 99.8%, transparent 100%),
    linear-gradient(#527ab80c 1px, transparent 1px) center / 48px 48px,
    linear-gradient(90deg, #527ab80c 1px, transparent 1px) center / 48px 48px;
  mask-image: linear-gradient(transparent, black 22% 78%, transparent);
}

#engineering {
  background: radial-gradient(ellipse 46% 65% at 13% 73%, #cce7ff, #edf6ff 50%, transparent 85%), white;
}

#engineering::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(circle, #3886db66 1px, transparent 1.4px) 0 0 / 18px 18px;
  mask-image: radial-gradient(ellipse 36% 50% at left bottom, black, transparent),
    radial-gradient(ellipse 24% 26% at right top, black, transparent);
}

.core-orbit {
  display: block;
  width: 100%;
  height: auto;
  max-height: 30dvh;
  margin: clamp(16px, 3dvh, 36px) auto 0;
  color: #3065bf;
  font: 700 14px var(--font-en);
}

.plates {
  filter: drop-shadow(0 10px 10px #155acd55)
}

.core-orbit .lit {
  color: #004df5;
  filter: drop-shadow(0 0 6px #23afff)
}

.lit circle:nth-of-type(2) {
  fill: currentColor
}

.lit text {
  fill: white
}

@media (max-width: 1000px) {
  .core-orbit {
    max-width: 340px
  }
}

.layer-stack {
  display: grid;
  gap: clamp(5px, .9dvh, 11px);
}

.layer-stack button {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 24% minmax(0, 1fr);
  align-items: center;
  margin-inline: var(--inset);
  padding: 8px 2.4%;
  min-height: clamp(54px, 7.3dvh, 86px);
  border: 0;
  background: transparent;
  color: #f1f8ff;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.layer-stack button::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: 0 6px;
  transform: perspective(540px) rotateX(10deg);
  border: 1px solid #8ac8ff85;
  border-radius: 9px;
  background:
    radial-gradient(ellipse 24% 10% at 50% 100%, #d2f5ff, #408eff73 36%, transparent),
    linear-gradient(110deg, #abd8ff42, transparent 8% 91%, #9bcfff40),
    linear-gradient(180deg, #42658c, #29496f 52%, #335982);
  box-shadow: inset 0 1px 4px #c9eaff45, inset 0 -3px 8px #489fff24,
    0 2px 0 #6588ae, 0 5px 12px #244a792e;
}

.layer-stack button::after {
  content: "";
  position: absolute;
  top: 0;
  left: 24%;
  width: 52%;
  height: 1px;
  background: linear-gradient(90deg, transparent, #d3f7ff, transparent);
  box-shadow: 0 0 9px #54b0ff;
}

.layer-stack [aria-expanded="true"]::before {
  border-color: #96eaff;
  box-shadow: inset 0 0 22px #41b6ff80, 0 3px 0 #478fc5, 0 0 18px #268aff52;
}

.layer-name {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 3px .8vw;
  border-right: 1px solid #98cfff33;
}

.layer-name svg {
  grid-row: span 2;
  width: clamp(26px, 2.4vw, 38px);
  color: #c3ecff;
  filter: drop-shadow(0 0 6px #65b8ff95);
}

.layer-name small {
  font: 500 clamp(9px, .68vw, 11px)/1.3 var(--font-en);
  color: #ffdfab
}

.layer-name strong {
  font-size: clamp(15px, 1.17vw, 19px);
  line-height: 1.35
}

.layer-items {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 6px;
  padding-left: 1vw;
}

.layer-items span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .35em;
  flex: 1 0 auto;
  padding: .42em .65em;
  border: 1px solid #8aceff4a;
  border-radius: 2em;
  background: linear-gradient(#89c7ff29, #3d85bd26);
  box-shadow: inset 0 0 6px #6ecbff20, 0 2px 5px #102b492e;
  font-size: clamp(12px, .91vw, 14px);
  line-height: 1.35;
}

.layer-items svg {
  width: 1.2em;
  color: #addefb
}

.layer-role {
  position: absolute;
  inset: 0 5%;
  display: grid;
  place-items: center;
  text-align: center;
  pointer-events: none;
  opacity: 0;
  color: #eefaff;
  font: 500 clamp(15px, 1.2vw, 19px)/1.6 var(--font-en);
}

.layer-stack [aria-expanded="true"]> :is(.layer-name, .layer-items) {
  opacity: 0;
}

.layer-role[aria-hidden="false"] {
  opacity: 1
}

@media (prefers-reduced-motion: no-preference) {
  .layer-stack button>span {
    transition: opacity .42s ease
  }
}

@media (max-width: 1200px) {
  .layer-stack button {
    margin-inline: calc(var(--inset) * .45);
    padding-inline: 2%
  }

  .layer-items span {
    padding-inline: .45em
  }

  .layer-items svg {
    display: none
  }
}

@media (max-width: 960px) {
  .layer-stack button {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 14px 20px
  }

  .layer-stack button::before {
    transform: none;
    inset-inline: 0
  }

  .layer-name {
    border: 0;
    column-gap: 10px
  }

  .layer-items {
    padding: 0;
    justify-content: start
  }

  .layer-items span {
    flex: none;
    padding-inline: .7em
  }
}

@media (max-width: 560px) {
  .layer-stack button {
    margin-inline: 0;
    padding: 12px
  }
}

.arch-more {
  margin-top: 50px;
  text-align: center
}

.mechanisms {
  display: grid;
  grid-template-columns: 32% minmax(0, 1fr);
  gap: 32px 6%;
  align-items: center;
}

.mechanism-intro .sec-desc {
  margin-inline: 0
}

.arch-more {
  grid-column: 1 / -1
}

.mechanism-list {
  --line: 1px solid #dbe5f2;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: var(--line);
}

.mechanism-list li {
  border-bottom: var(--line)
}

.mechanism-list button {
  display: grid;
  grid-template-columns: 39% 1fr 28px;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: clamp(12px, 2dvh, 24px) 4px;
  background: transparent;
  border: 0;
  text-align: left;
  font: inherit;
  color: #17345f;
  cursor: pointer;
}

.mechanism-list button:hover {
  background: #f5f9ff
}

.mechanism-index {
  color: #4877ba;
  font: 600 14px var(--font-en);
  margin-right: 8px
}

[aria-expanded="true"] .name {
  color: #145de0
}

.name {
  font-size: clamp(18px, 1.55vw, 23px);
  font-weight: 700;
  line-height: 1.4
}

.name small {
  display: block;
  margin-top: 4px;
  color: #215ddb;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: .04em;
}

.summary,
.mechanism-list p {
  color: #506480;
  font-size: clamp(16px, 1.1vw, 17px);
  line-height: 1.65;
}

.mechanism-list p {
  margin: 0 44px 16px 4px
}

.toggle {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid #a9c5ef;
  color: #215ddb;
  font-size: 21px;
  line-height: 1;
}

[aria-expanded="true"] .toggle {
  background: #215ddb;
  color: #fff
}

@media (max-width: 1000px) {
  .mechanisms {
    grid-template-columns: minmax(0, 1fr)
  }
}

@media (max-width: 700px) {
  .mechanism-list button {
    grid-template-columns: 1fr 28px;
    gap: 6px 12px;
    padding-block: 18px;
  }

  .toggle {
    grid-area: 1 / 2 / 3 / 3
  }

  .mechanism-list p {
    margin-right: 4px
  }
}
</style>
