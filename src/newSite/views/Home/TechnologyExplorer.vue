<template>
  <section id="technology" class="technology">
    <div class="tech-wrap">
      <div class="tech-heading">
        <div>
          <small>TECHNICAL ARCHITECTURE</small>
          <h2>Agentic OS<br>企业智能体如何协同运行</h2>
          <p>从接入业务系统到调用模型与工具，沿一次任务的执行路径，了解数据、权限和成本如何管理。</p>
        </div>
        <div class="switch" role="group" aria-label="技术视图">
          <button v-for="(view, i) in views" :key="view" :aria-pressed="mode === i" @click="mode = i">{{ view }}</button>
        </div>
      </div>
      <div class="explorer" :class="{ engineering: mode }">
        <div :key="mode" class="diagram" role="group" :aria-label="views[mode]">
          <button v-for="(item, i) in items" :key="item.title" :aria-pressed="selected[mode] === i"
            :aria-expanded="selected[mode] === i" @click="selected[mode] = i">
            <svg v-if="mode" class="mechanism-symbol" fill="none" stroke="currentColor" stroke-width="1.6"
              viewBox="0 0 24 24" aria-hidden="true">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg>
            <span v-else class="layer-index">0{{ i + 1 }}</span>
            <span>{{ mode ? names[i] : layerTitles[i] }}</span>
            <span class="indicator" aria-hidden="true">→</span>
          </button>
          <div class="explanation" :key="current.title" :style="{ '--row': selected[mode] + 2 }" aria-live="polite">
            <small>{{ mode ? 'ENGINEERING' : 'LAYER' }}　/　0{{ selected[mode] + 1 }}</small>
            <h3>{{ mode ? current.title : layerTitles[selected[mode]] }}</h3>
            <p>{{ mode ? current.desc : descriptions[selected[mode]] }}</p>
            <div v-if="mode" class="example">应用示例<p>{{ examples[selected[mode]] }}</p>
            </div>
            <ul v-else>
              <li v-for="label in current.items" :key="label">{{ label }}</li>
            </ul>
            <RouterLink to="/technology.html">深入技术架构　↗</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import { layers, mechanisms } from "../../data/architecture";

const views = ["六层分布式架构", "六大核心工程机制"];
const mode = ref(0);
const selected = ref([0, 0]);
const ordered = [...layers].reverse();
const items = computed(() => mode.value ? mechanisms : ordered);
const current = computed(() => items.value[selected.value[mode.value]]);
// 展示名称按方案口径统一；架构数据仍与技术页共用，不复制组件清单。
const layerTitles = ["统一接入层", "业务应用与编排层", "能力中台与公共服务层", "智能体协同编排层", "数据与智能底座层", "基础设施与云服务层"];
const descriptions = [
  "官网、门户与 API 接收业务请求，汇聚企业微信、短视频平台和海外媒体的客户询盘，交给业务系统处理。",
  "三大业务云与行业套件围绕同一条询盘分配任务，让获客、内容与销售团队协同推进。",
  "AI 统一网关、FinOps、内容生成、身份权限及审计日志提供共用能力，统一校验访问范围并记录任务成本。",
  "通过工具调用与人工审核编排检索资料、起草回复等步骤，让智能体与业务人员按节点协作。",
  "关联企业知识、客户数据与模型，为产品推荐、结果比对和效果分析提供依据。",
  "调配计算、存储与网络资源，支持业务高峰期的弹性扩展与多地备份。",
];
const names = ["上下文工程", "AI Foundry", "权限与审计", "MCP / A2A", "运行观测与评估", "CID-CORE"];
const examples = [
  "收到英文询盘后，调取对应型号的最新规格书和客户采购记录。",
  "将多语种产品介绍的生成、核对与发布流程封装为可复用的技能。",
  "销售只能读取获授权的报价单，系统记录访问时间与审批人。",
  "询盘助手调用库存系统，将交期确认交给订单助手。",
  "用同一组客户问题对比模型更新前后的回答质量与耗时。",
  "为批量翻译和复杂选型分配不同模型，分别统计调用成本。",
];
</script>

<style scoped>
.technology {
  color: #fff;
  background: radial-gradient(ellipse at 23% 56%, #103974, transparent 54%), #051329;
  padding: clamp(56px, 8vh, 96px) 0;
}

.technology::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(#a4cdff0d 1px, transparent 1px), linear-gradient(90deg, #a4cdff0d 1px, transparent 1px);
  background-size: 58px 58px;
  mask-image: linear-gradient(90deg, black, transparent 80%);
}

.tech-wrap {
  width: min(1440px, 90%);
  margin: 0 auto
}

.tech-heading {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: end;
  margin-bottom: clamp(28px, 4vh, 56px)
}

small {
  font: 600 13px Arial;
  letter-spacing: .16em;
  color: #87dcff
}

h2 {
  margin: 12px 0 0;
  font-size: clamp(28px, 2.55vw, 46px);
  line-height: 1.32
}

.tech-heading p {
  margin: 12px 0 0;
  color: #c3d5ed;
  font-size: clamp(15px, 1.15vw, 18px);
  line-height: 1.7;
  max-width: 760px
}

button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  cursor: pointer
}

