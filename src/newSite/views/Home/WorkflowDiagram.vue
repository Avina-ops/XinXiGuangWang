<script setup>
const platforms = ["DouBao", "Deepseek", "TongYiQianWen", "ChatGPT", "TengXunYuanBao"];
const tasks = [
  { name: "人员", icon: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0Z" },
  { name: "企业", icon: "M2 21h20M4 21V3h11v18m0-12h5v12M8 7h3m-3 4h3m-3 4h3m-2 6v-3" },
  { name: "文件", icon: "M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6" },
  { name: "沟通", icon: "M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-6 4v-4a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5" },
  { name: "数据分析", icon: "M3 3v18h18M8 16v-5m5 5V5m5 11V8" },
];
const tracks = tasks.map((task, i) => {
  const y = 48 + i * 84;
  const end = 216 + (i - 2) * 12;
  return { task, y, path: `M76 ${y} C178 ${y} 156 ${end} 248 ${end}` };
});
</script>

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
    </defs>
    <circle cx="300" cy="216" r="155" fill="url(#core-light)" />
    <g v-for="({ task, y, path }, i) in tracks" :key="task.name">
      <g v-for="side in [1, -1]" :key="side" fill="none"
        :transform="side === 1 ? undefined : 'translate(600 0) scale(-1 1)'">
        <path :d="path" stroke="#659cdb" stroke-opacity=".65" stroke-width="1.5" />
        <path v-if="i % 2 === 0" class="pulse" :d="path" pathLength="100" stroke="#9aeaff" stroke-width="2"
          stroke-linecap="round" :style="{ animationDelay: -i * .64 + 's' }" />
      </g>
      <g :transform="`translate(52 ${y})`">
        <circle r="25" fill="white" />
        <g clip-path="url(#platform-disc)">
          <image :href="'/AiPlatformIcon/' + platforms[i] + '.png'" x="-25" y="-25" width="50" height="50"
            :transform="platforms[i] === 'TongYiQianWen' ? undefined : 'scale(.84)'" />
        </g>
      </g>
      <g :transform="`translate(548 ${y})`">
        <circle r="25" fill="#143967" stroke="#78beff" />
        <path :d="task.icon" transform="scale(1.2) translate(-12 -12)" fill="none" stroke="#d4f1ff" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" />
      </g>
    </g>
    <rect x="208" y="167" width="184" height="98" rx="22" fill="#0e2952" stroke="#72baff" />
    <text class="core" x="300" y="225">Agentic OS</text>
  </svg>
</template>

<style scoped>
.workflow {
  width: 100%;
  height: auto;
  min-width: 0;
}

text {
  text-anchor: middle;
  fill: #e3efff;
  font-size: 19px;
}

.core {
  font: 700 26px Arial, sans-serif;
  font-weight: 700;
  fill: white;
}

@media (prefers-reduced-motion: no-preference) {
  .pulse {
    stroke-dasharray: 5 95;
    animation: travel 4s linear infinite;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse {
    display: none;
  }
}

@keyframes travel {
  to {
    stroke-dashoffset: -100;
  }
}
</style>
