<template>
  <section id="technology" class="technology" aria-labelledby="os-title">
    <div class="tech-wrap">
      <div class="os-intro reveal">
        <div class="sec-tag">AGENTIC OS</div>
        <h2 id="os-title">以自主创新的技术体系，支撑企业智能增长</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p>新熙将企业知识与现有业务系统连接起来，让多个 AI 智能体分工协作。企业可以明确 AI 能使用哪些资料、执行哪些任务，以及哪些关键操作需要人工确认。</p>
        <RouterLink to="/technology.html" class="os-link">
          了解技术架构
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </RouterLink>
        <RouterLink class="os-link" to="/contact.html?topic=technology#book">预约技术交流 →</RouterLink>
      </div>

      <table class="reveal" aria-label="技术能力与业务保障">
        <thead>
          <tr>
            <th scope="col">技术能力</th>
            <th scope="col">业务保障</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[ability, benefit] in capabilities" :key="ability">
            <th scope="row">{{ ability }}</th>
            <td>{{ benefit }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
const capabilities = [
  ["企业知识与品牌事实", "以经确认的产品资料、业务规则与专业经验为依据，保持内容准确一致。"],
  ["多智能体协同", "分工完成需求分析、内容创作与质量检查，让不同环节的工作成果相互衔接。"],
  ["业务系统集成", "连接企业已有的业务系统与数据，减少跨部门重复录入和信息遗漏。"],
  ["安全与可信治理", "通过权限管理、关键环节审批和操作记录，明确执行边界，保留核查依据。"],
];
</script>

<style scoped>
.technology {
  position: relative;
  isolation: isolate;
  color: white;
  background:
    radial-gradient(ellipse at 72% 44%, #103774 0%, #091f47 26%, transparent 58%),
    radial-gradient(ellipse at 16% 82%, #0c2a5c 0%, transparent 52%),
    #04132b;
}

/* 网格底纹 + 金色角标，沿用「深入行业场景」板块的装饰语言 */
.technology::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(to right, #8dbeff0f 1px, transparent 1px),
    linear-gradient(to bottom, #8dbeff0f 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 72% 82% at 50% 48%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 72% 82% at 50% 48%, #000 30%, transparent 100%);
}

.technology::after {
  content: "";
  position: absolute;
  inset: clamp(12px, 1.8vw, 26px);
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold)),
    linear-gradient(var(--brand-gold), var(--brand-gold));
  background-repeat: no-repeat;
  background-size: 18px 2px, 2px 18px, 18px 2px, 2px 18px, 18px 2px, 2px 18px, 18px 2px, 2px 18px;
  background-position:
    left top, left top,
    right top, right top,
    left bottom, left bottom,
    right bottom, right bottom;
  opacity: .35;
}

.tech-wrap {
  display: grid;
  grid-template-columns: var(--intro-columns);
  gap: var(--column-gap);
  align-items: center;
}

.os-intro p {
  color: #bfcee4;
  line-height: 1.9;
  font-size: var(--intro-size);
  max-width: 26em;
  margin: 0
}

.os-link {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  margin-top: clamp(28px, 5vh, 54px);
  border-bottom: 1px solid #80dcff;
  padding-bottom: 8px;
  color: #8ae5ff;
  font-size: 17px;
}

.os-link:hover {
  color: white
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  line-height: 1.75;
}

th,
td {
  padding: clamp(16px, 2.6vh, 32px) 0;
  border-bottom: 1px solid #ffffff30;
}

thead th {
  color: #8ae5ff;
  border-color: #8ae5ff80;
}

th:first-child {
  width: 32%;
  padding-right: 1em;
}

tbody th {
  font-size: clamp(17px, 1.2vw, 22px);
}

td {
  color: #d2e1f6;
  font-size: clamp(16px, 1vw, 19px);
}

.os-link+.os-link {
  margin-left: 22px;
}

@media (max-width: 960px) {
  .tech-wrap {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .os-intro p {
    max-width: none;
  }
}

@media (max-width: 560px) {
  .os-link {
    gap: 6px;
    font-size: 15px;
  }

  .os-link+.os-link {
    margin-left: 12px;
  }

  th:first-child {
    width: 34%;
  }

  tbody th,
  td {
    font-size: 15px;
  }
}
</style>
