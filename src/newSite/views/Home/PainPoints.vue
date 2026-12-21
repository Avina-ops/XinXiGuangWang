<template>
  <section id="pain" v-reveal class="pain-screen" aria-labelledby="pain-title">
    <div class="container">
      <header>
        <div class="step">01 / 03</div>
        <h2 id="pain-title">增长的难题，<wbr>从来不止一个</h2>
        <div class="caption" lang="en">38 PAIN POINTS, ONE PLATFORM</div>
        <p>从获客到经营，我们梳理出 38 项高频痛点与 7 项深层难题，并逐一给出对应的产品与解决路径。</p>
      </header>
      <div class="pain-grid">
        <article v-for="item in painPoints" :key="item.num">
          <h3>{{ item.title }}<span>{{ item.num }}</span></h3>
          <p>{{ item.pain }}</p>
          <div class="answer"><b>{{ item.product }}：</b>{{ item.solution }}</div>
        </article>
      </div>
      <div class="actions">
        <div>
          <strong>从第一步数字化，到全球化增长</strong>
          不同发展阶段，不同业务需求，灵活的产品组合与企业级服务，帮助企业找到适合自己的 AI 增长路径。
        </div>
        <span>下滑查看 10 个增长难题 ↓</span>
        <RouterLink class="btn btn-primary" to="/contact.html#book">预约产品演示</RouterLink>
      </div>
    </div>
  </section>

  <section v-for="page in pages" :id="page.id" :key="page.id" v-reveal class="pain-screen" :aria-label="page.title">
    <div class="container">
      <header>
        <div class="step">{{ page.step }} / 03</div>
        <h2>{{ page.title }}</h2>
      </header>
      <div class="themes">
        <div v-for="theme in page.themes" :key="theme.title">
          <strong>{{ theme.title }}</strong>
          <p>{{ theme.text }}</p>
        </div>
      </div>
      <div v-for="group in page.groups" :key="group.name">
        <h3 class="group" :style="{ borderColor: group.accent }">{{ group.name }}</h3>
        <div class="pain-grid" :class="{ pair: group.items.length === 2 }">
          <article v-for="item in group.items" :key="item.num">
            <h4>{{ item.title }}<span>{{ item.num }}</span></h4>
            <p>{{ item.pain }}</p>
            <div class="answer"><b>{{ item.product }}：</b>{{ item.solution }}</div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { painPoints, moreGroups } from "../../../views/Home/Hero/painPoints";

const pages = [
  {
    id: "pain-growth",
    step: "02",
    title: "从建站到获客，内容如何持续带来商机？",
    groups: moreGroups.slice(0, 2),
    themes: [
      { title: "全域渠道触达与品牌声量困境", text: "社媒矩阵运营分散、短视频产能不足、GEO 生成式搜索优化缺位，品牌在全球与本土渠道难以形成统一声量与高效触达。" },
      { title: "出海本地化与多语言运营障碍", text: "多语种建站与内容创译能力缺失，海外主流流量平台与 GEO 规则不熟悉，出海全链路增长难以闭环。" },
      { title: "内容产能与合规风控双重压力", text: "AI 文案不贴合业务、风格漂移、反复调教 Prompt 繁琐；视觉素材缺口大、数字人侵权风险高，内容生产难以规模化且合规。" },
    ],
  },
  {
    id: "pain-management",
    step: "03",
    title: "从线索到决策，如何看清每一笔投入？",
    groups: moreGroups.slice(2),
    themes: [
      { title: "线索转化断层与销售效能瓶颈", text: "线索分散难归集、公海流转混乱、销售跟进无抓手，从触达到成交的链路断裂，人效与转化率长期停滞。" },
      { title: "数据孤岛、归因失效与决策滞后", text: "投入前没底、看不清钱花在哪、运营每天干了啥说不清，4 万预算 0 询盘难归因，经营决策缺乏实时数据支撑。" },
      { title: "数据安全、权限治理与信任危机", text: "政企与强监管行业面临数据不出域、人责可追溯的红线要求，缺乏可信传播与品牌声誉治理体系。" },
    ],
  },
];

