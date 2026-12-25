<template>
  <PageBanner id="tech-hero" class="tech-banner" label="TECHNOLOGY ARCHITECTURE" title="技术架构"
    intro="连接企业知识、AI 模型与业务系统，构建可协同、可管理、可追溯的智能体平台，让关键决策可控、业务过程可查、执行结果可追溯。">
    <template #headline>Agentic OS<br>让 AI 深入企业核心业务</template>
    <template #backdrop>
      <svg class="tech-traces" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <g id="tech-corner">
            <path d="M0 232h62l96-96h127l36-36h187M0 246h70l96-96h72M0 175h42l70-70h96" />
            <path d="M13 360V282l110-110h70M342 0v61l-24 24H150" opacity=".5" />
            <g fill="#84deff" stroke="none">
              <circle cx="238" cy="150" r="3" />
              <circle cx="285" cy="136" r="3" />
              <circle cx="42" cy="175" r="2" />
              <circle cx="508" cy="100" r="2" />
            </g>
            <path d="M228 105h48m5 0h6m6 0h6M94 204v12m-6-6h12" stroke-width="2" />
          </g>
        </defs>
        <g fill="none" stroke="#57afff" stroke-opacity=".42">
          <use href="#tech-corner" />
          <use href="#tech-corner" transform="translate(1440 0) scale(-1 1)" />
          <use href="#tech-corner" transform="translate(0 800) scale(1 -1)" />
          <use href="#tech-corner" transform="translate(1440 800) scale(-1 -1)" />
        </g>
      </svg>
    </template>
    <div class="banner-actions">
      <RouterLink class="btn btn-lg btn-primary" to="#technology">探索技术架构</RouterLink>
      <RouterLink class="btn btn-lg btn-outline-light" to="/contact.html?topic=technology#book">预约技术交流</RouterLink>
    </div>
    <img class="tech-orbit" src="./orbit.svg" width="680" height="500" alt="Agentic OS 连接企业知识、模型调度与业务应用，统一管理安全、监测与成本" />
  </PageBanner>

  <ArchitectureBlock tag="SIX-LAYER REFERENCE ARCHITECTURE" title="六层架构，支撑" hl="企业智能化应用"
    desc="从底层资源、企业知识与系统接入，到模型调用、智能体协同与业务应用，各层分工协作，让不同业务共享数据与服务。" mech-tag="CORE ENGINEERING" mech-title="智能体核心"
    mech-hl="工程机制" mech-desc="将企业知识、业务规则与系统工具转化为智能体可调用、可协同执行的业务能力。" />

  <!-- 稳定可靠的技术底座 -->
  <section class="section section-dark grid-bg-dark">
    <div class="tech-horizon" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">TECHNICAL STRENGTH</div>
        <h2 class="sec-title">面向企业级应用的<span class="hl">部署与运行保障</span></h2>
        <p class="sec-desc">根据企业系统环境、数据管理与业务连续性要求，选择适合的部署方式与运行保障方案。</p>
      </div>
      <div class="strength-nums reveal">
        <div v-for="item in numbers" :key="item.label" class="strength-num">
          <strong>{{ item.value }}<small v-if="item.unit">{{ item.unit }}</small></strong>
          <span>{{ item.label }}</span>
        </div>
      </div>
      <div class="strength-grid">
        <article v-for="item in strengths" :key="item.title" class="strength-card reveal">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact eyebrow="TECHNICAL CONSULTATION" title="探索适合企业的智能化技术方案"
      desc="围绕系统集成、企业知识管理、智能体应用与部署需求，与新熙技术团队共同规划实施路径。" primary-text="预约技术交流"
      primary-to="/contact.html?topic=technology#book" secondary-text="查看行业解决方案" secondary-to="/solutions.html" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";
import ArchitectureBlock from "../../layout/ArchitectureBlock.vue";
import "./horizon.css";

const numbers = [
  { value: "6", unit: "层", label: "技术架构" },
  { value: "3", unit: "大", label: "业务云" },
  { value: "12", unit: "款", label: "标准产品" },
  { value: "71", unit: "项", label: "标准化能力清单（含规划项）" },
];

const strengths = [
  { title: "灵活部署", text: "根据数据边界和运维要求，评估云端订阅、专属虚拟私有云与私有化部署方案。" },
  { title: "开放集成", text: "通过标准接口对接现有 CRM、ERP 与 OA 系统，按授权范围共享信息与调用服务。" },
  { title: "稳定运行", text: "结合运行监测、异常告警与任务恢复机制，及时定位故障，降低业务中断风险。" },
  { title: "弹性扩展", text: "根据任务量与业务高峰调整模型、算力和应用资源，满足不同阶段的使用需求。" },
];
</script>

