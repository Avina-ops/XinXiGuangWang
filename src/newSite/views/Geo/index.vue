<script setup>
import { ref } from "vue";
import HomeHeading from "../Home/HomeHeading.vue";
import PageClosing from "../../layout/PageClosing.vue";
import ReportExample from "./ReportExample.vue";
import { headings, advantages, workflow, dimensions, faqs } from "./content";

const audit = "/contact.html?topic=geo#book";
const plan = "/contact.html?topic=geo-plan#book";
const report = ref(null);
const ripple = ref(null);
function lightUp(event) {
  if (
    event.target.closest("a, button") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const wave = ripple.value;
  wave.style.left = event.clientX - bounds.left + "px";
  wave.style.top = event.clientY - bounds.top + "px";
  wave.getAnimations().forEach((animation) => animation.cancel());
  wave.animate(
    [
      { transform: "scale(.03)", opacity: 1 },
      { transform: "scale(1)", opacity: 0 },
    ],
    { duration: 950, easing: "ease-out" },
  );
}
const openFaq = ref(0);
const selected = ref([0, 0, 0, 0]);
const stages = [
  ["市场洞察", workflow.slice(0, 2)],
  ["智能决策", workflow.slice(2, 4)],
  ["营销执行", workflow.slice(4, 7)],
  ["效果验证", workflow.slice(7)],
];
const samples = [
  "80 条回答中，48 条提及示例品牌，16 条将其列为首选。",
  "示例品牌提及率为 60%，比竞品 A 低 15 个百分点。",
  "100 次引用中，45 次来自品牌官网，30 次来自行业媒体。",
  "核查 50 条产品信息，发现 5 条仍在使用旧版滤芯寿命或保修期限。",
];
const impact = [
  [
    "品牌影响力",
    [
      ["品牌提及率", "提及品牌的回答占全部回答的比例"],
      ["品牌相关引用率", "引用品牌相关资料的回答占全部回答的比例"],
      ["品牌推荐表现", "对比品牌被推荐及列为首选的次数"],
      ["信息准确率", "与企业资料一致的信息占核查总数的比例"],
    ],
  ],
  [
    "商业价值",
    [
      ["有效客户访问", "按来源追踪并排除异常流量，统计有效访问"],
      ["客户咨询", "汇总表单、电话等渠道的去重咨询记录"],
      ["有效销售线索", "统计销售确认有明确需求且可跟进的线索"],
      ["销售商机", "统计销售系统中由有效线索转入的商机"],
    ],
  ],
];
const groups = [advantages, stages, dimensions, impact];
const engines = [
  { name: "豆包", icon: "/AiPlatformIcon/DouBao.png" },
  { name: "DeepSeek", icon: "/AiPlatformIcon/Deepseek.png" },
  { name: "文心一言", icon: "/AiPlatformIcon/WenXINYiYan.png" },
  { name: "混元", icon: "/AiPlatformIcon/TengXunYuanBao.png" },
  { name: "通义千问", icon: "/AiPlatformIcon/TongYiQianWen.png" },
  { name: "ChatGPT", icon: "/AiPlatformIcon/ChatGPT.png" },
];
</script>

<template>
  <section
    id="geo-hero"
    class="brand-hero geo-hero section-dark"
    @click="lightUp"
  >
    <span ref="ripple" class="geo-wave" aria-hidden="true"></span>
    <div class="container">
      <div class="geo-hero-content">
        <HomeHeading v-bind="headings[0]" hero />
        <div class="banner-actions">
          <RouterLink class="btn btn-primary" :to="audit"
            >申请 GEO 诊断 ↗</RouterLink
          >
          <a class="btn btn-outline-light" href="#avi">查看诊断报告示例 ↓</a>
        </div>
        <div id="engines" aria-hidden="true">
          <div class="engine-orbit">
            <span
              v-for="(engine, i) in engines"
              :key="engine.name"
              class="engine-node"
              :style="{ '--angle': i * 60 + 'deg', '--i': i }"
            >
              <span class="engine-face">
                <img
                  :src="engine.icon"
                  :alt="engine.name"
                  width="34"
                  height="34"
                />
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section
    v-for="(group, i) in groups"
    :key="headings[i + 1].id"
    :id="headings[i + 1].id"
    class="geo-block"
    :class="{ 'section-light': i % 2 === 0 }"
  >
    <div class="container geo-columns">
      <HomeHeading v-bind="headings[i + 1]" />
      <div class="geo-panel">
        <div class="geo-options">
          <button
            v-for="([name], j) in group"
            :key="name"
            :aria-pressed="selected[i] === j"
            @click="selected[i] = j"
            @mouseenter="i === 0 && (selected[i] = j)"
          >
            {{ name }}
          </button>
        </div>
        <template v-if="i === 0">
          <h3>{{ advantages[selected[i]][1] }}</h3>
          <p>{{ advantages[selected[i]][2] }}</p>
          <RouterLink class="btn btn-primary" to="/products.html"
            >探索更多产品能力 ↗</RouterLink
          >
        </template>
        <template v-else-if="i === 2">
          <h3>{{ dimensions[selected[i]][0] }}</h3>
          <p>{{ dimensions[selected[i]][1] }}</p>
          <p id="report">示例数据 · {{ samples[selected[i]] }}</p>
          <div class="geo-actions">
            <button class="btn btn-outline" @click="report.showModal()">
              查看完整诊断报告示例 ↗
            </button>
            <RouterLink class="btn btn-primary" :to="audit"
              >申请 GEO 诊断 ↗</RouterLink
            >
          </div>
        </template>
        <template v-else>
          <div
            v-for="[name, detail] in group[selected[i]][1]"
            :key="name"
            class="geo-row"
          >
            <strong>{{ name }}</strong>
            <p>{{ detail }}</p>
          </div>
          <RouterLink
            v-if="i === 1"
            class="btn btn-primary"
            to="/technology.html"
            >了解技术架构 ↗</RouterLink
          >
          <template v-else>
            <p v-if="selected[i] === 1">
              可能的转化路径：AI 更准确地理解品牌 → 更多相关提及与推荐 →
              客户了解企业 → 访问与咨询 → 可跟进的销售商机。
            </p>
            <p>
              {{
                selected[i] === 0
                  ? "对比优化前后同一组问题在相同 AI 平台的回答与引用记录。"
                  : "对比优化前后等长周期的网站分析、咨询与销售记录。实际贡献以可追踪数据为准。"
              }}
            </p>
            <RouterLink class="btn btn-primary" :to="plan"
              >咨询 GEO 营销方案 ↗</RouterLink
            >
          </template>
        </template>
      </div>
    </div>
  </section>

  <section id="geo-faq" class="geo-block section-light">
    <div class="container geo-columns">
      <HomeHeading v-bind="headings[5]" />
      <div>
        <div
          v-for="([question, answer], i) in faqs"
          :key="question"
          class="geo-row"
        >
          <button
            :aria-expanded="openFaq === i"
            @click="openFaq = openFaq === i ? -1 : i"
          >
            {{ question }}<span>{{ openFaq === i ? "−" : "+" }}</span>
          </button>
          <p v-show="openFaq === i">{{ answer }}</p>
        </div>
      </div>
    </div>
  </section>

  <PageClosing id="geo-closing">
    <div class="channel-contact section-dark center">
      <div class="container">
        <HomeHeading v-bind="headings[6]" />
        <div class="choices">
          <RouterLink class="btn btn-primary" :to="audit"
            >申请 GEO 诊断 ↗</RouterLink
          >
          <RouterLink class="btn btn-outline-light" :to="plan"
            >咨询营销方案 ↗</RouterLink
          >
        </div>
      </div>
    </div>
  </PageClosing>
  <dialog ref="report" aria-label="品牌诊断报告示例">
    <button class="btn btn-outline" @click="report.close()">关闭报告 ×</button>
    <ReportExample :audit="audit" />
  </dialog>
</template>

<style scoped>
.geo-wave {
  position: absolute;
  pointer-events: none;
  opacity: 0;
  width: 440px;
  height: 440px;
  margin: -220px;
  border-radius: 50%;
  border: 2px solid #a3efff;
  box-shadow:
    0 0 32px #278fff,
    inset 0 0 48px #379fff;
}

.channel-contact {
  position: relative;
  isolation: isolate;
}

.choices {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: clamp(20px, 3vh, 36px);
}

.geo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}

