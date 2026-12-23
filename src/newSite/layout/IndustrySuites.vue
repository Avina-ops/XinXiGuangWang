<template>
  <div class="industries">
    <article v-for="suite in suites" :key="suite.id" class="industry reveal" :class="'reveal-delay-' + suite.order">
      <div class="scene">
        <img :src="suite.image" loading="lazy" alt="" />
        <span lang="en">{{ suite.en }}</span>
      </div>
      <h3>{{ suite.name }}</h3>
      <p class="audience">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
          aria-hidden="true">
          <circle cx="9" cy="7.5" r="3.5" />
          <path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 4.5a3.2 3.2 0 0 1 0 6.2M18 14.5c2.7.6 4 2.2 4 5" />
        </svg>
        <span><span class="sr-only">适用对象：</span>{{ suite.audience }}</span>
      </p>
      <RouterLink :to="suite.to">
        {{ suite.action }}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
          <path d="M4 12h16m-7-7 7 7-7 7" />
        </svg>
      </RouterLink>
    </article>
  </div>
</template>

<script setup>
const suites = [
  {
    id: "global",
    order: 0,
    en: "GLOBAL GO-TO-MARKET",
    name: "制造业出海与全球市场拓展解决方案",
    audience: "出口制造企业、专精特新工厂、广交会及海外展会参展商。",
    action: "查看制造业出海方案",
    to: "/solutions.html#global",
    image: "/website/industry.webp",
  },
  {
    id: "operator",
    order: 1,
    en: "TELECOM TOKEN FINOPS",
    name: "运营商 AI 业务运营与成本治理解决方案",
    audience: "三大运营商集团、省级及地市级产品部门、政企 DICT 部门及渠道网格团队。",
    action: "查看运营商方案",
    to: "/solutions.html#operator",
    image: "/website/business.webp",
  },
  {
    id: "public",
    order: 2,
    en: "TRUSTED COMMUNICATIONS",
    name: "政企可信传播与品牌声誉管理解决方案",
    audience: "政企宣传部门、融媒体中心、央国企品牌宣传部门及党群工作部门。",
    action: "查看政企传播方案",
    to: "/solutions.html#public",
    image: "/website/acquisition.webp",
  },
];
</script>

<style scoped>
.industries {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: clamp(24px, 2.2vw, 54px);
  row-gap: clamp(14px, 1.8dvh, 24px);
}

.industry {
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  position: relative;
  min-width: 0;

  color: #0a203c;
  background: white;
}

.scene {
  position: relative;
  overflow: hidden;
  border-radius: 18px;
  background: #102540;
  height: clamp(150px, min(16cqi, 23dvh), 320px);
}

.scene img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scene span {
  position: absolute;
  inset: auto 0 0;
  padding: 52px 6% 18px;
  background: linear-gradient(transparent, #03142fd9);
  color: white;
  font: 600 clamp(12px, 1.1cqi, 15px)/1.5 var(--font-en);
  letter-spacing: .13em;
}

h3 {
  margin: .22em 0 0;
  font-size: clamp(17px, 1.7cqi, 32px);
  font-weight: 600;
  letter-spacing: -.02em;
  line-height: 1.4;
  text-wrap: balance;
}

p {
  margin: 0;
  font-size: var(--copy-size, 16px);
  line-height: 1.75
}

.audience {
  display: flex;
  gap: .6em;
  color: #233e60;
}

.audience svg {
  flex: none;
  color: #165dda;
  margin-top: .24em
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%)
}

a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: .4em;
  padding: 1em 0 .4em;
  border-top: 1px solid #d5e0ef;
  color: #165dda;
  font-weight: 600;
  font-size: var(--copy-size, 16px);
}

a::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 18px
}

a:focus-visible::after {
  outline: 2px solid currentColor;
  outline-offset: 6px
}

.industry:is(:hover, :focus-within) a {
  border-color: currentColor
}

@media (prefers-reduced-motion:no-preference) {
  .scene img {
    transition: transform .45s ease
  }

  a svg {
    transition: transform .28s ease
  }

  .industry:is(:hover, :focus-within) img {
    transform: scale(1.045)
  }

  .industry:is(:hover, :focus-within) a svg {
    transform: translateX(-6px)
  }
}

@media (min-width: 1001px) and (max-height: 820px) {
  .industries {
    row-gap: 10px
  }

  .scene {
    height: clamp(110px, 18dvh, 148px)
  }
}

@media (max-width: 1000px) {
  .industries {
    grid-template-columns: 1fr;
    row-gap: 40px
  }

  .industry {
    grid-row: auto;
    grid-template-rows: auto;
    gap: 14px
  }

  h3 {
    font-size: clamp(18px, 5.45cqi, 30px)
  }

  .scene {
    height: clamp(165px, 48cqi, 280px)
  }
}
</style>
