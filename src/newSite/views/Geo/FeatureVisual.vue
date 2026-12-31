<template>
  <div ref="chart" class="feature-chart" :class="[mode, { entered }]">
    <div v-if="mode === 'visibility'" class="trend pane">
      <div class="legend">
        <span>AI 提问</span><span>社媒讨论</span><small>近 7 天</small>
      </div>
      <svg viewBox="0 0 320 78" preserveAspectRatio="none" role="img" aria-label="AI 提问与社媒讨论热度同步上升">
        <defs>
          <linearGradient id="geoTrendFill" x2="0" y2="1">
            <stop stop-color="#4d93ff" stop-opacity=".26" />
            <stop offset="1" stop-color="#4d93ff" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d="M4 12H316M4 40H316M4 68H316" stroke="#ccdaf1" stroke-dasharray="3 4" />
        <path d="M6 60 C32 60 35 36 60 36 S91 48 110 43 S144 15 168 23 S203 38 230 26 S273 20 312 8V78H6Z"
          fill="url(#geoTrendFill)" />
        <g stroke-width="2.5" fill="none" stroke-linejoin="round">
          <path d="M6 60 C32 60 35 36 60 36 S91 48 110 43 S144 15 168 23 S203 38 230 26 S273 20 312 8"
            stroke="#2366ed" />
          <path d="M6 71 C46 69 64 50 95 54 S145 66 173 52 S211 38 233 44 S273 45 312 30" stroke="#16adad"
            stroke-dasharray="5 3" />
        </g>
        <g stroke-width="7" stroke-opacity=".18" paint-order="stroke">
          <circle cx="312" cy="8" r="4" stroke="#2366ed" fill="#2366ed" />
          <circle cx="312" cy="30" r="4" stroke="#16adad" fill="#16adad" />
        </g>
      </svg>
      <div class="growth pane">热门需求增长 · 示例<b>↑ 32.6%</b></div>
      <div class="platforms">
        <img v-for="name in platforms" :key="name" :src="platformIcons[name]" :alt="name" :title="name" />
      </div>
    </div>

    <template v-else-if="mode === 'sources'">
      <div class="answer pane">
        <header><img :src="platformIcons.DeepSeek" alt="DeepSeek" />AI 回答快照</header>
        <p>企业版支持<mark>私有化部署</mark><sup>[1]</sup></p>
        <p>支持配置数据访问权限<sup>[2]</sup></p>
        <i class="line"></i><i class="line"></i>
      </div>
      <svg class="links" viewBox="0 0 100 50" aria-hidden="true">
        <path d="M45 15 H50 Q54 15 54 19 V26 Q54 28 58 28 M45 23 H47 Q50 23 50 26 V33 Q50 35 58 35" fill="none"
          stroke="var(--accent)" stroke-width=".45" stroke-dasharray="1.2 1" />
      </svg>
      <div class="citation pane">
        <header>
          <Link />引用来源
        </header>
        <span>
          <Monitor />企业官网
          <CircleCheckFilled />
        </span>
        <span>
          <Document />部署指南
          <CircleCheckFilled />
        </span>
        <div class="status">✓ 来源可追溯</div>
      </div>
    </template>

    <template v-else-if="mode === 'knowledge'">
      <div class="library pane">
        <header>
          <FolderOpened />品牌事实库
        </header>
        <span v-for="[name, icon] in facts" :key="name">
          <component :is="icon" />{{ name }}
          <CircleCheckFilled />
        </span>
      </div>
      <div class="verified pane">
        <strong>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="factRing" x2="1" y2="1">
                <stop stop-color="#326aff" />
                <stop offset="1" stop-color="#ae75ff" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="none" stroke="#eeeafe" stroke-width="9" />
            <circle class="progress" cx="50" cy="50" r="44" fill="none" stroke="url(#factRing)" stroke-width="9"
              stroke-linecap="round" pathLength="100" stroke-dasharray="96 100" />
          </svg>
          96%
        </strong>
        信息准确率 · 示例
      </div>
      <div class="status pane">✓ 品牌信息已核验</div>
    </template>

    <template v-else-if="mode === 'questions'">
      <div class="plan pane">
        <header>
          <MagicStick />AI 优化任务
        </header>
        <div class="completion">本周任务进度<small>示例</small><b>75%</b></div>
        <div class="track"></div>
        <span v-for="(task, i) in tasks" :key="task">
          <i></i>{{ task }}<small>{{ ['优先', '待发布', '待完善'][i] }}</small>
        </span>
      </div>
      <div class="calendar pane">
        <header>
          <Clock />本周计划
        </header>
        <div class="days">
          <div v-for="(day, i) in '一二三四五六日'" :key="day">
            {{ day }}<b>{{ i + 2 }}</b>
          </div>
        </div>
      </div>
    </template>

    <template v-else-if="mode === 'creation'">
      <div class="poster pane">产品资料<b>企业选型指南</b></div>
      <div class="spark" aria-hidden="true">✦</div>
      <div class="output pane">
        <header>
          <Document />官网文章
        </header>
        <div>企业选型的三个关键指标</div>
      </div>
      <div class="output social pane">
        <header>
          <Picture />社媒图文
        </header>
        <div>一图看懂部署方式</div>
        <img src="/website/team-dev.webp" loading="lazy" alt="" />
      </div>
      <div class="output script pane">
        <header>
          <VideoPlay />短视频脚本
        </header>
        <div>00:03　产品功能演示</div>
      </div>
      <div class="status pane">✓ 已生成 3 种内容</div>
    </template>

    <template v-else-if="mode === 'results'">
      <div class="leads pane">
        <header>
          <User />有效销售线索 <b>58</b>
        </header>
        <span v-for="name in ['产品试用', '预约演示']" :key="name">
          <i></i>{{ name }}
          <CircleCheckFilled />
        </span>
      </div>
      <div class="deal pane">
        <header>
          <Trophy />销售商机
        </header>
        <strong>15</strong>
        <svg viewBox="0 0 100 36" aria-hidden="true">
          <path d="M0 30 20 21 41 24 63 10 82 14 100 3V36H0Z" fill="#ffe4aa" />
          <path d="M0 30 20 21 41 24 63 10 82 14 100 3" fill="none" stroke="#f7a028" stroke-width="3" />
        </svg>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

