<template>
  <svg class="workflow" viewBox="0 0 600 432" role="img"
    aria-label="Agentic OS 连接豆包、DeepSeek、千问、ChatGPT、腾讯元宝等平台的搜索洞察与企业业务">
    <defs>
      <clipPath id="platform-disc">
        <circle r="25" />
      </clipPath>
      <radialGradient id="core-light">
        <stop stop-color="#268aff" stop-opacity=".48" />
        <stop offset="1" stop-color="#268aff" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="workflow-ring" x2="1" y2="1">
        <stop stop-color="#448df0" />
        <stop offset=".5" stop-color="#91e6ff" />
        <stop offset="1" stop-color="#448df0" />
      </linearGradient>
    </defs>
    <circle cx="300" cy="216" r="184" fill="url(#core-light)" stroke="url(#workflow-ring)" stroke-width="2" />
    <g v-for="({ task, dx, y }, i) in nodes" :key="task.name">
      <g :transform="`translate(${300 - dx} ${y})`">
        <circle r="25" fill="white" />
        <g clip-path="url(#platform-disc)">
          <image :href="`/original-assets/AiPlatformIcon/${platforms[i]}.png`" x="-25" y="-25" width="50" height="50"
            :transform="platforms[i] === 'TongYiQianWen' ? undefined : 'scale(.84)'" />
        </g>
      </g>
      <g :transform="`translate(${300 + dx} ${y})`">
        <circle r="25" fill="#143967" stroke="#78beff" />
        <path :d="task.icon" transform="scale(1.2) translate(-12 -12)" fill="none" stroke="#d4f1ff" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" />
      </g>
    </g>
    <text class="core" x="300" y="216" dominant-baseline="central">Agentic OS</text>
  </svg>
</template>

<script setup>
const platforms = ["DouBao", "Deepseek", "TongYiQianWen", "ChatGPT", "TengXunYuanBao"];
const tasks = [
  { name: "人员", icon: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0Z" },
  { name: "企业", icon: "M2 21h20M4 21V3h11v18m0-12h5v12M8 7h3m-3 4h3m-3 4h3m-2 6v-3" },
  { name: "文件", icon: "M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6" },
  { name: "沟通", icon: "M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-6 4v-4a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5" },
  { name: "数据分析", icon: "M3 3v18h18M8 16v-5m5 5V5m5 11V8" }
];
// 五个业务节点围绕中心沿圆弧均匀排布
const nodes = tasks.map((task, i) => {
  const angle = ((i - 2) * Math.PI) / tasks.length;
  return { task, dx: 184 * Math.cos(angle), y: 216 + 184 * Math.sin(angle) };
});
</script>

<style scoped>
.workflow {
  width: 100%;
  height: auto;
  min-width: 0;
  overflow: visible;
  pointer-events: none;
}

.core {
  text-anchor: middle;
  font: 700 36px Arial, sans-serif;
  text-shadow: 0 0 10px #04122d, 0 0 24px #04122d;
  fill: white;
}
</style>
