<template>
  <div class="suite-grid">
    <div class="suite-card suite-a reveal">
      <div class="suite-label">SUITE A · {{ chineseLabels ? "运营商生态" : "OPERATOR" }}</div>
      <h3 class="suite-title">运营商 Token FinOps<br>与渠道赋能</h3>
      <p class="suite-desc">按行业应用计量 Token 用量，依据 FOCUS v1.5 规范归集成本，并与运营商 BSS 系统对账，让每笔模型调用费用可追溯。</p>
      <div class="suite-audience"><strong>适用对象</strong>三大运营商集团 / 省地市产品部、政企 DICT 部、渠道网格</div>
    </div>
    <div class="suite-card suite-b reveal reveal-delay-1">
      <div class="suite-label">SUITE B · {{ chineseLabels ? "出海与展会" : "GLOBAL" }}</div>
      <h3 class="suite-title">出海制造与广交会<br>{{ chineseLabels ? "（展会）" : "" }}GTM 增强包</h3>
      <p class="suite-desc">将产品规格书转化为覆盖 14+ 语种的海外营销内容，通过 GEO 优化拓展品牌曝光，衔接展中扫码获客与展后询盘跟进。</p>
      <div class="suite-audience"><strong>适用对象</strong>出口制造企业、专精特新工厂、广交会 / 海外参展商</div>
    </div>
    <div class="suite-card suite-c reveal reveal-delay-2">
      <div class="suite-label">SUITE C · {{ chineseLabels ? "政企传播" : "GOVERNMENT" }}</div>
      <h3 class="suite-title">政企 / 央国企可信传播<br>与品牌声誉治理包</h3>
      <p class="suite-desc">围绕同一份政策原文，面向不同受众生成解读稿件，保留审核记录，并跟踪发布后的舆情变化。</p>
      <div class="suite-audience"><strong>适用对象</strong>政企宣传部、融媒体中心、央国企品宣 / 党群部</div>
    </div>
  </div>
</template>

<script setup>
defineProps({ chineseLabels: Boolean });
</script>