import {
  Location,
  Picture,
  Monitor,
  Link,
  Document,
  VideoPlay,
  CircleCheckFilled,
  MagicStick,
  User,
  Trophy,
  FolderOpened,
  Clock
} from "@element-plus/icons-vue";
import { platformIcons } from "../../data/aiPlatforms";

const props = defineProps({ mode: String });
const facts = [["产品参数", Document], ["部署方式", Monitor], ["服务范围", Location]];
const chart = ref(null);
const entered = ref(false);
let observer;
onMounted(() => {
  if (!["visibility", "sources", "knowledge", "questions", "creation"].includes(props.mode) || !window.IntersectionObserver) return;
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    entered.value = true;
    observer.disconnect();
  }, { threshold: 0.25 });
  observer.observe(chart.value);
});
onUnmounted(() => observer?.disconnect());

const platforms = ["豆包", "DeepSeek", "通义千问", "Kimi", "ChatGPT", "Gemini"];
const tasks = ["补充部署说明", "发布选型指南", "更新客户案例"];
</script>

<style scoped>
.feature-chart {
  width: min(100%, var(--chart-width));
  justify-self: center;
  align-self: center;
  container-type: inline-size;
  position: relative;
  aspect-ratio: 2.4;
  color: #35496e;
  --chart-width: 350px;
  --accent: #2e71ee;
}

.feature-chart.visibility {
  --chart-width: 356px;
}

.feature-chart.sources {
  --chart-width: 400px;
  --accent: #009887;
}

.feature-chart.knowledge {
  --chart-width: 376px;
  --accent: #7954ee;
}

