<template>
  <div class="stats">
    <div v-for="[label,before,after] in values" :key="label">
      {{ label }}<b>{{ results ? after : before }}%</b>
      <span v-if="results">优化前 {{ before }}%</span>
    </div>
  </div>
  <svg v-if="!results" viewBox="0 0 480 210" role="img" aria-label="品牌在信息准确率上表现较好，官网引用率偏低">
    <g transform="translate(240 104)">
      <polygon v-for="r in [20,40,60,80]" :key="r" :points="points([r,r,r,r])" fill="none" stroke="#c6dafa"/>
      <path d="M-80 0H80M0 -80V80" stroke="#b2caed" stroke-dasharray="4 4"/>
      <polygon :points="points(values.map(v=>v[1]*0.8))" fill="#297cff44" stroke="#256bfa" stroke-width="2"/>
      <g text-anchor="middle" font-size="13" fill="#3a577c">
        <text y="-90">品牌自然提及率</text><text x="128" y="4">主动推荐率</text>
        <text y="101">官网引用率</text><text x="-130" y="4">信息准确率</text>
      </g>
    </g>
  </svg>
</template>
<script setup>
defineProps({ results: Boolean });
const values = [["品牌自然提及率",24,48],["主动推荐率",16,32],["官网引用率",8,21],["信息准确率",81,96]];
const points = ([a,b,c,d]) => `0,-${a} ${b},0 0,${c} -${d},0`;
</script>
<style scoped>
svg { width:100%; max-height:220px; display:block }
</style>
