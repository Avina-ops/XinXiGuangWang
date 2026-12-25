<template>
  <section id="challenges" class="section challenges" aria-labelledby="challenge-title">
    <span id="pain-growth" class="anchor"></span><span id="pain-management" class="anchor"></span>
    <div class="container">
      <div class="layout">
        <div class="intro reveal">
          <div class="sec-tag">GROWTH CHALLENGES</div>
          <h2 id="challenge-title">从发现客户到赢得订单，难点在哪里？</h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="intro-desc">客户从哪里来？哪些内容带来了询盘？销售跟进到了哪一步？从获客、内容、转化与经营四个环节，找到值得优先改善的问题。</p>
        </div>

        <div class="panel">
          <div class="groups reveal" role="group" aria-label="难题分组">
            <button v-for="(section, i) in sections" :key="section.label" :aria-pressed="active === i"
              @pointerenter="$event.pointerType === 'mouse' && (active = i)" @click="active = i">
              {{ section.label }} <sup>{{ section.items.length }}</sup>
            </button>
          </div>

          <ul class="challenge-list reveal" :style="{ '--accent': current.accent }">
            <li v-for="(item, i) in current.items" :key="item.title" :class="{ open: expanded === i }">
              <button type="button" class="row-head" :aria-expanded="expanded === i" :aria-controls="'answer-' + i"
                @pointerenter="$event.pointerType === 'mouse' && (expanded = i)"
                @click="expanded = expanded === i ? null : i">
                <span class="row-title">{{ item.title }}</span>
                <span class="row-toggle" aria-hidden="true">{{ expanded === i ? '−' : '+' }}</span>
              </button>
              <div v-show="expanded === i" :id="'answer-' + i" class="answer">
                <p>{{ item.solution }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="foot reveal">
        <RouterLink class="btn btn-lg cta-primary" :to="current.to">
          <component :is="MagicStick" />{{ current.action }}
        </RouterLink>
        <RouterLink class="btn btn-lg cta-secondary" to="/contact.html#book">
          <component :is="Calendar" />预约产品演示
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { Calendar, MagicStick } from "@element-plus/icons-vue";
import { sections } from "./challenges";

const active = ref(0);
const current = computed(() => sections[active.value]);
const expanded = ref(null);
watch(active, () => { expanded.value = null; });
const route = useRoute();
const hashes = { "#challenges": 0, "#pain-growth": 0, "#pain-management": 3 };
watch(() => route.hash, hash => {
  const i = hashes[hash];
  if (i >= 0) active.value = i;
}, { immediate: true });
</script>

<style scoped>
.section.challenges {
  position: relative;
  color: white;
  padding-block: max(calc(var(--header-height) + 18px), 9dvh) clamp(44px, 6dvh, 80px);
  background: radial-gradient(ellipse at 82% 30%, #10285c 0%, transparent 58%),
    linear-gradient(180deg, #030a21 0%, #061331 55%, #020b23 100%);
}

.anchor {
  position: absolute;
  top: 0
}

.challenges .container {
  width: min(1440px, 92%)
}

.layout {
  display: grid;
  grid-template-columns: var(--intro-columns);
  gap: var(--column-gap);
  align-items: center
}

@media (min-width: 1001px) {
  .layout {
    grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  }
}

.intro {
  align-self: center
}


.intro-desc {
  max-width: 26em;
  margin: 0;
  color: #aabcd4;
  font-size: 15px;
  line-height: 1.9
}

button {
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
  padding: 0
}

.groups {
  --group-gap: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: var(--group-gap);
  margin-bottom: clamp(18px, 2.4vh, 30px)
}

/* 竖直光梭放在四个分组按钮之间，造型沿用首页行业方案原分隔线 */
.groups button+button::before {
  content: "";
  position: absolute;
  top: 50%;
  left: calc(var(--group-gap) / -2 - 1px);
  width: clamp(2px, .18vw, 3px);
  height: 32px;
  transform: translateY(-50%);
  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
  background: linear-gradient(180deg, #2b8cff00, #176aff 36%, #cfe9ff 50%, #176aff 64%, #2b8cff00);
  filter: drop-shadow(0 0 3px #207aff99) drop-shadow(0 0 10px #176aff66);
  pointer-events: none;
}

.groups button {
  position: relative;
  padding: 9px clamp(8px, 1vw, 16px);
  background: #ffffff0e;
  border: 1px solid #ffffff38;
  border-radius: 9px;
  color: #c9d8ec;
  font-size: 13px;
  white-space: nowrap;
  transition: background .2s, border-color .2s, color .2s
}

.groups button[aria-pressed=true] {
  background: linear-gradient(120deg, #2462f0, #20a9d8);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 6px 18px #0b3a8a55
}

sup {
  margin-left: 3px;
  color: inherit;
  font: 11px Arial;
  opacity: .8
}

button:hover {
  color: #91e2ff
}

.groups button[aria-pressed=true]:hover {
  color: #fff
}

.panel {
  min-width: 0
}

.challenge-list {
  --title-width: clamp(190px, 17vw, 240px);
  --gap: clamp(12px, 1.2vw, 20px);
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid #ffffff30;
}

.challenge-list li {
  border-bottom: 1px solid #ffffff30
}

.row-head {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px;
  align-items: center;
  gap: var(--gap);
  padding: clamp(12px, 2.1dvh, 24px) 4px;
  text-align: left;
  transition: background .2s;
}

.row-head:hover {
  background: #ffffff0a
}

.row-title {
  font-size: clamp(16px, 1.25vw, 20px);
  font-weight: 700;
  line-height: 1.4;
}

.answer {
  color: #b9cce6;
  font-size: 15px;
  line-height: 1.65;
}

.row-toggle {
  display: grid;
  place-items: center;
  justify-self: end;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--accent);
  font-size: 20px;
  line-height: 1;
}

.open .row-toggle {
  background: var(--accent);
  color: #061331
}

.answer {
  padding: 0 4px 14px 4px;
  color: #e2edff;
}

.answer p {
  margin: 0
}

.answer p+p {
  margin-top: 6px
}

.answer strong {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 8px;
  border-radius: 5px;
  color: var(--accent);
  background: #ffffff0d;
}

.foot {
  display: flex;
  justify-content: flex-start;
  gap: 16px;
  margin-top: clamp(22px, 3.2vh, 42px);
  flex-wrap: wrap
}

.foot .btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 13px 28px;
  border-radius: 30px;
  font-size: 14px;
  border: 1px solid transparent
}

.cta-primary {
  background: linear-gradient(120deg, #2462f0, #20caed);
  color: #fff
}

.cta-primary:hover {
  filter: brightness(1.08)
}

.cta-secondary {
  background: #ffffff0a;
  border-color: #ffffff59 !important;
  color: #dbe9fb
}

.cta-secondary:hover {
  background: #ffffff1a;
  color: #fff
}

@media (min-width: 1001px) and (max-height: 820px) {
  .groups {
    margin-bottom: 14px;
  }

  .row-head {
    padding-block: 10px
  }

  .foot {
    margin-top: 18px;
  }
}

@media (max-width: 1000px) {
  .layout {
    grid-template-columns: 1fr;
    gap: clamp(28px, 4vh, 44px)
  }

  .intro-desc {
    max-width: 640px
  }

  .foot {
    justify-content: center
  }
}

@media (max-width: 760px) {
  .challenges .container {
    width: calc(100% - 40px)
  }

  h2 {
    margin: 14px 0 16px
  }

  .groups {
    --group-gap: 8px;
    justify-content: center;
  }

  .groups button+button::before {
    display: none;
  }

  .groups button {
    flex: 1 0 28%;
    padding-inline: 4px;
  }
}

@media (max-width: 520px) {
  .foot .btn {
    width: 100%;
    justify-content: center
  }
}
</style>
