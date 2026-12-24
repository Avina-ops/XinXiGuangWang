<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <SiteLogo />
          <p class="footer-brand-desc">广东新熙科技有限公司，一家 AI 驱动的营销科技公司，以 Agentic MarTech 为核心，为企业智慧经营与全域增长全面赋能。</p>
          <p class="footer-slogan">AI-Driven Marketing Technology · 让增长持续发生</p>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">产品中心</div>
          <RouterLink to="/products.html#cloud1">全域获客云</RouterLink>
          <RouterLink to="/geo.html">全栈GEO智擎</RouterLink>
          <RouterLink to="/products.html#cloud2">可信内容工场</RouterLink>
          <RouterLink to="/products.html#cloud3">数智经营云</RouterLink>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">解决方案</div>
          <RouterLink to="/solutions.html#global">制造业出海市场拓展</RouterLink>
          <RouterLink to="/solutions.html#operator">运营商生态</RouterLink>
          <RouterLink to="/solutions.html#public">政企可信传播</RouterLink>
          <RouterLink to="/solutions.html#industries">行业解决方案</RouterLink>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">关于我们</div>
          <RouterLink to="/about.html">公司简介</RouterLink>
          <RouterLink to="/technology.html">技术实力</RouterLink>
          <RouterLink to="/cases.html">客户案例</RouterLink>
          <RouterLink to="/news.html">新闻动态</RouterLink>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">联系我们</div>
          <RouterLink to="/contact.html#book">预约演示</RouterLink>
          <RouterLink to="/contact.html?topic=partner">商务合作</RouterLink>
          <RouterLink to="/contact.html">联系方式</RouterLink>
          <RouterLink to="/contact.html?topic=career">加入我们</RouterLink>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 广东新熙科技有限公司 版权所有</span>
        <span>AI 驱动的营销科技公司 · Agentic MarTech</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import SiteLogo from "./SiteLogo.vue";
</script>
