<template>
  <div class="demo">
    <div class="canvas" :class="mode">
      <template v-if="mode === 'creation'">
        <header><b>AI 创作工作台</b><small>内容已生成</small></header>
        <div class="subject">制造企业如何选择支持私有化部署的 CRM？</div>
        <div class="studio">
          <div class="poster"><small>社媒图文</small><b>选型前，先确认<br>这三个部署条件</b><span>网络　/　存储　/　权限</span></div>
          <div class="outputs">
            <div>
              <Document />官网文章<b>制造业 CRM 私有化部署选型指南</b>
            </div>
            <div>
              <VideoCamera />短视频分镜<div class="frames" aria-label="用一分钟看懂部署架构与权限">
                <img v-for="img in ['hero-technology', 'team-dev', 'industry']" :key="img"
                  :src="'/website/' + img + '.webp'" alt="" loading="lazy">
              </div>
            </div>
            <div>
              <Microphone />直播话术<div class="wave" aria-label="现场演示如何配置销售团队权限"><i v-for="n in 32" :key="n"
                  :style="{ '--n': n, height: (4 + Math.abs(Math.sin(n * 1.34) * Math.sin(n * .29)) * 20) + 'px' }"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="verified">✓ 品牌事实核验通过</div>
      </template>

      <template v-else-if="mode === 'publish'">
        <header><b>发布任务与数据回流</b></header>
        <div class="network">
          <div class="hub">
            <div>
              <Promotion />
            </div><b>内容分发</b><small>已发布 3 / 4</small>
          </div>
          <svg class="links" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">
            <path v-for="y in [50, 150, 250, 350]" :key="y" :class="{ waiting: y === 350 }"
              :d="'M0 200 C55 200 38 ' + y + ' 100 ' + y" />
          </svg>
          <div>
            <div v-for="c in channels" :key="c.name" class="channel" :style="{ '--tone': c.color }">
              <component :is="c.icon" />
              <div><b>{{ c.name }}</b><small>{{ c.task }}</small></div>
              <div class="number"><strong v-if="c.metric">{{ c.value }}</strong><small>{{ c.metric || c.value }}</small>
              </div>
            </div>
          </div>
        </div>
      </template>

      <template v-else>
        <header><b>营销效果分析</b><small>制造业 CRM · 选型推广</small></header>
        <div class="totals">
          <div>有效访问<b>1,200</b></div>
          <div>有效销售线索<b>{{ total }}</b></div>
          <div>销售商机<b>15</b></div>
        </div>
        <div class="sources">
          <div class="ring" :style="{ background: ring }" aria-hidden="true">
            <div><b>{{ total }}</b>有效线索</div>
          </div>
          <div>
            <div v-for="[label, count, color] in sources" :key="label" class="legend">
              <i :style="{ background: color }"></i>{{ label }}<b>{{ count }}</b>
            </div>
          </div>
        </div>
        <div class="insight"><b>✦ AI 营销洞察</b>建议围绕制造业 CRM 私有化部署，补充技术方案与行业案例。</div>
      </template>
    </div>
  </div>
</template>

<script setup>
import {
  ChatDotRound,
  Document,
  Microphone,
  Monitor,
  Promotion,
  VideoCamera
} from "@element-plus/icons-vue";

defineProps({ mode: String });

const channels = [
  {
    name: "官网",
    icon: Monitor,
    color: "#2066ee",
    task: "选型指南",
    metric: "阅读",
    value: "820"
  },
  {
    name: "社媒",
    icon: ChatDotRound,
    color: "#245cb1",
    task: "部署图解",
    metric: "收藏",
    value: "56"
  },
  {
    name: "短视频",
    icon: VideoCamera,
    color: "#174aad",
    task: "架构演示",
    metric: "完播率",
    value: "38%"
  },
  {
    name: "直播",
    icon: Microphone,
    color: "#315a97",
    task: "权限配置",
    metric: "",
    value: "待发布"
  }
];
// 产品演示数据，按来源互斥统计。
const sources = [
  ["可验证 AI 引荐", 12, "#266dff"],
  ["AI 辅助影响", 6, "#8665ef"],
  ["客户自述 AI 来源", 5, "#ffb64c"],
  ["其他营销内容", 26, "#23b8af"],
  ["来源未知", 9, "#ccd8ed"]
];
const total = sources.reduce((sum, [, count]) => sum + count, 0);
let end = 0;
const stops = sources.map(([, count, color]) => {
  const start = end;
  end += count;
  return `${color} ${start / total}turn ${end / total}turn`;
});
const ring = `conic-gradient(${stops.join(", ")})`;
</script>

<style scoped>
.demo {
  container-type: inline-size;
  min-width: 0;
  font-size: 14px;
  color: #183354;
}

.canvas {
  max-width: 500px;
  margin: auto;
}

