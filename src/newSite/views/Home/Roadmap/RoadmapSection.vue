<script setup>
const phases = [
  {
    phase: "PHASE 01 · 0-3 个月",
    title: "筑基与验证",
    desc: "完成 Buy / Assemble / Build 边界划定，搭建 Agentic OS 最小可用底座，选取 1-2 个高价值场景快速验证，跑通首个闭环。",
  },
  {
    phase: "PHASE 02 · 3-8 个月",
    title: "V1 版本交付与场景铺开",
    desc: "交付 V1 版本，开放全域获客云与可信内容工场核心能力，完成 3 大业务云主链路打通，形成可复制的行业打法。",
  },
  {
    phase: "PHASE 03 · 8-14 个月",
    title: "V2 版本与行业套件深化",
    desc: "交付 V2 版本，上线 3 大战略行业增强套件，完善 71 项原子能力与人机边界，构建数据飞轮与评测体系。",
  },
  {
    phase: "PHASE 04 · 14-18 个月",
    title: "规模化与生态共建",
    desc: "完成规模化复制与伙伴生态建设，沉淀行业最佳实践，形成自我演进的智能体运营体系，实现确定性增长。",
  },
];
</script>

<template>
  <section id="roadmap" class="section section-white roadmap-section">
    <div class="container">
      <div class="sec-head center roadmap-head">
        <div class="roadmap-tag">Delivery Roadmap</div>
        <h2 class="roadmap-title">18 个月 · <span class="hl">四阶段务实落地</span></h2>
        <p class="roadmap-desc">立足"存量业务运营 + 精准扩编 5 人"，制定 Buy / Assemble / Build 三分区边界，V1 → V2 双版本交付，四条防烂尾红线保障落地。</p>
      </div>
      <div class="roadmap">
        <span class="rm-line" aria-hidden="true"></span>
        <article v-for="(p, i) in phases" :key="p.phase" class="rm-item" :class="i % 2 === 0 ? 'is-right' : 'is-left'">
          <div class="rm-card">
            <div class="rm-phase">{{ p.phase }}</div>
            <h3 class="rm-title">{{ p.title }}</h3>
            <p class="rm-desc">{{ p.desc }}</p>
          </div>
          <span class="rm-dot" aria-hidden="true"></span>
        </article>
      </div>
    </div>
  </section>
</template>
