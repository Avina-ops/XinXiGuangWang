<script setup>
import { UserFilled, VideoPlay, Search, Calendar, CircleCheckFilled } from "@element-plus/icons-vue";
defineProps({ product: Object, preview: Object });
</script>

<template>
  <div class="mock" :class="'view-'+product.icon" :aria-label="product.position+'示例'" role="group">
    <div class="window">
      <header><b>{{ product.position }}</b><small>展示示例</small></header>
      <div v-if="product.icon==='01'" class="site">
        <div>GLOBAL <b>EN　DE　FR　中文</b></div>
        <strong>Industrial Solutions</strong>
        <span>在线询价　→</span>
      </div>
      <div v-else-if="product.icon==='07'" class="metrics">
        <div v-for="(entry,i) in preview.rows.slice(0,3)" :key="entry">
          <strong :style="{ '--amt':entry.split('|')[1], '--c':['#287afb','#11b4ac','#8654ed'][i] }">{{ entry.split('|')[1] }}</strong>
          {{ entry.split('|')[0] }}
        </div>
      </div>
      <div v-else class="body">
        <div v-if="product.icon==='02'" class="person"><UserFilled/> 展会名片 <small>已访问</small></div>
        <div v-if="product.icon==='03'" class="search"><Search/>不锈钢离心泵 <small>采购搜索</small></div>
        <div v-for="(entry,i) in preview.rows" :key="entry" class="row">
          <VideoPlay v-if="product.icon==='04'"/><Calendar v-if="product.icon==='05'"/>
          {{ entry.split('|')[0] }}
          <i v-if="product.icon==='04'" :style="{width:[40,23,14,5][i]+'%'}"/>
          <b :class="{waiting:entry.endsWith('待发布')}">{{ entry.split('|')[1] }}</b>
        </div>
      </div>
    </div>
    <div class="result"><small>{{ preview.badge }}</small><b><CircleCheckFilled/>{{ preview.value }}</b></div>
  </div>
</template>

<style scoped>
.mock{position:relative;container-type:inline-size;aspect-ratio:1.55;width:100%;color:#284775}
.window,.result{position:absolute;background:white;box-shadow:0 3cqw 7cqw #17347520,0 0 0 .8cqw #ffffff70;border-radius:2.6cqw;font-size:2.65cqw;line-height:1.45;overflow:hidden}
.window{inset:5% 8% 10% 7%}
header,.row,.person,.search,.metrics,.result b{display:flex;align-items:center;gap:1.5cqw}
header,.person,.search{background:#ecf5ff;color:#176be3;padding:2cqw 4cqw}
header,.row{justify-content:space-between}
small{font-size:2.25cqw}
svg{width:3.5cqw;height:3.5cqw;color:#257afa}
.body{padding:2cqw 4cqw}
.person,.search{border-radius:2cqw;padding:1cqw 2cqw}
.person svg{width:5cqw;height:5cqw}
.person small,.search small{margin-left:auto}
.row{border-bottom:1px solid #eef3fa;height:7.7cqw}
.view-04 .row,.view-05 .row{height:9.3cqw}
.row b{margin-left:auto;color:#2176e6}
.view-05 .row b{color:#009c83}
.view-05 .row .waiting{color:#ec881e}
.row i{height:1.8cqw;background:linear-gradient(90deg,#78c2ff,#496aff);border-radius:2cqw}
.site{margin:3cqw;height:36cqw;padding:3cqw;color:white;border-radius:1.6cqw;background:linear-gradient(90deg,#092953cf,transparent),url(/website/global.webp) center/cover}
.site b{float:right;font-weight:400;font-size:2cqw}
.site strong{display:block;margin:6cqw 0 4cqw;font-size:4cqw}
.site span{background:#1875fa;padding:1cqw 2cqw;border-radius:1cqw;font-size:2cqw}
.metrics{justify-content:space-evenly;text-align:center;height:40cqw}
.metrics strong{display:grid;place-items:center;width:19cqw;aspect-ratio:1;margin-bottom:2cqw;color:var(--c);font-size:4cqw;border-radius:50%;background:radial-gradient(white 54%,transparent 55%),conic-gradient(var(--c) var(--amt),#ecf3ff 0)}
.result{bottom:3%;right:1%;padding:2cqw 3cqw}
.result b{color:#116bf5;margin-top:.6cqw;font-size:3cqw}
.result svg{color:#0cae96}
</style>