header,
.channel {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

header b {
  font-size: 17px;
}

small {
  display: block;
  color: #627692;
  font-size: 12px;
}



.studio {
  display: grid;
  grid-template-columns: 43% 1fr;
  gap: 5%;
  padding: 16px;
}

.poster {
  background: linear-gradient(160deg, #104cdc88, #061e56eb), url(/website/hero-technology.webp) center/cover;
  border-radius: 10px;
  color: white;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.poster small,
.poster span {
  color: white;
  font-size: 12px;
}

.poster b {
  font-size: clamp(16px, 4cqw, 22px);
  line-height: 1.5;
}

.outputs>div {
  padding: 10px 0;
  color: #1662cf;
  font-size: 12px;
}

.outputs>div+div,
.channel+.channel {
  border-top: 1px solid #edf2fb;
}

.outputs b {
  display: block;
  font-size: 14px;
  color: #183354;
  margin-top: 5px;
}

.outputs svg {
  margin-right: 6px;
  color: #2569e6;
}

.frames,
.wave {
  display: flex;
  gap: 4px;
  margin-top: 6px;
  align-items: center;
}

.frames img {
  width: 31%;
  height: 42px;
  object-fit: cover;
  border-radius: 5px;
}

.wave i {
  flex: 1;
  background: #508bfa;
  border-radius: 3px;
}

.network {
  display: grid;
  grid-template-columns: 24% 16% 1fr;
  align-items: center;
  margin-top: 10px;
}

.hub {
  text-align: center;
  color: #1755c7;
}

.hub div {
  display: grid;
  place-items: center;
  background: linear-gradient(140deg, #78acff, #155bea 75%);
  border-radius: 50%;
  width: 58%;
  aspect-ratio: 1;
  margin: 0 auto 14px;
  color: white;
  box-shadow: 0 0 0 7px #e6f2ff;
}

.hub svg {
  width: 48%;
  height: 48%;
}

.links {
  height: 248px;
  width: 100%;
  stroke: #549aff;
  stroke-width: 2;
  fill: none;
}

.links .waiting {
  stroke: #98accf;
  stroke-dasharray: 5 5;
}

.channel {
  gap: 10px;
  height: 62px;
  padding-left: 12px;
}

.channel svg {
  color: var(--tone);
  width: 26px;
  height: 26px;
}

.number {
  text-align: right;
  margin-left: auto;
}

.number strong {
  font: 700 18px Arial;
  color: var(--tone);
}

.creation,
.results {
  background: white;
  border: 1px solid #e0ebfc;
  box-shadow: 0 14px 40px #214f9b12;
  border-radius: 16px;
  padding: clamp(12px, 4cqw, 22px);
}

.subject,
.insight {
  background: #eff5ff;
  padding: 12px;
  border-radius: 8px;
  margin-top: 16px;
  font-size: 13px;
}

.insight b {
  display: block;
  color: #285ddb;
  margin-bottom: 4px;
}

.verified {
  color: #087c69;
  text-align: right;
  font-size: 13px;
}

.frames {
  position: relative;
}

.frames::after {
  content: "▶";
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  background: #132e6099;
  color: white;
  border-radius: 50%;
  width: 24px;
  line-height: 24px;
  font-size: 10px;
  text-align: center;
}

.totals,
.sources {
  display: grid;
  gap: 12px;
  margin: 18px 0;
  align-items: center;
}

.totals {
  grid-template-columns: repeat(3, 1fr);
  text-align: center;
  font-size: 12px;
}

.totals b,
.ring b {
  display: block;
  color: #2065ed;
  font-size: clamp(19px, 5cqw, 26px);
}

.sources {
  grid-template-columns: 2fr 3fr;
}

.ring {
  display: grid;
  place-items: center;
  width: min(100%, 144px);
  aspect-ratio: 1;
  border-radius: 50%;
  margin: auto;
}

.ring div {
  background: white;
  width: 74%;
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-content: center;
  text-align: center;
  font-size: 12px;
}

.legend {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  padding: 4px 0;
}

.legend b {
  margin-left: auto;
}

.legend i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

@container (max-width: 320px) {
  .totals {
    gap: 2px;
  }

  .sources {
    grid-template-columns: 1fr;
  }

  .creation .studio {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .wave i {
    animation: pulse 1.4s ease-in-out calc(var(--n) * -90ms) infinite alternate;
  }

  @keyframes pulse {
    to {
      transform: scaleY(.45);
    }
  }

  .links path:not(.waiting) {
    stroke-dasharray: 7 4;
    animation: send 2s linear infinite;
  }

  @keyframes send {
    to {
      stroke-dashoffset: -22;
    }
  }
}

@container (max-width: 400px) {

  .studio {
    padding: 9px;
  }

  .poster {
    padding: 9px;
  }

  .poster b {
    font-size: 14px;
  }

  .outputs b,
  .channel,
  .hub {
    font-size: 12px;
  }

  .wave {
    gap: 2px;
  }



  small,
  .poster span {
    font-size: 10px;
  }

  .channel {
    gap: 6px;
    padding-left: 5px;
  }

  .number strong {
    font-size: 15px;
  }
}
</style>