.feature-chart.questions {
  --chart-width: 364px;
  --accent: #d85644;
}

.feature-chart.creation {
  --chart-width: 408px;
  --accent: #c34491;
}

.feature-chart.results {
  --accent: #d48616;
}

.feature-chart::before {
  content: "";
  position: absolute;
  inset: 3% 0;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 14%, white), transparent 72%);
}

.pane {
  position: absolute;
  background: white;
  border: 1px solid color-mix(in srgb, var(--accent) 16%, white);
  border-radius: 3cqw;
  box-shadow: 0 2cqw 5cqw #183e8714, 0 0.5cqw 1cqw #203a7808;
  padding: 3cqw 4cqw;
  font-size: 3.55cqw;
  line-height: 1.5;
  text-align: left;
}

header,
span,
.legend,
.platforms {
  display: flex;
  gap: 1.8cqw;
  align-items: center;
}

header {
  font-weight: 600;
  color: #263e6a;
}

header svg,
span svg,
header img {
  width: 4.6cqw;
  height: 4.6cqw;
  color: var(--accent);
}

span {
  margin-top: 2cqw;
}

small {
  font-size: 3.1cqw;
  margin-left: auto;
}

.line {
  display: block;
  height: 1.4cqw;
  border-radius: 1cqw;
  background: #e4ecfc;
  margin-top: 2cqw;
}

.line+.line {
  width: 62%;
}

.feature-chart:is(.visibility, .sources, .knowledge, .questions, .creation) {
  aspect-ratio: 2;
}

.feature-chart:is(.visibility, .sources, .knowledge, .questions, .creation)::before {
  inset: -6% -4%;
  background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 20%, white), transparent 71%);
}

.trend {
  width: 86%;
  left: 3%;
  top: 12%;
  padding-block: 4cqw 6cqw;
}

.growth {
  right: -10%;
  top: -14%;
  padding: 1.5cqw 3cqw;
  font-size: 2.9cqw;
}

.growth b {
  display: block;
  font: 700 4.8cqw/1.2 Arial;
  color: #009779;
}

.legend {
  gap: 2.6cqw;
  width: 69%;
  font-size: 3.2cqw;
}

.legend span {
  margin: 0;
}

.legend span::before,
span i {
  content: "";
  width: 2cqw;
  height: 2cqw;
  border-radius: 50%;
  background: #357afd;
}

.legend span+span::before {
  background: #16adad;
}

.trend svg {
  width: 100%;
  height: 21cqw;
  display: block;
  margin-top: 2cqw;
}

.platforms {
  position: absolute;
  right: -8%;
  bottom: -15%;
  background: white;
  box-shadow: 0 1cqw 4cqw #163f911a;
  border-radius: 3cqw;
  padding: 1.8cqw 3cqw;
  gap: 3cqw;
}

.platforms img {
  width: 5.5cqw;
  height: 5.5cqw;
  object-fit: contain;
}

