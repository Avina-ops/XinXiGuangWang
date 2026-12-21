<template>
  <PageBanner label="TECHNOLOGY ARCHITECTURE" title="技术架构" intro="异构云与原生共治理，以六层分布式参考架构 + 多纵治理体系，构建面向未来的生产级智能体工程基础设施。" />

  <ArchitectureBlock tag="SIX LAYER ARCHITECTURE" title="六层分布式" hl="参考架构"
    desc="从统一接入到基础设施，六层架构逐层解耦，配合贯穿全局的治理体系，支撑 71 项标准化原子能力稳定运行。"
    note="多纵治理体系贯穿全局：安全合规 · 可观测性 · 质量管理 · 成本控制 · DevOps · 数据治理" mech-tag="CORE ENGINEERING" mech-title="六大核心"
    mech-hl="工程机制" mech-desc="深度解构上下文工程、AI Foundry、权限合规、MCP/A2A、可观测性与智能中枢，构建生产级智能体工程代际跃迁。" />

  <!-- 稳定可靠的技术底座 -->
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">TECHNICAL STRENGTH</div>
        <h2 class="sec-title">稳定可靠的<span class="hl">技术底座</span></h2>
      </div>
      <div class="strength-nums reveal">
        <div v-for="item in numbers" :key="item.label" class="strength-num">
          <strong>{{ item.value }}</strong>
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

  <PageContact title="技术驱动，增长可靠" desc="了解我们如何用生产级智能体工程，为您的业务构建稳定可靠的增长基础设施。" primary-text="预约技术交流"
    primary-to="/contact.html#book" secondary-text="查看产品矩阵" secondary-to="/products.html" />
</template>

<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import ArchitectureBlock from "../../layout/ArchitectureBlock.vue";

const numbers = [
  { value: "36 项", label: "标准化原子能力" },
  { value: "7+", label: "AI 引擎协议覆盖" },
  { value: "3 层", label: "分布式参考架构" },
  { value: "10 个", label: "核心功能子系统" },
];

const strengths = [
  { title: "安全稳定", text: "混合云部署、云防火墙、多地互备、服务治理、全方位监控，为业务保驾护航。" },
  { title: "极致体验", text: "BGP 网络、CDN 加速、单页面技术，让用户无论身处全球何处都获得流畅体验。" },
  { title: "智能高效", text: "大数据与人工智能技术，提供 BI 报表、智能客服、精准会员营销等能力。" },
  { title: "弹性伸缩", text: "容器化技术与自研智能编排系统，自动部署、秒级扩缩容，从容应对流量高峰。" },
];
</script>

<style scoped>
.strength-nums {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 28px;
  text-align: center;
}

.strength-num strong {
  display: block;
  color: var(--cyan-bright);
  font: 800 clamp(28px, 3vw, 38px) / 1.2 var(--font-en);
}

.strength-num span {
  display: block;
  margin-top: 8px;
  color: var(--text-dim);
  font-size: 13px;
}

.strength-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.strength-card {
  padding: 24px 26px;
  border: 1px solid #ffffff20;
  border-radius: 14px;
  background: #101d3b;
}

.strength-card h3 {
  margin: 0 0 10px;
  color: #fff;
  font-size: 18px;
}

.strength-card p {
  margin: 0;
  color: var(--text-dim);
  font-size: 14px;
  line-height: 1.8;
}

@media (max-width: 760px) {
  .strength-nums {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .strength-grid {
    grid-template-columns: 1fr;
  }
}
</style>
