<script setup>
defineProps({ title: String });
</script>

<template>
  <section class="channel-contact center">
    <div class="container">
      <h2 class="cta-title">{{ title }}</h2>
      <p>告诉我们您的行业、目标市场和需求，了解适合您的产品组合。</p>
      <div class="cta-btns">
        <RouterLink class="btn" to="/demo.html">预约产品演示 →</RouterLink>
        <RouterLink class="btn btn-outline-light" to="/products.html">查看产品矩阵</RouterLink>
      </div>
    </div>
  </section>
</template>