.switch {
  display: flex;
  border-radius: 40px;
  padding: 5px;
  background: #ffffff0d;
  border: 1px solid #ffffff30
}

.switch button {
  padding: 10px 19px;
  border-radius: inherit;
  white-space: nowrap;
  color: #bdd2ed
}

.switch [aria-pressed=true] {
  background: #eaf6ff;
  color: #0a396e
}

.diagram {
  display: grid;
  grid-template-columns: var(--equal-columns);
  column-gap: var(--column-gap);
  row-gap: 12px;
  grid-template-rows: repeat(6, minmax(58px, 1fr));
}

.diagram button {
  position: relative;
  display: flex;
  align-items: center;
  gap: 24px;
  grid-column: 1;
  padding: 12px 9%;
  font-size: clamp(17px, 1.3vw, 22px);
  color: #c5def9;
  isolation: isolate;
}

.diagram button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(100deg, #133f7b, #0b2345);
  border: 1px solid #6aaaf759;
  border-radius: 10px;
  transform: skewX(-24deg);
  box-shadow: 0 5px 0 #031533, 0 6px 0 #4287d461;
}

.diagram button[aria-pressed=true]::before {
  background: linear-gradient(105deg, #155ad9, #0776ab);
  border-color: #81dcff;
  box-shadow: 0 5px 0 #104698, 0 6px 0 #80dfff;
}

.diagram button:hover::before {
  border-color: #a7e5ff
}

.diagram button[aria-pressed=true] {
  color: white
}

.layer-index {
  font: 16px monospace;
  color: #a5e9ff
}

.indicator {
  margin-left: auto;
  opacity: 0
}

[aria-pressed=true] .indicator {
  opacity: 1
}

.explanation {
  grid-column: 2;
  grid-row: 1 / 7;
  align-self: center
}

h3 {
  margin: 16px 0;
  font-size: clamp(25px, 2.2vw, 38px);
  line-height: 1.3
}

p {
  color: #c3d5ed;
  font-size: clamp(16px, 1.2vw, 19px);
  line-height: 1.8;
  margin: 10px 0
}

ul {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  list-style: none;
  padding: 0;
  margin: 26px 0
}

li {
  border: 1px solid #83c7ff47;
  border-radius: 7px;
  padding: 5px 12px;
  color: #cce6ff
}

.explanation a {
  display: inline-block;
  margin-top: 14px;
  padding-bottom: 6px;
  color: #86e2ff;
  border-bottom: 1px solid #86e2ff88
}

.engineering .diagram button::before {
  transform: none;
  box-shadow: none;
  border-radius: 14px
}

.mechanism-symbol {
  width: 26px;
  height: 26px;
  color: #93e3ff
}

.example {
  color: #8ddbff;
  border-left: 2px solid;
  margin: 28px 0;
  padding-left: 18px
}

@media(prefers-reduced-motion:no-preference) {

  .diagram,
  .explanation {
    animation: show-tech .3s ease-out
  }

  .diagram button::before {
    transition: transform .3s, border-color .3s
  }

  .explorer:not(.engineering) button[aria-pressed=true]::before {
    transform: skewX(-24deg) translateX(12px)
  }
}

@keyframes show-tech {
  from {
    opacity: .15;
    transform: translateY(10px)
  }
}

@media(max-width:1050px) {
  .tech-heading {
    flex-direction: column;
    align-items: start
  }

  .diagram {
    column-gap: 24px
  }
}

@media(max-width:760px) {
  .tech-wrap {
    width: calc(100% - 40px)
  }

  .switch {
    width: 100%
  }

  .switch button {
    flex: 1;
    padding: 10px 2px;
    font-size: clamp(13px, 3.6vw, 16px)
  }

  .diagram {
    grid-template-columns: 1fr;
    grid-template-rows: none
  }

  .diagram button {
    padding: 14px;
    gap: 14px
  }

  .diagram button::before,
  .explorer:not(.engineering) button[aria-pressed=true]::before {
    transform: none
  }

  .explanation {
    grid-column: 1;
    grid-row: var(--row);
    padding: 16px 10px 24px
  }

  .indicator {
    transform: rotate(90deg)
  }
}
</style>