/* 六个平台图标沿圆环持续旋转：转到正前方清晰，两侧与后方模糊缩小 */
#engines {
  position: absolute;
  top: 50%;
  left: 69%;
  width: 200px;
  height: 200px;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.engine-orbit {
  position: absolute;
  inset: 0;
  animation: engine-orbit 20s linear infinite;
}

.engine-node {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  transform: rotate(var(--angle)) translateY(-80px)
    rotate(calc(-1 * var(--angle)));
}

.engine-face {
  display: block;
  animation: engine-depth 20s linear infinite;
  animation-delay: calc(-10s - var(--i) * 3.3333s);
}

#engines img {
  display: block;
  width: 34px;
  height: 34px;
  background: white;
  border-radius: 9px;
  padding: 4px;
  animation: engine-upright 20s linear infinite;
}

@keyframes engine-orbit {
  to {
    transform: rotate(360deg);
  }
}

@keyframes engine-upright {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes engine-depth {
  0% {
    filter: blur(0);
    opacity: 1;
    transform: scale(1.15);
  }
  25% {
    filter: blur(1.4px);
    opacity: 0.85;
    transform: scale(1);
  }
  50% {
    filter: blur(3px);
    opacity: 0.45;
    transform: scale(0.78);
  }
  75% {
    filter: blur(1.4px);
    opacity: 0.85;
    transform: scale(1);
  }
  100% {
    filter: blur(0);
    opacity: 1;
    transform: scale(1.15);
  }
}

@media (max-width: 1000px) {
  #engines {
    position: static;
    width: 200px;
    height: 200px;
    margin: 24px auto 0;
    transform: none;
  }
}

.geo-columns {
  display: grid;
  grid-template-columns: 44% 51%;
  gap: 5%;
  align-items: center;
}

.geo-panel {
  padding: clamp(18px, 3vw, 42px);
  background: white;
  border: 1px solid #dbe5f4;
  border-radius: 18px;
}

.geo-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 24px;
}

.geo-options button {
  padding: 12px 5px;
  background: #eef4ff;
  color: #21477e;
  border-radius: 8px;
}

.geo-options button[aria-pressed="true"] {
  background: #135ad8;
  color: white;
}

.geo-row {
  padding: 14px 0;
  border-bottom: 1px solid #dae4f3;
}

.geo-row button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  text-align: left;
  font-size: 18px;
  font-weight: 600;
}

.geo-block p {
  margin: 8px 0 0;
  line-height: 1.75;
  color: #506482;
}

.geo-panel > .btn {
  margin-top: 24px;
}

dialog {
  margin: auto;
  width: min(94vw, 1240px);
  max-height: 90dvh;
  border: none;
  border-radius: 16px;
  padding: 18px;
  overscroll-behavior: contain;
}

dialog::backdrop {
  background: #001533aa;
}

dialog > button {
  position: sticky;
  top: 0;
  background: white;
  z-index: 2;
}

@media (max-width: 1000px) {
  .geo-columns {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .geo-options button {
    font-size: 14px;
  }
}
</style>
