<template>
  <section id="pain-points" class="pain-points" :data-expanded="opened ? true : null"
    @keydown.esc="opened && collapse()">
    <div v-show="!opened" class="pp-wrap">
      <div class="pp-head section-intro">
        <h2>
          您的企业，也在面临这些增长难题吗？
          <!-- <br />
          从来不止一个 -->
        </h2>
        <div class="label">38 PAIN POINTS, ONE PLATFORM</div>
        <p>
          从获客到经营，我们梳理出 38 项高频痛点与 7 项深层难题，并逐一给出对应的产品与解决路径。
        </p>
      </div>

      <div class="pp-grid">
        <article v-for="item in painPoints" :key="item.num" class="pp-card" :style="{ '--accent': item.accent }">
          <div class="pp-headline">
            <h3 class="pp-title">{{ item.title }}</h3>
            <span class="pp-num">{{ item.num }}</span>
          </div>
          <p class="pp-pain">{{ item.pain }}</p>
          <div class="pp-solution">
            <span class="pp-arrow">→</span>
            <b>{{ item.product }}：</b>{{ item.solution }}
          </div>
        </article>
      </div>

      <div class="pp-foot">
        <div class="pp-txt">
          <strong>从第一步数字化，到全球化增长</strong>
          不同发展阶段，不同业务需求，灵活的产品组合与企业级服务，帮助企业找到适合自己的 AI 增长路径。
        </div>
        <div class="pp-btns">
          <button type="button" ref="trigger" class="pp-btn pp-btn-primary"
            @pointerenter="$event.pointerType === 'mouse' && expand($event)" @click="expand">查看完整痛点与覆盖矩阵 ↗</button>
          <RouterLink class="pp-btn pp-btn-ghost" to="/business.html">预约产品演示</RouterLink>
        </div>
      </div>
    </div>

    <div v-show="opened" ref="details" tabindex="-1" class="pp-more">
      <div class="pp-more-head">
        <h2>更多增长难题，逐一拆解</h2>
        <p>
          以下 10 条为首页 6 张精选卡片之外的痛点，按四大象限分组陈列，每条均给出对应产品与解决路径。
        </p>
        <button type="button" class="pp-back" @click="collapse">← 返回精选痛点</button>
      </div>
      <div v-for="group in moreGroups" :key="group.name" class="pp-group" :style="{ '--accent': group.accent }">
        <div class="pp-group-head">
          <span class="pp-group-dot"></span>
          <strong>{{ group.name }}</strong>
          <small>{{ group.items.length }} 项</small>
        </div>
        <div class="pp-more-grid">
          <article v-for="item in group.items" :key="item.num" class="pp-more-card">
            <div class="pp-more-top">
              <span class="pp-more-tag">{{ group.name }}</span>
              <span class="pp-more-num">{{ item.num }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p class="pp-more-pain">{{ item.pain }}</p>
            <div class="pp-more-solution">
              <span class="pp-arrow">→</span>
              <b>{{ item.product }}：</b>{{ item.solution }}
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { painPoints, moreGroups } from "./painPoints";
import { nextTick, ref } from "vue";

const opened = ref(false);
const trigger = ref(null);
const details = ref(null);
const reduced = typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const expand = async (event) => {
  const section = trigger.value?.closest("section");
  if (opened.value || section?.classList.contains("overview-leaving")) return;
  if (!reduced) {
    section?.classList.add("overview-leaving");
    await wait(280);
    section?.classList.remove("overview-leaving");
  }
  opened.value = true;
  await nextTick();
  if (event?.type === "pointerenter") return;
  details.value?.focus({ preventScroll: true });
  details.value?.scrollIntoView({ behavior: "instant", block: "start" });
};
const collapse = async () => {
  const section = details.value?.closest("section");
  if (!reduced) {
    section?.classList.add("overview-collapsing");
    await wait(280);
    section?.classList.remove("overview-collapsing");
  }
  opened.value = false;
  await nextTick();
  trigger.value?.focus();
};
</script>
