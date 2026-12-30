<script setup>
import { Monitor, Reading, ChatDotRound, Document, VideoCamera, CircleCheckFilled, TrendCharts, User, Trophy } from "@element-plus/icons-vue";
import { platformIcons } from "../../data/aiPlatforms";

defineProps({ mode: String });

const platforms = ["豆包", "DeepSeek", "通义千问", "Kimi", "ChatGPT", "Gemini"];
const sources = [[Monitor, "企业官网"], [Document, "技术文档"], [Reading, "行业媒体"], [ChatDotRound, "知识社区"]];
const priorities = ["产品选型指南", "竞品对比分析", "客户应用案例"];
// 演示数据沿用产品需求说明书第 31 章。
const pipeline = [[TrendCharts, "有效访问", "1,200"], [User, "有效线索", "58"], [Trophy, "销售商机", "15"]];
</script>

<template>
  <div class="feature-chart" :class="mode">
    <div v-if="mode === 'visibility'" class="trend">
      <div class="legend"><span>AI 提问</span><span>社媒讨论</span><small>近 7 天</small></div>
      <svg viewBox="0 0 320 78" preserveAspectRatio="none" role="img" aria-label="AI 提问与社媒讨论热度同步上升">
        <defs>
          <linearGradient id="geoTrendFill" x2="0" y2="1">
            <stop stop-color="#4d93ff" stop-opacity=".26"/><stop offset="1" stop-color="#4d93ff" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M4 12H316M4 40H316M4 68H316" stroke="#ccdaf1" stroke-dasharray="3 4"/>
        <path d="M4 57 56 37 108 45 160 25 212 31 264 15 316 8V78H4Z" fill="url(#geoTrendFill)"/>
        <g stroke-width="2.5" fill="none" stroke-linejoin="round">
          <path d="M4 57 56 37 108 45 160 25 212 31 264 15 316 8" stroke="#2366ed"/>
          <path d="M4 70 56 63 108 54 160 59 212 42 264 48 316 28" stroke="#16adad" stroke-dasharray="5 3"/>
        </g>
        <circle cx="316" cy="8" r="4" fill="#2366ed"/><circle cx="316" cy="28" r="4" fill="#16adad"/>
      </svg>
      <div class="platforms">
        <img v-for="name in platforms" :key="name" :src="platformIcons[name]" :alt="name" :title="name">
      </div>
    </div>

    <div v-else-if="mode === 'sources'" class="network">
      <svg viewBox="0 0 320 108" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 22C135 22 98 54 160 54S205 22 270 22M50 86C135 86 98 54 160 54S205 86 270 86" fill="none" stroke="#89baff" stroke-width="1.6"/>
      </svg>
      <span v-for="[icon,name] in sources" :key="name"><component :is="icon" />{{ name }}</span>
      <b><img :src="platformIcons.DeepSeek" alt="DeepSeek">AI 回答</b>
    </div>

    <div v-else-if="mode === 'knowledge'" class="facts">
      <div class="ring"><strong>96%</strong>信息准确率</div>
      <div>
        <div v-for="label in ['产品参数', '部署方式', '服务范围']" :key="label" class="check">
          <CircleCheckFilled/>{{ label }}
        </div>
      </div>
    </div>

    <div v-else-if="mode === 'questions'" class="tasks">
      <header><TrendCharts/>优化优先级</header>
      <div v-for="(task,i) in priorities" :key="task">
        <b>0{{ i+1 }}</b>{{ task }}<i :style="{width: [100,76,52][i]+'%'}"/>
      </div>
    </div>

    <div v-else-if="mode === 'creation'" class="studio">
      <div class="poster">社媒图文<b>企业选型指南</b></div>
      <div>
        <span><Document/>官网文章</span>
        <i></i><i></i>
        <span><VideoCamera/>视频脚本</span>
        <div class="frames">
          <img v-for="img in ['hero-technology','team-dev','industry']" :key="img" :src="'/website/'+img+'.webp'" loading="lazy" alt="">
        </div>
      </div>
    </div>

    <div v-else-if="mode === 'results'" class="pipeline">
      <div v-for="[icon,label,count] in pipeline" :key="label">
        <component :is="icon" aria-hidden="true"/><strong>{{ count }}</strong>{{ label }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.feature-chart {
  width: min(100%, 364px);
  justify-self: center;
  align-self: center;
  container-type: inline-size;
  background: linear-gradient(125deg,#f6faff,#edf4ff);
  border: 1px solid #e6efff;
  border-radius: 14px;
  color: #365077;
}
.feature-chart > div {
  margin: 0 auto;
  width: 88%;
  height: clamp(116px, 39cqw, 140px);
  font-size: clamp(11px, 3.6cqw, 13px);
  display: grid;
  align-content: center;
}
.legend, .check, .studio span, .frames, .tasks > div {
  display: flex;
  align-items: center;
  gap: 6px;
}
.legend { gap: 16px; margin-bottom: 6px; }
.legend span::before {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2366ed;
  margin-right: 5px;
}
.legend span + span::before { background: #16adad; }
.legend small { margin-left: auto; color: #647896; font-size: inherit; }
.trend svg { width: 100%; height: 16cqw; }
.platforms {
  display: flex;
  justify-content: center;
  gap: 4cqw;
  margin-top: 6px;
}
.platforms img {
  width: clamp(21px, 7cqw, 25px);
  aspect-ratio: 1;
  object-fit: contain;
  padding: 3px;
  background: white;
  border-radius: 7px;
  box-shadow: 0 2px 6px #2366ed14;
}
.feature-chart .network {
  position: relative;
  grid-template-columns: 1fr 1fr;
  justify-items: start;
  align-items: center;
  align-content: stretch;
}
.network > svg { position: absolute; width: 100%; height: 100%; }
.network span, .network b, .pipeline > div {
  position: relative;
  background: white;
  box-shadow: 0 4px 12px #2366ed10;
  border-radius: 10px;
  padding: 5px 3cqw;
}
.network span {
  display: grid;
  justify-items: center;
  gap: 3px;
  min-width: 24cqw;
}
.network span svg {
  width: 24px;
  height: 24px;
  padding: 4px;
  color: white;
  background: linear-gradient(135deg,#62b7ff,#2863ff);
  border-radius: 8px;
}
.network span:nth-of-type(2) svg { background: linear-gradient(135deg,#b590ff,#784be9); }
.network span:nth-of-type(3) svg { background: linear-gradient(135deg,#ffbb57,#ff685a); }
.network span:nth-of-type(4) svg { background: linear-gradient(135deg,#ff9bbb,#e95193); }
.network span:nth-of-type(even) { justify-self: end; }
.network b {
  position: absolute;
  place-self: center;
  text-align: center;
  color: #165bcd;
  border: 1px solid #b5d4ff;
}
.network img { width: 24px; display: block; margin: auto; }
.facts, .studio { grid-template-columns: 42% 44%; justify-content: center; align-items: center; gap: 6%; }
.ring {
  width: min(36cqw, 104px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(closest-side,white 83%,transparent 85%),conic-gradient(#465ef5,#a581fc 96%,#dae7fc 96%);
  display: grid;
  place-content: center;
  text-align: center;
  font-size: clamp(10px,3.2cqw,12px);
}
strong { color: #195ecd; font: 700 clamp(17px,6cqw,23px)/1.25 Arial,sans-serif; }
.facts > div:last-child {
  padding: 6px 3cqw;
  background: white;
  border-radius: 12px;
  box-shadow: 0 6px 18px #5933bb12;
}
.check { padding: 4px 0; }
.check:nth-child(2) svg { color: #7864f4; }
.check:nth-child(3) svg { color: #f69b36; }
.check svg { color: #12abab; }
.tasks { gap: 6px; }
.tasks header { display: flex; gap: 6px; align-items: center; font-weight: 600; color: #384c7c; }
.tasks b { color: white; border-radius: 5px; text-align: center; background: var(--accent); }
.tasks > div {
  --accent: #436ffa;
  display: grid;
  grid-template-columns: 10% 41% 1fr;
  padding: 4px 3%;
  background: white;
  border-radius: 7px;
  box-shadow: 0 2px 9px #293f8d0a;
}
.tasks > div:nth-of-type(2) { --accent: #9465e9; }
.tasks > div:nth-of-type(3) { --accent: #ff8761; }
.tasks i { height: 7px; border-radius: 6px; background: linear-gradient(90deg,color-mix(in srgb,var(--accent) 42%, white),var(--accent)); }
.poster {
  height: 108px;
  border-radius: 8px;
  padding: 10px 7px;
  color: white;
  background: linear-gradient(155deg,#4b258dd9,#b5479211),url(/website/team-content.webp) center/cover;
}
.poster b { display: block; margin-top: 8px; font-size: 4.3cqw; }
.studio svg, .pipeline svg { color: #306fec; }
.studio i { display: block; height: 4px; background: #ccdffc; margin: 5px 0; border-radius: 3px; }
.studio i + i { width: 74%; margin-bottom: 10px; }
.frames { gap: 3px; margin-top: 4px; }
.frames img { width: 31%; aspect-ratio: 1.65; object-fit: cover; border-radius: 3px; }
.pipeline { grid-template-columns: repeat(3,1fr); gap: 7cqw; }
.pipeline > div { display: grid; justify-items: center; padding: 10px 0; gap: 3px; }
.pipeline > div + div::before { content: "→"; position: absolute; right: 100%; width: 7cqw; text-align: center; top: 35%; color: #5289e9; font-size: 5cqw; }
.pipeline svg { width: 20px; height: 20px; }

.feature-chart.sources {
  width: min(100%, 412px);
  background: radial-gradient(ellipse at center,#d6e7ff,transparent 64%),linear-gradient(135deg,#f2f7ff,#f7f5ff);
}
.feature-chart .network { height: 174px; }
.network b { padding: 10px 3cqw; box-shadow: 0 6px 24px #436ffa24; }
.network img { width: 32px; }
.knowledge { background: linear-gradient(125deg,#f2f6ff,#f5efff); }
.feature-chart .facts { height: 148px; }
.questions { background: linear-gradient(145deg,#f0f6ff,#f8f3ff); }
.feature-chart .tasks { height: 148px; }
.creation { background: linear-gradient(125deg,#fff4f5,#f3f1ff); }
.poster { box-shadow: 0 5px 12px #55246525; transform: rotate(-3deg); }
.studio span:nth-of-type(2) svg { color: #ed6085; }
.studio i { background: #ded7f9; }
.pipeline > div:nth-child(2) :is(svg,strong) { color: #7956e7; }
.pipeline > div:last-child :is(svg,strong) { color: #e97935; }
</style>