<style scoped>
.tech-banner :deep(.page-banner-title) {
  font-size: clamp(26px, 4vw, 60px);
  line-height: 1.3;
}

.tech-banner {
  background: radial-gradient(ellipse at 73% 55%, #193e74, transparent 53%),
    linear-gradient(145deg, #090f20, #122444);
}

.tech-traces,
.tech-banner::before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
  opacity: .5;
}

.tech-banner::before {
  content: "";
  background:
    radial-gradient(circle, #96eaff 1px, transparent 1.6px) 0 0 / 139px 113px,
    radial-gradient(circle, #77adff 1px, transparent 1.5px) 29px 37px / 91px 87px,
    radial-gradient(circle, #60adff66 1px, transparent 1.3px) 0 0 / 22px 22px;
  mask-image: radial-gradient(ellipse, transparent 45%, #000 95%);
}

.tech-orbit {
  display: block;
  width: 100%;
  height: auto;
  margin-top: 24px;
}

@media (min-width: 801px) {
  .tech-banner :deep(.container) {
    display: grid;
    grid-template-columns: 56% 44%;
    grid-template-rows: repeat(5, auto);
  }

  .tech-banner :deep(.page-banner-tag) {
    align-self: end;
  }

  .tech-orbit {
    grid-area: 1 / 2 / 6 / 3;
    align-self: center;
    margin: 0;
  }
}

@media (max-width: 800px) {
  .tech-traces {
    opacity: .24;
  }

  .tech-banner {
    background: radial-gradient(ellipse at 50% 75%, #193e74, transparent 54%), #0c1730;
    padding-bottom: 24px;
  }
}

.strength-nums,
.strength-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 1.5vw, 26px);
}

.strength-nums {
  margin: clamp(26px, 5dvh, 64px) 0 clamp(20px, 3dvh, 36px);
  text-align: center;
  background: radial-gradient(ellipse 55% 48% at center, #287eff36, transparent);
}

.strength-num {
  position: relative;
  padding-block: clamp(14px, 3dvh, 36px);
}

.strength-num::before,
.strength-card::before {
  content: "";
  position: absolute;
  inset: 0 10% auto;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a4e4ff, transparent);
}

.strength-num::after {
  content: "";
  display: block;
  margin-top: 18px;
  height: 4px;
  background: radial-gradient(circle, #9adaff 1px, transparent 2px) center / 10px 4px;
  filter: drop-shadow(0 0 4px #328aff);
  mask-image: linear-gradient(90deg, transparent, black, transparent);
}

.strength-num strong {
  display: block;
  color: #c7edff;
  text-shadow: 0 0 28px #318aff66;
  font: 700 clamp(48px, min(5vw, 8dvh), 92px)/1.1 "Segoe UI", sans-serif;
}

.strength-num small {
  margin-left: .25em;
  font-size: .42em;
}

.strength-num span {
  display: block;
  margin-top: 14px;
  color: #dbebff;
  font-size: clamp(16px, 1.15vw, 21px);
}

.strength-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: clamp(190px, 25dvh, 300px);
  padding: clamp(18px, 2vw, 36px);
  border: 1px solid #a6d4ff38;
  border-radius: 18px;
  background: linear-gradient(145deg, #85caff26, #3962af19 70%, #52beff14);
  backdrop-filter: blur(16px);
  box-shadow: inset 0 1px 12px #bceaff09, 0 16px 36px #02091d40;
}

.strength-card h3 {
  margin: 0 0 16px;
  color: white;
  font-size: clamp(21px, 1.5vw, 26px);
}

.strength-card p {
  margin: 0;
  color: #bfd3ef;
  font-size: clamp(15px, 1vw, 17px);
  line-height: 1.85;
}

@media (max-width: 900px) {

  .strength-nums,
  .strength-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr))
  }

  .strength-num strong {
    font-size: 40px
  }

  .strength-num span {
    font-size: 14px
  }
}

@media (max-width: 540px) {
  .strength-grid {
    grid-template-columns: 1fr
  }

  .strength-card {
    min-height: auto;
    padding: 24px
  }

  .strength-card h3 {
    margin-bottom: 8px
  }
}
</style>
