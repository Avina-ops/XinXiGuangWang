<template>
  <PageBanner id="tech-hero" class="tech-banner" label="TECHNOLOGY ARCHITECTURE" title="技术架构"
    intro="融合企业知识、AI 模型与业务系统，通过智能编排与全流程治理，让多个智能体协同执行复杂任务，关键决策由人把关。">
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

  <ArchitectureBlock tag="PLATFORM ARCHITECTURE" title="六层技术架构，" hl="构建企业智能化基石"
    desc="以模块化、开放式的技术架构，连接底层基础设施、企业知识与智能应用，为多模型协同、业务系统集成及企业级智能化应用提供统一的技术支撑。" mech-tag="CORE TECHNOLOGIES"
    mech-title="六大核心技术，" mech-hl="驱动智能体高效协同"
    mech-desc="融合上下文工程、知识增强、多智能体协同与开放系统集成技术，让 AI 理解企业知识、遵循业务规则，并在复杂业务场景中协同执行任务。" />

  <section class="section section-dark grid-bg-dark">
    <div class="tech-horizon" aria-hidden="true"></div>
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">DEPLOYMENT &amp; OPERATIONS</div>
        <h2 class="sec-title">灵活部署，稳定运行，<span class="hl">持续演进</span></h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="sec-desc">根据企业现有系统、数据管理要求与业务负载，评估适合的部署模式。具体部署方式与服务范围以项目方案为准。</p>
      </div>
      <div class="strength-grid deployments reveal" role="group" aria-label="部署模式">
        <article v-for="mode in deployments" :key="mode.title" class="strength">
          <small lang="en">{{ mode.en }}</small>
          <h3>{{ mode.title }}</h3>
          <p>{{ mode.text }}</p>
        </article>
      </div>
      <div class="strength-grid operations reveal" role="group" aria-label="运行保障">
        <article v-for="item in strengths" :key="item.title" class="strength">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <PageClosing>
    <PageContact eyebrow="TECHNICAL CONSULTATION" title="携手探索企业智能化新可能"
      desc="围绕企业知识管理、智能体应用、系统集成与部署需求，与专业技术团队深入交流，共同规划适合企业发展的智能化实施路径。" primary-text="预约技术交流"
      primary-to="/contact.html?topic=technology#book" secondary-text="查看行业解决方案" secondary-to="/solutions.html" />
  </PageClosing>
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageClosing from "../../layout/PageClosing.vue";
import PageContact from "../../layout/PageContact.vue";
import ArchitectureBlock from "../../layout/ArchitectureBlock.vue";
import "./horizon.css";

const deployments = [
  { title: "云端订阅", en: "SaaS", text: "通过云端订阅使用标准应用，适合希望快速启动业务、减少基础设施维护投入的团队。" },
  { title: "专属云部署", en: "VIRTUAL PRIVATE CLOUD", text: "在专属虚拟私有云（VPC）中配置网络与访问权限，适合有环境隔离和系统集成需求的企业。" },
  { title: "私有化部署", en: "PRIVATE DEPLOYMENT", text: "依托企业现有基础设施部署应用，适合对数据存放、内网接入和自主运维有明确要求的机构。" },
];

const strengths = [
  { title: "开放集成", text: "通过标准接口连接企业现有的 CRM、ERP 与 OA 系统，按授权范围共享数据与调用服务。" },
  { title: "运行监测", text: "关注系统运行状态，结合异常告警与任务恢复机制，及时定位问题，降低业务中断风险。" },
  { title: "弹性扩展", text: "根据业务规模和应用负载，灵活配置模型、算力及系统资源，适应业务高峰与长期增长。" },
  { title: "持续运维", text: "结合版本管理、运行反馈与技术支持，持续改进系统配置与应用表现。" },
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
    /* 用 transform 而非 translate，避免与首屏入场动画的 translate 位移冲突 */
    transform: translateX(clamp(6px, 1.2vw, 20px));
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

.strength-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(18px, 2vw, 36px);
  margin-top: clamp(20px, 3.5dvh, 42px);
  text-align: center;
  background: radial-gradient(ellipse 55% 48% at center, #287eff36, transparent);
}

.deployments {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.deployments small {
  display: block;
  margin-bottom: 6px;
  font: 600 13px/1.4 var(--font-en);
  letter-spacing: .1em;
  color: #efc982;
}

.operations {
  background: none;
}

.operations .strength::before {
  display: none;
}

.operations .strength h3 {
  font-size: clamp(19px, 1.55vw, 25px);
}

.strength {
  position: relative;
  padding: clamp(16px, 2.6dvh, 32px) 4%;
}

.strength::before,
.strength::after {
  content: "";
  position: absolute;
  pointer-events: none;
}

.strength::before {
  inset: 0 10% auto;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a4e4ff, transparent);
}

.strength::after {
  inset: auto 0 0;
  height: 4px;
  background: radial-gradient(circle, #9adaff 1px, transparent 2px) center / 10px 4px;
  filter: drop-shadow(0 0 4px #328aff);
  mask-image: linear-gradient(90deg, transparent, black, transparent);
}

.strength h3 {
  color: #c7edff;
  text-shadow: 0 0 28px #318aff66;
  font-size: clamp(24px, 2.3vw, 38px);
  line-height: 1.3;
  margin: 0 0 10px;
}

.strength p {
  margin: 0 auto;
  max-width: 21em;
  color: #dbebff;
  font-size: clamp(15px, 1vw, 17px);
  line-height: 1.85;
  text-wrap: pretty;
}

@media (max-width: 900px) {
  .deployments {
    grid-template-columns: 1fr;
  }

  .operations {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .strength-grid {
    grid-template-columns: 1fr;
  }
}
</style>
