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
  const x = [181, 153, 174, 147, 194][i];
  const bend = [123, 177, 239, 286, 328][i];
  const end = 220 + i * 10;
  return { task, y, x, bend, path: `M76 ${y} L${x} ${bend} L${end} 244` };
});

// Expand the grid toward the viewer, staggering adjacent rows.
const rows = [38, 52, 71, 98, 135, 186, 254, 347, 478].map((y, row) => {
  const step = 44 + y * .38;
  return Array.from({ length: 25 }, (_, col) => [
    300 + (col - 12 + (row % 2) * .5) * step,
    y + Math.sin(col * 4 + row) * step * .13,
  ]);
});
const mesh = rows.slice(1).map((row, i) => ({
  lines: row.slice(1).map((point, j) =>
    `M${row[j]}L${point}L${rows[i][j + 1]}M${point}L${rows[i][j + (i % 2 ? 0 : 2)] || rows[i][j + 1]}`
  ).join(''),
  lights: row.filter(([x], j) => x > -200 && x < 800 && (j + i) % 3 === 0),
}));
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
      <radialGradient id="network-fade">
        <stop offset=".32" stop-color="white" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </radialGradient>
      <mask id="network-mask" maskUnits="userSpaceOnUse" x="-300" y="0" width="1200" height="460">
        <ellipse cx="300" cy="230" rx="600" ry="230" fill="url(#network-fade)" />
      </mask>
      <radialGradient id="spark-light">
        <stop stop-color="white" />
        <stop offset=".15" stop-color="#76dfff" />
        <stop offset=".42" stop-color="#298bff" stop-opacity=".54" />
        <stop offset="1" stop-color="#167aff" stop-opacity="0" />
      </radialGradient>
      <g id="workflow-spark">
        <circle r="13" fill="url(#spark-light)" />
        <ellipse rx="19" ry="1.4" fill="url(#spark-light)" />
        <circle r="1.45" fill="white" />
      </g>
    </defs>
    <g mask="url(#network-mask)">
      <g v-for="({ lines, lights }, i) in mesh" :key="i" :opacity="i < 3 ? .32 : .68">
        <path :d="lines" fill="none" stroke="#3989ff" stroke-opacity=".48" :stroke-width=".45 + i ** 3 * .006" />
        <use v-for="([x, y], j) in lights" :key="j" href="#workflow-spark"
          :transform="`translate(${x} ${y}) scale(${.24 + i * .1})`" />
      </g>
    </g>
    <circle cx="300" cy="216" r="155" fill="url(#core-light)" />
    <g v-for="({ task, y, path, x, bend }, i) in tracks" :key="task.name">
      <g v-for="side in [1, -1]" :key="side" fill="none"
        :transform="side === 1 ? undefined : 'translate(600 0) scale(-1 1)'">
        <path :d="path" stroke="#67baff" stroke-opacity=".84" stroke-width=".95" />
        <use href="#workflow-spark" :x="x" :y="bend" />
        <path v-if="i % 2 === 0" class="pulse" :d="path" pathLength="100" stroke="#9aeaff" stroke-width="2"
          stroke-linecap="round" :style="{ animationDelay: -i * .64 + 's' }" />
      </g>
      <g :transform="`translate(52 ${y})`">
        <circle r="25" fill="white" />
        <g clip-path="url(#platform-disc)">
          <image :href="'/original-assets/AiPlatformIcon/' + platforms[i] + '.png'" x="-25" y="-25" width="50" height="50"
            :transform="platforms[i] === 'TongYiQianWen' ? undefined : 'scale(.84)'" />
        </g>
      </g>
      <g :transform="`translate(548 ${y})`">
        <circle r="25" fill="#143967" stroke="#78beff" />
        <path :d="task.icon" transform="scale(1.2) translate(-12 -12)" fill="none" stroke="#d4f1ff" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" />
      </g>
    </g>
    <path d="M220 244H380" stroke="#97dfff" />
    <use v-for="x in [220, 260, 300, 340, 380]" :key="x" href="#workflow-spark" :x="x" y="244" />
    <text class="core" x="300" y="219">Agentic OS</text>
  </svg>
</template>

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
