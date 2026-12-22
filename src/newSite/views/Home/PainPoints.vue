<template>
  <section id="challenges" class="section challenges" aria-labelledby="challenge-title">
    <span id="pain-growth" class="anchor"></span><span id="pain-management" class="anchor"></span>
    <div class="container">
      <div class="layout">
        <div class="intro reveal">
          <div class="eyebrow">GROWTH CHALLENGES</div>
          <h2 id="challenge-title">增长的难题，<br />从来不止一个</h2>
          <p class="intro-desc">从获客转化到客户留存，企业增长面临多重挑战。基于真实业务场景，提供从诊断到落地的解决方案，助力企业持续增长。</p>
        </div>

        <div class="panel">
          <div class="groups reveal" role="group" aria-label="难题分组">
            <button v-for="(section, i) in sections" :key="section.label" :aria-pressed="active === i"
              @click="active = i">
              {{ section.label }} <sup>{{ section.items.length }}</sup>
            </button>
          </div>

          <div class="chip-grid">
            <article v-for="card in cards" :key="card.item.num" class="chip reveal"
              :style="{ '--accent': current.accent }">
              <div class="chip-head">
                <span class="icon-box">
                  <component :is="card.icon" />
                </span>
                <h3>{{ card.item.question || card.item.title }}</h3>
              </div>
              <p class="pain">{{ card.item.pain }}</p>
              <p class="solution"><span>{{ card.item.product }}</span>{{ card.item.solution }}</p>
            </article>
          </div>
        </div>
      </div>

      <div class="foot reveal">
        <RouterLink class="btn btn-lg cta-primary" :to="links[active][1]">
          <component :is="MagicStick" />{{ links[active][0] }}
        </RouterLink>
        <RouterLink class="btn btn-lg cta-secondary" to="/contact.html#book">
          <component :is="Calendar" />预约演示
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import {
  Tools, VideoCamera, Search, TrendCharts, UserFilled, Calendar,
  Monitor, Promotion, ShoppingCart, Picture, EditPen, Files,
  Aim, DataAnalysis, Connection, Coin, MagicStick,
} from "@element-plus/icons-vue";
import { painPoints, moreGroups } from "../../../views/Home/Hero/painPoints";

const iconMap = {
  "01": Tools,
  "02": VideoCamera,
  "03": Search,
  "04": TrendCharts,
  "05": UserFilled,
  "06": Calendar,
  "07": Monitor,
  "08": Promotion,
  "09": ShoppingCart,
  "10": Picture,
  "11": EditPen,
  "12": Aim,
  "13": DataAnalysis,
  "14": Connection,
  "15": Coin,
  "16": Files,
};

const examples = [
  ["为什么 AI 介绍了同类产品，却没有提到我的品牌？", "核对典型提问与引用缺口，补充可验证的产品资料。"],
  ["多语种网站上线后，如何承接海外询盘？", "用智站通建站，按市场适配内容，再用增长闭环云登记询盘。"],
  ["哪些渠道带来了有效询盘？", "关联渠道、线索状态与成交记录，按来源比较成交率。"],
];

const sections = [
  { label: "高频难题", accent: "#4f9dff", items: painPoints, feature: [2, examples[0]] },
  {
    label: "建站与获客", accent: "#35c6c0",
    items: [...moreGroups[0].items, ...moreGroups[1].items], feature: [1, examples[1]],
  },
  {
    label: "线索与决策", accent: "#a78bfa",
    items: [...moreGroups[2].items, ...moreGroups[3].items], feature: [1, examples[2]],
  },
];

const links = [
  ["了解 GEO 评估指标", "/geo.html#avi"],
  ["查看获客产品", "/products.html#cloud1"],
  ["查看经营产品", "/products.html#cloud3"],
];

const active = ref(0);
const current = computed(() => sections[active.value]);
const cards = computed(() => current.value.items.map((item, i) => ({
  item: i === current.value.feature[0]
    ? { ...item, question: current.value.feature[1][0], solution: current.value.feature[1][1] }
    : item,
  icon: iconMap[item.num],
})));

const route = useRoute();
const hashes = ["#challenges", "#pain-growth", "#pain-management"];
watch(() => route.hash, hash => {
  const i = hashes.indexOf(hash);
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
    grid-template-columns: minmax(0, .56fr) minmax(0, 1.44fr)
  }
}

.intro {
  align-self: center
}

.eyebrow {
  color: #8ea4c4;
  font: 600 12px Arial;
  letter-spacing: .18em
}

h2 {
  font-size: clamp(30px, 3.1vw, 46px);
  margin: 18px 0 22px;
  font-weight: 600;
  line-height: 1.32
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
  display: flex;
  gap: 12px;
  margin-bottom: clamp(18px, 2.4vh, 30px)
}

.groups button {
  padding: 9px 16px;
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

.chip-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 1.8vw, 26px)
}

.chip {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: clamp(172px, 21vh, 200px);
  padding: clamp(16px, 1.5vw, 22px);
  border-radius: 15px;
  background: linear-gradient(160deg, #f8fbff 0%, #eaf2fd 100%);
  border: 1px solid #ffffff;
  box-shadow: 0 12px 28px #01081c3d;
  color: #152e57;
  transition: transform .22s, box-shadow .22s
}

.chip:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 34px #01081c66
}

.chip-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 10px
}

.icon-box {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: 8px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 13%, white);
  border: 1px solid color-mix(in srgb, var(--accent) 32%, white);
  font-size: 16px
}

#challenges .chip h3 {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding-top: 3px;
  font-size: clamp(14px, 1.05vw, 16px);
  font-weight: 700;
  line-height: 1.45;
  text-wrap: balance
}

#challenges .pain {
  margin: 0;
  color: #627697;
  font-size: 12.5px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden
}

#challenges .solution {
  margin: auto 0 0;
  padding-top: 11px;
  color: #35517d;
  font-size: 11.5px;
  line-height: 1.55;
  border-top: 1px solid #dce6f5
}

#challenges .solution span {
  display: inline-block;
  margin-right: 6px;
  padding: 2px 6px;
  border-radius: 5px;
  color: color-mix(in srgb, var(--accent) 78%, #0a2a5c);
  background: color-mix(in srgb, var(--accent) 13%, white);
  font-size: 10.5px;
  font-weight: 700
}

.foot {
  display: flex;
  justify-content: center;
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

  .chip-head {
    margin-bottom: 7px;
  }

  .solution {
    padding-top: 8px;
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
}

@media (max-width: 900px) {
  .chip-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr))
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
    gap: 8px;
    flex-wrap: wrap
  }

  .chip {
    min-height: 0
  }
}

@media (max-width: 520px) {
  .chip-grid {
    grid-template-columns: 1fr
  }

  .foot .btn {
    width: 100%;
    justify-content: center
  }
}
</style>