.answer {
  left: 2%;
  top: 4%;
  width: 66%;
  background: linear-gradient(155deg, #e2faf5, white);
}

.answer p {
  margin: 2cqw 0;
  font-size: 3.5cqw;
  line-height: 5.5cqw;
}

mark,
sup {
  color: #1963d5;
  background: #dfecff;
  border-radius: .7cqw;
}

sup {
  margin-left: 1cqw;
  line-height: 1;
}

.answer .line {
  width: 65%;
}

.answer .line+.line {
  width: 45%;
}

.feature-chart .links {
  height: 100%;
  position: absolute;
  inset: 0;
  width: 100%;
}

.citation {
  right: 2%;
  bottom: 3%;
  width: 41%;
  padding: 2.5cqw 3.5cqw;
}

.citation span:nth-of-type(2) svg:first-child {
  color: #ee8635;
}

.status {
  color: #058363;
  font-size: 3.2cqw;
  background: #e8faf4;
  border-radius: 1.6cqw;
  text-align: center;
  padding: 1cqw 2cqw;
}

.citation .status {
  margin-top: 2cqw;
}

.sources header, .sources sup, .plan header, .plan .completion b {
  color: var(--accent);
}
.sources .line {
  background: #cdeee7;
}

.library {
  left: 4%;
  width: 63%;
  top: 4%;
  padding: 0 0 4cqw;
  overflow: hidden;
}

.library header {
  padding: 2.5cqw 4cqw;
  background: linear-gradient(110deg, #eff2ff, #faf8ff);
}

.library span {
  margin: 3cqw 12cqw 0 4cqw;
}

.library span svg:first-child {
  color: #6479b7;
}

.library span svg:last-child,
.citation span svg:last-child,
.leads span svg {
  margin-left: auto;
  color: #11ad88;
}

.knowledge .status {
  bottom: 3%;
  left: 12%;
  border: 1px solid white;
  padding: 1.4cqw 3cqw;
}

.verified {
  right: 4%;
  top: 14%;
  width: 37%;
  padding: 3cqw 1cqw;
  text-align: center;
  font-size: 3.1cqw;
  box-shadow: 0 2cqw 7cqw #6342c622;
}

.verified strong {
  position: relative;
  display: grid;
  place-items: center;
  margin: auto auto 1.5cqw;
  width: 25cqw;
  aspect-ratio: 1;
  color: #6342dc;
  font: 700 6.3cqw Arial;
}

.verified strong svg {
  height: 100%;
  position: absolute;
  width: 100%;
  transform: rotate(-90deg);
  filter: drop-shadow(0 1cqw 1cqw #7954ee25);
}

@media (prefers-reduced-motion: no-preference) {

  .entered .trend svg,
  .entered .links {
    animation: reveal .85s ease-out;
  }

  .entered .trend circle {
    animation: pulse .85s .8s 2;
  }

  .entered .progress {
    animation: fill-ring 1s ease-out;
  }

  .entered .growth,
  .entered .citation,
  .entered .status,
  .entered .library span svg:last-child {
    animation: appear .4s .55s backwards;
  }

  .entered .library span:first-of-type svg:last-child {
    animation-delay: .15s;
  }

  .entered .library span:nth-of-type(2) svg:last-child {
    animation-delay: .35s;
  }

  .entered .status {
    animation-delay: .95s;
  }
}

@keyframes reveal {
  from {
    clip-path: inset(0 100% 0 0);
  }

  to {
    clip-path: inset(0);
  }
}

@keyframes pulse {
  50% {
    stroke-width: 13;
    stroke-opacity: .09;
  }
}

@keyframes fill-ring {
  from {
    stroke-dasharray: 0 100;
  }
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(1.5cqw);
  }
}

.feature-chart.questions {
  background: transparent;
}

.plan {
  width: 68%;
  top: 3%;
  left: 2%;
  padding: 2.6cqw 14cqw 3cqw 4cqw;
}

.completion {
  display: flex;
  align-items: baseline;
  gap: 2cqw;
  font-size: 3.1cqw;
  margin-top: 1.5cqw;
}

.completion small {
  margin: 0;
  color: #667698;
  font-size: 2.7cqw;
}

.completion b {
  margin-left: auto;
  color: #5263ed;
  font: bold 4cqw Arial;
}

.track {
  margin: 1cqw 0 2.5cqw;
  border-radius: 2cqw;
  background: #eef1ff;
}

.track::before {
  content: "";
  display: block;
  width: 75%;
  height: 1.4cqw;
  border-radius: inherit;
  background: linear-gradient(90deg, #ffad62, #ed6356);
  transform-origin: left;
}

.plan span {
  font-size: 3.4cqw;
}

.plan small {
  color: #2564cf;
  padding: .25cqw 1.4cqw;
  border-radius: 1cqw;
  background: #eef5ff;
}

.plan span:first-of-type small {
  color: #b44812;
  background: #fff1e5;
}

.plan span:first-of-type i {
  background: #ff9150;
}

.plan span:last-child i {
  background: #9773f8;
}

.plan span:last-child small {
  color: #7042cd;
  background: #f4efff;
}

.calendar {
  right: 2%;
  bottom: 9%;
  width: 40%;
  padding: 3cqw 2cqw;
  transform: rotate(4deg);
  background: linear-gradient(165deg, #ffede4, white 55%);
}

.days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-top: 2cqw;
  text-align: center;
  color: #647496;
  font-size: 2.9cqw;
}

.days b {
  display: block;
  margin-top: 1.2cqw;
  line-height: 5cqw;
  border-radius: 1.3cqw;
}

.days div:nth-child(even) b {
  background: linear-gradient(135deg, #ff925e, #dc5146);
  color: white;
}

.poster {
  color: white;
  width: 35%;
  height: 73%;
  left: 4%;
  top: 7%;
  transform: rotate(-4deg);
  background: linear-gradient(155deg, #701957f5, #ca448d88 55%, #96387911),
    url(/website/team-content.webp) center/cover;
}

.poster b {
  display: block;
  margin-top: 1cqw;
  font-size: 4.2cqw;
}

.spark {
  position: absolute;
  left: 34%;
  top: 34%;
  width: 12cqw;
  text-align: center;
  font: 8cqw/12cqw Arial;
  color: white;
  border-radius: 35%;
  background: linear-gradient(140deg, #ff9d99, #cc3989 60%, #af68dd);
  box-shadow: 0 1cqw 4cqw #6342dc44;
  border: .6cqw solid white;
}

.output {
  left: 46%;
  top: 1%;
  width: 47%;
  padding: 1.6cqw 3cqw;
  font-size: 3.5cqw;
}

.output div {
  font-size: 3cqw;
  margin-top: .6cqw;
  color: #53698d;
}

.output header svg {
  color: #317afa;
}

.social {
  top: 35%;
  left: 51%;
}

.social header svg {
  color: #f47749;
}

.social img {
  position: absolute;
  right: 3cqw;
  top: 2.5cqw;
  width: 10cqw;
  height: 8.5cqw;
  object-fit: cover;
  border-radius: 1.6cqw;
}

.script {
  top: 69%;
  left: 48%;
}

.script header svg {
  color: #8156ed;
}

.creation .status {
  bottom: 6%;
  left: 7%;
  padding: 1.5cqw 3cqw;
  border: 1px solid white;
}

@media (prefers-reduced-motion: no-preference) {
  .entered .track::before {
    animation: advance .85s ease-out;
  }

  .entered .plan span,
  .entered .output {
    animation: appear .45s .15s backwards;
  }

  .entered .plan span:nth-of-type(2),
  .entered .social {
    animation-delay: .35s;
  }

  .entered .plan span:last-child,
  .entered .script {
    animation-delay: .55s;
  }

  .entered .days div:nth-child(even) b {
    animation: appear .35s .55s backwards;
  }

  .entered .days div:nth-child(4) b {
    animation-delay: .75s;
  }

  .entered .days div:nth-child(6) b {
    animation-delay: .95s;
  }
}

@keyframes advance {
  from {
    transform: scaleX(0);
  }
}

.leads {
  left: 3%;
  top: 5%;
  width: 61%;
  padding-right: 10cqw;
}

.leads b,
.deal strong {
  margin-left: auto;
  font: bold 6cqw Arial;
  color: #235fd9;
}

.leads span {
  padding-top: 1.6cqw;
  border-top: 1px solid #ebeff8;
}

.leads span:last-child i {
  background: #9a72fa;
}

.deal {
  --accent: #f29b2b;
  width: 39%;
  right: 3%;
  bottom: 5%;
}

.deal strong {
  color: #d97715;
  display: block;
  margin-top: 1cqw;
}

.deal>svg {
  width: 100%;
  height: 9cqw;
  display: block;
}

@container (max-width: 290px) {
  .pane {
    font-size: 3.9cqw;
  }

  .poster b {
    font-size: 4.1cqw;
  }
}
</style>
