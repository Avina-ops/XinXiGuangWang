<template>
  <section id="challenges" class="section challenges" aria-labelledby="challenge-title">
    <span id="pain-growth" class="anchor"></span><span id="pain-management" class="anchor"></span>
    <div class="container">
      <div class="layout">
        <div class="intro reveal">
          <div class="sec-tag">GROWTH CHALLENGES</div>
          <h2 id="challenge-title">您的企业，也在面临这些增长难题吗？</h2>
          <p class="intro-desc">从获客转化到客户留存，企业增长面临多重挑战。基于真实业务场景，提供从诊断到落地的解决方案，助力企业持续增长。</p>
        </div>

        <div class="panel">
          <div class="groups reveal" role="group" aria-label="难题分组">
            <button v-for="(section, i) in sections" :key="section.label" :aria-pressed="active === i"
              @pointerenter="$event.pointerType === 'mouse' && (active = i)" @click="active = i">
              {{ section.label }} <sup>{{ section.items.length }}</sup>
            </button>
          </div>

          <ul class="challenge-list reveal" :style="{ '--accent': current.accent }">
            <li v-for="item in items" :key="item.num"
              :class="{ open: expanded === item.num, 'question-only': !item.pain }">
              <button type="button" class="row-head" :aria-expanded="expanded === item.num"
                :aria-controls="'answer-' + item.num"
                @pointerenter="$event.pointerType === 'mouse' && (expanded = item.num)"
                @click="expanded = expanded === item.num ? null : item.num">
                <span class="row-title">{{ item.title }}</span>
                <span v-if="item.pain" class="row-desc">{{ item.pain }}</span>
                <span class="row-toggle" aria-hidden="true">{{ expanded === item.num ? '−' : '+' }}</span>
              </button>
              <div v-show="expanded === item.num" :id="'answer-' + item.num" class="answer">
                <p v-if="item.question">{{ item.question }}</p>
                <p><strong>{{ item.product }}</strong>{{ item.solution }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="foot reveal">
        <RouterLink class="btn btn-lg cta-primary" :to="links[active][1]">
          <component :is="MagicStick" />{{ links[active][0] }}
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
import { painPoints, moreGroups } from "../../../views/Home/Hero/painPoints";

const examples = [
  ["为什么 AI 介绍了同类产品，却没有提到我的品牌？", "核对典型提问与引用缺口，补充可验证的产品资料。"],
  ["多语种网站上线后，如何承接海外询盘？", "用智站通建站，按市场适配内容，再用增长闭环云登记询盘。"],
  ["哪些渠道带来了有效询盘？", "关联渠道、线索状态与成交记录，按来源比较成交率。"],
];

const sections = [
  {
    label: "客户痛点", accent: "#4f9dff",
    items: [
      { num: "ai", title: "客户向 AI 寻找供应商时，为什么总是推荐竞争对手？", product: "全栈 GEO 智擎", solution: "对比同一问题下的品牌提及与引用来源，找出官网需要补充的产品信息。" },
      { num: "site", title: "官网已经建好了，为什么迟迟没有有效询盘？", product: "智站通", solution: "在产品页展示选型参数、常见问题和询价入口，让买家看完资料就能提交需求。" },
      { num: "language", title: "海外市场想拓展，多语言内容却跟不上？", product: "可信内容工场", solution: "基于审核过的产品资料制作多语言介绍，方便团队统一核对规格和卖点。" },
      { num: "channel", title: "每天都在做推广，却不知道哪些投入真正带来了客户？", product: "增长闭环云", solution: "关联询盘来源与成交记录，按渠道对比有效询盘和成交情况。" },
      { num: "sales", title: "销售线索越来越多，为什么成交机会仍在流失？", product: "增长闭环云", solution: "汇总各渠道线索，分配跟进负责人，提醒销售及时处理逾期商机。" },
    ],
  },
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
  ["查看行业解决方案", "/solutions.html"],
  ["了解 GEO 评估指标", "/geo.html#avi"],
  ["查看获客产品", "/products.html#cloud1"],
  ["查看经营产品", "/products.html#cloud3"],
];

const active = ref(0);
const current = computed(() => sections[active.value]);
const expanded = ref(null);
watch(active, () => { expanded.value = null; });
const items = computed(() => {
  const { items, feature } = current.value;
  if (!feature) return items;
  const [index, [question, solution]] = feature;
  return items.map((item, i) => i === index ? { ...item, question, solution } : item);
});

const route = useRoute();
const hashes = { "#challenges": 0, "#pain-growth": 2, "#pain-management": 3 };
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
    grid-template-columns: minmax(0, .6fr) minmax(0, 1.4fr);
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
  grid-template-columns: var(--title-width) minmax(0, 1fr) 28px;
  align-items: center;
  gap: var(--gap);
  padding: clamp(12px, 2.1dvh, 24px) 4px;
  text-align: left;
  transition: background .2s;
}

.row-head:hover {
  background: #ffffff0a
}

.question-only .row-head {
  grid-template-columns: minmax(0, 1fr) 28px;
}

.question-only .answer {
  padding-left: 4px;
}

.row-title {
  font-size: clamp(16px, 1.25vw, 20px);
  font-weight: 700;
  line-height: 1.4;
}

.row-desc,
.answer {
  color: #b9cce6;
  font-size: 15px;
  line-height: 1.65;
}

.row-desc {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.open .row-desc {
  white-space: normal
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
  padding: 0 4px 14px calc(4px + var(--title-width) + var(--gap));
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
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .row-head {
    grid-template-columns: minmax(0, 1fr) 28px;
    gap: 6px 12px;
  }

  .row-toggle {
    grid-area: 1 / 2 / 3 / 3
  }

  .answer {
    padding-left: 4px
  }
}

@media (max-width: 520px) {
  .foot .btn {
    width: 100%;
    justify-content: center
  }
}
</style>
