<template>
  <div class="demo">
    <div class="canvas" :class="mode">
      <template v-if="mode === 'creation'">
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
        <div class="paper plot">
          <header><b>优化复测</b><small>有效回答各 100 条</small></header>
          <svg class="slope" viewBox="0 0 420 198" role="img"
            aria-label="优化前后对比，品牌提及率从28%到46%，推荐率从15%到31%，官网引用率从8%到19%，信息准确率从82%到96%">
            <path d="M146 18V174 M282 18V174" stroke="#dae5f6" stroke-dasharray="4 4" />
            <g v-for="([name, before, after], i) in metrics" :key="name" :fill="colors[i]">
              <text x="2" :y="147 - before * 1.24 + offset[i]" fill="#354e72">{{ name }}</text>
              <text x="132" :y="147 - before * 1.24 + offset[i]" text-anchor="end">{{ before }}%</text>
              <line x1="146" :y1="142 - before * 1.24 + offset[i]" x2="282" :y2="142 - after * 1.24 + offset[i]"
                :stroke="colors[i]" stroke-width="2.5" />
              <circle cx="146" :cy="142 - before * 1.24 + offset[i]" r="4" />
              <circle cx="282" :cy="142 - after * 1.24 + offset[i]" r="4" />
              <text x="294" :y="147 - after * 1.24 + offset[i]" font-weight="bold">{{ after }}%</text>
              <text x="417" :y="147 - after * 1.24 + offset[i]" text-anchor="end">+{{ after - before }} 百分点</text>
            </g>
            <g fill="#6c809d" text-anchor="middle"><text x="146" y="192">优化前</text><text x="282" y="192">优化后</text></g>
          </svg>
        </div>
        <div class="paper paths">
          <b>来源归因</b>
          <div v-for="[icon, name, proof, result] in paths" :key="name" :title="proof">
            <component :is="icon" />{{ name }}<small>{{ result }}</small>
          </div>
        </div>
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
  Phone,
  Promotion,
  User,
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
const metrics = [
  ["品牌提及率", 28, 46],
  ["推荐率", 15, 31],
  ["官网引用率", 8, 19],
  ["信息准确率", 82, 96]
];
const offset = [0, 8, 23, 0];
const colors = ["#1564e8", "#234680", "#346aaa", "#365886"];
const paths = [
  [Document, "官网表单", "AI 引荐与留资记录关联", "可验证引荐"],
  [User, "销售咨询", "曾有 AI 访问记录", "辅助影响"],
  [Phone, "电话询盘", "缺少来源记录", "来源待确认"]
];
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

.paths {
  border-top: 1px solid #dae6f7;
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

.outputs svg,
.paths svg {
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

.plot {
  padding: 16px 20px 8px;
}

.slope {
  width: 100%;
  height: auto;
  display: block;
  margin-top: 6px;
  font-size: 13px;
}

.paths {
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 4px;
  margin: 12px auto 0;
  width: 94%;
  padding: 13px 6px;
  font-size: 13px;
  text-align: center;
}

.paths small {
  margin-top: 3px;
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

  .studio,
  .plot {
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

  .paths {
    width: 100%;
    font-size: 11px;
  }

  .paths svg {
    display: none;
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
