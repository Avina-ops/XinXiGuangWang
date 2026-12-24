<template>
  <section id="sku" class="plans">
    <div class="plan-wrap">
      <div class="sec-head center reveal">
        <div>
          <small class="sec-tag">SERVICE PLANS</small>
          <h2>四种服务版本，按需选择</h2>
          <div class="heading-rule" aria-hidden="true"></div>
          <p>根据市场范围、团队规模与数据管理要求，选择适合企业的服务方式。</p>
        </div>
      </div>

      <div class="versions">
        <article class="reveal" v-for="(plan, i) in plans" :key="plan.id" :class="{ chosen: selected === plan.id }"
          :style="{ '--accent': colors[i] }">
          <div class="plan-face">
            <div class="plan-name">
              <svg viewBox="0 0 64 54" fill="none" aria-hidden="true">
                <path v-for="n in i + 1" :key="n" d="M3 15 32 2 61 15 32 28Z"
                  :transform="'translate(0 ' + (i + 1 - n) * 8 + ')'" stroke="currentColor" stroke-width="1.6"
                  fill="currentColor" :fill-opacity=".12 + .14 * n" />
              </svg>
              <span class="plan-target">{{ plan.target }}</span>
              <h3>{{ plan.name }}</h3>
            </div>
            <p class="scenario">{{ plan.scenario }}</p>
          </div>

          <div class="plan-overlay" :class="{ open: opened === plan.id }">
            <div v-for="[key, label] in rows" :key="key" class="feature">
              <h4>{{ label }}</h4>
              <p>{{ plan[key] }}</p>
            </div>
            <button class="select-plan overlay-select" :aria-pressed="selected === plan.id"
              :aria-label="'选择' + plan.name" @click="selected = selected === plan.id ? '' : plan.id">
              {{ selected === plan.id ? '已选择　✓' : '选择此版本' }}
            </button>
          </div>

          <button class="mobile-toggle" :aria-expanded="opened === plan.id"
            @pointerenter="$event.pointerType === 'mouse' && (opened = plan.id)"
            @click="opened = opened === plan.id ? '' : plan.id">
            {{ opened === plan.id ? '收起详情　−' : '查看详情　＋' }}
          </button>
        </article>
      </div>

      <div class="plan-links reveal">
        <RouterLink to="/products.html#sku">对比服务版本 <span aria-hidden="true">→</span></RouterLink>
        <RouterLink v-if="selected" class="btn btn-primary consult" :to="'/contact.html?plan=' + selected + '#book'">
          <span>咨询所选版本</span><span aria-hidden="true">联系我们</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { plans } from "../../data/plans";

const rows = [["products", "包含产品"], ["deployment", "部署方式"], ["price", "计费构成"]];
const colors = ["#1462c2", "#174edf", "#087a88", "#4844ac"];
const selected = ref("");
const opened = ref("");
</script>

<style scoped>
.plans {
  background: linear-gradient(145deg, #f7faff, #e9f1fb);
  color: #0a2141
}

.plan-wrap {
  width: min(1680px, 92%);
  margin: 0 auto
}

.sec-head {
  margin-bottom: clamp(28px, 4vh, 56px)
}


.sec-head p {
  margin: 0;
  font-size: clamp(16px, 1.1vw, 19px);
  color: #485e79
}

button {
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  color: #1454bd;
  font: inherit
}

.versions {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 1.3vw, 26px)
}

article {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: clamp(390px, 45vh, 440px);
  padding: clamp(20px, 2vw, 36px);
  border-radius: 22px;
  border: 1px solid #dae5f4;
  background: linear-gradient(155deg, color-mix(in srgb, var(--accent) 8%, white), white 42%);
  box-shadow: 0 16px 44px #152d5e08;
  transition: border-color .24s, box-shadow .24s;
  overflow: hidden
}

article.chosen {
  border-color: var(--accent);
  box-shadow: 0 12px 36px #0a419a16
}

article:hover {
  border-color: color-mix(in srgb, var(--accent) 55%, white)
}

.plan-face {
  display: flex;
  flex-direction: column;
  flex: 1
}

.plan-name {
  color: var(--accent)
}

.plan-name svg {
  display: block;
  width: 62px;
  height: 54px;
  margin-bottom: 14px
}

.plan-target {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--accent)
}

h3 {
  margin: 8px 0 0;
  font-size: clamp(21px, 1.6vw, 28px);
  color: #0b203d;
  line-height: 1.35
}

.scenario {
  margin: 14px 0 0;
  font-size: clamp(15px, 1.1vw, 17px);
  line-height: 1.7;
  color: #415774
}

.select-plan {
  align-self: start;
  border: 1px solid var(--accent);
  border-radius: 10px;
  padding: 12px;
  color: var(--accent);
  margin-top: auto
}

.select-plan:hover,
.chosen .select-plan {
  background: var(--accent);
  color: white
}

.plan-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(8px, .7vw, 10px);
  padding: clamp(16px, 1.5vw, 26px);
  overflow: hidden;
  background: linear-gradient(155deg, color-mix(in srgb, var(--accent) 12%, white), white 55%);
  opacity: 0;
  pointer-events: none;
  transition: opacity .26s
}

@media(min-width:701px) {

  article:hover .plan-overlay,
  article:focus-within .plan-overlay {
    opacity: 1;
    pointer-events: auto
  }
}

.feature {
  border-top: 1px solid #dce5f2;
  padding-top: clamp(7px, .7vw, 11px);
  line-height: 1.5;
  color: #485e79
}

.feature h4 {
  margin: 0 0 3px;
  color: #112b51;
  font-size: 14px
}

.feature p {
  margin: 0;
  font-size: 13.5px
}

.overlay-select {
  margin-top: auto
}

.mobile-toggle,
.plan-links>a:first-child {
  display: none
}

.plan-links {
  margin-top: clamp(24px, 4vh, 44px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  flex-wrap: wrap;
  color: #165dda;
  min-height: 52px
}

.plan-links>a:first-child {
  display: inline;
  font-weight: 600
}

.plan-links>a:first-child:hover {
  text-decoration: underline
}

.consult {
  display: grid;
  place-items: center
}

.consult span {
  grid-area: 1/1;
  transition: opacity .26s
}

.consult span+span,
.consult:is(:hover, :focus-visible) span:first-child {
  opacity: 0
}

.consult:is(:hover, :focus-visible) span+span {
  opacity: 1
}

@media(max-width:1100px) {
  .versions {
    grid-template-columns: repeat(2, minmax(0, 1fr))
  }
}

@media(max-width:700px) {
  .plan-wrap {
    width: calc(100% - 40px)
  }

  .versions {
    grid-template-columns: 1fr
  }

  article {
    min-height: 0;
    padding: 22px;
    overflow: visible
  }

  .plan-name svg {
    float: right;
    width: 46px;
    height: 44px;
    margin: 0
  }

  .scenario {
    margin-top: 14px
  }

  .plan-overlay {
    position: static;
    display: none;
    padding: 0;
    background: none;
    gap: 0;
    opacity: 1;
    pointer-events: auto
  }

  .plan-overlay.open {
    display: flex
  }

  .plan-overlay .overlay-select {
    margin-top: 16px
  }

  .mobile-toggle {
    display: inline-block;
    margin-top: 12px
  }

  .feature.open {
    display: block
  }

  .feature {
    margin-top: 12px
  }

  .plan-links {
    justify-content: flex-start
  }

  .consult {
    width: 100%
  }
}

@media(prefers-reduced-motion:reduce) {
  .consult span {
    transition: none
  }
}
</style>
