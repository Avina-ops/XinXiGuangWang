<template>
  <section id="challenges" class="section challenges" aria-labelledby="challenge-title">
    <span id="pain-growth" class="anchor"></span><span id="pain-management" class="anchor"></span>
    <div class="container">
      <div class="layout">
        <div class="intro reveal">
          <div class="sec-tag">GROWTH CHALLENGES</div>
          <h2 id="challenge-title">困扰企业增长的难题，<span class="mobile-line">您是否也正在经历？</span></h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p class="intro-desc">短视频有播放却没询盘，展会收了名片却没人跟进，销售一离职客户也跟着流失。我们梳理了 16 个企业增长难题，看看哪些也让您头疼。</p>
          <div class="foot">
            <RouterLink class="btn btn-lg cta-primary" :to="current.to">
              <component :is="MagicStick" />{{ current.action }}
            </RouterLink>
            <RouterLink class="btn btn-lg cta-secondary" to="/contact.html#book">
              <component :is="Calendar" />预约产品演示
            </RouterLink>
          </div>
        </div>

        <div class="panel">
          <p class="panel-label">常见增长难题</p>
          <div class="groups reveal" role="group" aria-label="难题分组">
            <button v-for="(section, i) in sections" :key="section.label" :aria-pressed="active === i"
              @click="active = i">
              {{ section.label }} <sup>{{ section.items.length }}</sup>
            </button>
          </div>

          <ul class="challenge-list reveal" :data-enter-instant="switched ? '' : undefined"
            :style="{ '--accent': current.accent }">
            <li v-for="(item, i) in current.items" :key="item.title" :class="{ open: expanded === i }"
              @pointerleave="$event.pointerType === 'mouse' && expanded === i && (expanded = null)">
              <button type="button" class="row-head" :aria-expanded="expanded === i" :aria-controls="'answer-' + i"
                @pointerenter="$event.pointerType === 'mouse' && (expanded = i)"
                @click="expanded = expanded === i ? null : i">
                <span class="row-title">{{ item.title }}</span>
                <span class="row-toggle" aria-hidden="true">{{ expanded === i ? '−' : '+' }}</span>
              </button>
              <div class="expand-panel" :inert="expanded !== i">
                <div class="expand-clip">
                  <div :id="'answer-' + i" class="answer">
                    <p><strong>常见原因</strong>{{ item.cause }}</p>
                    <p><strong>新熙如何解决</strong>{{ item.solution }}</p>
                    <RouterLink class="answer-link" :to="item.to">{{ item.link }} <span aria-hidden="true">→</span>
                    </RouterLink>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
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
const switched = ref(false);
const current = computed(() => sections[active.value]);
const expanded = ref(null);
watch(active, () => {
  expanded.value = null;
  switched.value = true;
});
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
  isolation: isolate;
  overflow: hidden;
  padding-block: max(calc(var(--header-height) + 18px), 9dvh) clamp(44px, 6dvh, 80px);
  color: #17345f;
  --heading-ink: #102749;
  --intro-ink: #506480;
  --brand-gold: #946700;
  --primary: #215ddb;
  background: #f8fbff;
}

:global(#site-content #challenges) {
  --heading-ink: #102749;
  --intro-ink: #506480;
  --brand-gold: #946700;
  --primary: #215ddb;
}

.section.challenges::before,
.section.challenges::after {
  content: "";
  position: absolute;
  z-index: -1;
  pointer-events: none;
  background: url("../Geo/visibility-glow.svg") top right / contain no-repeat;
}

.section.challenges::before {
  inset: 0 0 auto auto;
  width: min(52%, 900px);
  aspect-ratio: 12 / 7;
}

.section.challenges::after {
  inset: auto auto 0 0;
  width: min(39%, 680px);
  aspect-ratio: 12 / 7;
  transform: rotate(180deg);
  opacity: .55;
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
  align-items: start
}

@media (min-width: 1001px) {

  /* 顶部留白只随视口变化，避免展开问题时整屏重新居中。 */
  #challenges {
    justify-content: flex-start;
    padding-top: calc(var(--header-height) + max(3dvh, (100dvh - var(--header-height) - 540px) / 2));
  }

  .layout {
    grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  }
}

.intro {
  align-self: start
}


.intro-desc {
  max-width: 26em;
  margin: 0;
  color: #526b8f;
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
  background: #fff;
  border: 1px solid #cdddf4;
  border-radius: 9px;
  color: #536b8c;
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
  color: #165cc9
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
  border-top: 1px solid #dbe5f2;
}

.challenge-list li {
  border-bottom: 1px solid #dbe5f2
}

.row-head {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px;
  align-items: center;
  gap: var(--gap);
  padding: clamp(17px, 2.9dvh, 30px) 4px;
  text-align: left;
  transition: background .2s;
}

.row-head:hover {
  background: #f0f6ff
}

/* 展开时整行浅蓝底，与产品能力列表的展开态保持一致 */
.challenge-list li.open {
  background: #eaf3ff;
}

.challenge-list li.open .row-head:hover {
  background: transparent;
}

.row-title {
  color: #17345f;
  font-size: clamp(16px, 1.25vw, 20px);
  font-weight: 700;
  line-height: 1.4;
}

.answer {
  color: #5a7091;
  font-size: clamp(15px, 1.1vw, 18px);
  line-height: 1.75;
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
  color: #5a7091;
}

.answer-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: #1854b5;
  font-weight: 600;
}

.answer-link:hover {
  text-decoration: underline;
}

.answer p {
  margin: 0
}

.answer p+p {
  margin-top: 8px;
  color: #17345f;
}

.answer p:first-child strong {
  color: #506480;
  background: #edf1f6;
}

.answer strong {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 8px;
  border-radius: 5px;
  color: var(--accent);
  background: #eaf3ff;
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
  justify-content: center;
  min-width: 13.5em;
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
  background: #fff;
  border-color: #9ab8e3 !important;
  color: #195bc4
}

.cta-secondary:hover {
  background: #edf5ff;
  color: #12499f
}

@media (min-width: 1001px) and (max-height: 820px) {
  .groups {
    margin-bottom: 14px;
  }

  .row-head {
    padding-block: 13px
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
    flex: 1 0 42%;
    min-height: 44px;
    padding-inline: 4px;
  }

  .section.challenges::before {
    width: 86%;
    opacity: .72;
  }

  .section.challenges::after {
    width: 72%;
  }
}

@media (max-width: 520px) {
  .foot .btn {
    width: 100%;
    justify-content: center
  }
}
</style>