const observers = new WeakMap();
const vReveal = {
  mounted(section) {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.animate(
          [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 520, delay: order++ * 75, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
        );
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    section.querySelectorAll("header, .themes > div, .group, article, .actions").forEach(el => observer.observe(el));
    observers.set(section, observer);
  },
  unmounted(section) {
    observers.get(section)?.disconnect();
  },
};
</script>

<style scoped>
.pain-screen {
  color: #f3f7ff;
  background:
    radial-gradient(ellipse 48% 65% at 50% 0%, #465977, transparent 90%),
    radial-gradient(ellipse 60% 12% at 100% 96%, #1853a5, transparent 80%),
    linear-gradient(150deg, #050d1c, #091b40);
}
.pain-screen > .container {
  width: min(91%, 1480px);
}
header {
  text-align: center;
  margin-bottom: clamp(18px, 3vh, 38px);
}
h2 {
  margin: 0;
  font-size: clamp(26px, 3vw, 50px);
  line-height: 1.35;
  text-shadow: 0 3px 8px #051636;
}
.caption {
  margin: 8px auto 14px;
  font: 800 clamp(14px, 2vw, 38px)/1.4 Arial, sans-serif;
  letter-spacing: .08em;
  color: #122747;
  -webkit-text-stroke: 1px #95d5ff;
}
.caption::after {
  content: "";
  display: block;
  width: min(68%, 360px);
  height: 1px;
  margin: 8px auto;
  background: linear-gradient(90deg, transparent, #90d8ff, transparent);
}
header p {
  max-width: 26em;
  margin: 10px auto 0;
  color: #d5e5fc;
}
.pain-grid {
  gap: clamp(12px, 1.2vw, 20px);
}
article, .actions {
  border: 1px solid #89bbff38;
  border-radius: 14px;
  padding: clamp(16px, 1.4vw, 26px);
}
article {
  display: flex;
  flex-direction: column;
  background: linear-gradient(120deg, #123568, #0c2146);
  box-shadow: inset 0 1px #74caff4a;
}
article :is(h3, h4) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: clamp(17px, 1.25vw, 22px);
  line-height: 1.35;
}
article span {
  font: bold 1.85em/1 Arial, sans-serif;
  color: #86baff80;
}
article p {
  margin: 10px 0 12px;
  font-size: 15px;
  color: #bfd4f2;
}
.answer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed #a5cdff42;
  font-size: 14px;
}
.answer::before { content: "→ "; color: #69caff; }
.actions {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff10;
  margin-top: 20px;
  padding-block: 14px;
  font-size: 14px;
  color: #c6dcfc;
}
.actions div { flex: 1; }
.actions strong { display: block; color: white; font-size: 19px; }
.btn {
  min-height: 44px;
  justify-content: center;
  cursor: pointer;
  color: white;
  font-size: 14px;
}

.btn:hover { filter: brightness(1.18); }
.step {
  color: #94d9ff;
  font: 700 13px/1.5 Arial, sans-serif;
  letter-spacing: .18em;
  margin-bottom: 6px;
}
.themes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.themes strong { color: #a6ddff; }
.themes p { margin: 5px 0 0; font-size: 14px; color: #c5d6ef; }
.group {
  border-left: 4px solid;
  padding-left: 12px;
  margin: clamp(14px, 2.6vh, 30px) 0 12px;
  line-height: 1.3;
}
@media (min-width: 561px) {
  .pain-grid.pair { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 900px) {
  .themes { grid-template-columns: 1fr; gap: 12px; }
}
@media (min-width: 1001px) and (max-height: 850px) {
  header { margin-bottom: 14px; }
  .themes p { font-size: 13px; line-height: 1.5; }
  .group { margin: 14px 0 8px; font-size: 17px; }
  h2 { font-size: 32px; }
  .caption { font-size: 20px; }
  header p { max-width: none; font-size: 14px; }
  article { padding: 13px 16px; }
  article p { margin: 6px 0; font-size: 14px; }
  .answer { padding-top: 6px; }
  .actions { margin-top: 12px; padding-block: 10px; }
}
@media (max-width: 1000px) {
  .actions { flex-wrap: wrap; }
  .actions div { flex-basis: 100%; }
}
@media (max-width: 600px) {
  .actions .btn { width: 100%; }
  .caption { color: #9bd6ff; -webkit-text-stroke: 0; }
  h2 { text-wrap: balance; }
}
</style>
