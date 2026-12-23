<template>
  <PageBanner id="tech-hero" class="tech-banner" label="TECHNOLOGY ARCHITECTURE" title="技术架构 Agentic OS 企业智能体平台"
    intro="Agentic OS 连接企业数据、模型与业务系统。以一次产品资料核验为例，查看智能体能访问哪些资料、结果由谁确认、调用费用如何核算。">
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
    <img class="tech-orbit" src="./orbit.svg" width="680" height="500" alt="智能中枢连接数据、模型和应用，统一管理权限、监测和成本" />
  </PageBanner>

  <ArchitectureBlock tag="SIX-LAYER REFERENCE ARCHITECTURE" title="六层分布式" hl="参考架构"
    desc="从统一接入到基础设施，六层架构各自承担明确职责。业务系统、智能体与底层资源通过标准接口协作。" mech-tag="CORE ENGINEERING" mech-title="六大核心" mech-hl="工程机制"
    mech-desc="从上下文构建、工具调用到权限审计与运行评估，六项工程机制贯穿智能体执行任务的全过程。" />

  <!-- 稳定可靠的技术底座 -->
  <section class="section section-dark grid-bg-dark">
    <div class="tech-horizon" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">TECHNICAL STRENGTH</div>
        <h2 class="sec-title">稳定可靠的<span class="hl">技术底座</span></h2>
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
    <PageContact title="技术驱动，增长可靠" desc="了解我们如何用生产级智能体工程——与技术团队讨论接口集成、权限审计和运行成本，为您的业务构建稳定可靠的增长基础设施。"
      primary-text="预约技术交流" primary-to="/contact.html#book" secondary-text="查看产品矩阵" secondary-to="/products.html" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";
import ArchitectureBlock from "../../layout/ArchitectureBlock.vue";
import "./horizon.css";

const numbers = [
  { value: "36", unit: "项", label: "标准化能力组件" },
  { value: "7+", label: "AI 引擎协议覆盖" },
  { value: "6", unit: "层", label: "分布式参考架构" },
  { value: "10", unit: "个", label: "核心功能子系统" },
];

const strengths = [
  { title: "安全稳定", text: "混合云部署、云防火墙、多地互备、服务治理、全方位监控，为业务保驾护航。" },
  { title: "极致体验", text: "BGP 网络、CDN 加速、单页面技术，让用户无论身处全球何处都获得流畅体验。" },
  { title: "智能高效", text: "大数据与人工智能技术，提供 BI 报表、智能客服、精准会员营销等能力。" },
  { title: "弹性伸缩", text: "容器化技术与自研智能编排系统，自动部署、秒级扩缩容，从容应对流量高峰。" },
];
</script>

<style scoped>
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
    grid-template-columns: 42% 58%;
    grid-template-rows: 1fr auto auto 1fr;
  }

  .tech-banner :deep(.page-banner-tag) {
    align-self: end;
  }

  .tech-orbit {
    grid-area: 1 / 2 / 5 / 3;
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
