<template>
  <div class="dashboard" :class="{ visibility: id === 'visibility' }">
    <header><b>{{ titles[id] }}</b><small v-if="id === 'visibility'">近 7 天 · 多平台监测</small><small
        v-if="id === 'competition'" class="rank-key"><span>推荐率</span><span>声量占比</span></small></header>
    <div v-if="id === 'visibility'" class="stats">
      <div v-for="[name, value] in metrics" :key="name">{{ name }}<strong>{{ value }}</strong></div>
    </div>
    <template v-if="id === 'visibility'">
      <div class="legend"><span>豆包提及率</span><span>DeepSeek 提及率</span></div>
      <svg class="chart" viewBox="0 0 400 96" role="img" aria-label="七天内豆包提及率从 60% 升至 82%，DeepSeek 从 50% 升至 73%">
        <path d="M36 12H397M36 48H397M36 84H397" stroke="#cbdcf2" stroke-dasharray="4 4" />
        <g fill="#637794" font-size="12"><text y="16">90%</text><text y="52">70%</text><text y="88">50%</text></g>
        <g stroke-width="3" stroke-linejoin="round" fill="none">
          <polyline points="36,66 96,53 156,58 216,39 276,45 336,32 396,26.4" stroke="#2765fd" />
          <polyline points="36,84 96,73 156,64 216,72 276,50 336,56 396,42.6" stroke="#77afff" stroke-dasharray="6 4" />
        </g>
      </svg>
      <div class="platforms">
        <img v-for="name in platforms" :key="name" :src="platformIcons[name]" :title="name" :alt="name">
      </div>
    </template>
    <template v-else-if="id === 'competition'">
      <ol class="ranking" aria-label="按 AI 推荐率从高到低排列">
        <li v-for="{ brand, rate, share } in rankings" :key="brand" :class="{ own: brand === '本品牌' }">
          <i aria-hidden="true" :style="{ height: rate + '%' }"></i>
          <i aria-hidden="true" :style="{ height: share + '%' }"></i>
          <span>{{ brand }}</span>
        </li>
      </ol>
      <div class="reasons">
        <b>AI 推荐理由</b>
        <div v-for="{ brand, reasons } in rankings" :key="brand" class="reason-row">
          <span>{{ brand }}</span>
          <em v-for="reason in reasons" :key="reason">{{ reason }}</em>

        </div>
      </div>
      <div class="insight"><b>竞争机会</b>补充制造业私有化部署案例，突出 ERP 集成能力</div>
    </template>
    <template v-else-if="id === 'questions'">
      <div class="bubbles">
        <div v-for="q in questions" :key="q">{{ q }}</div>
      </div>
      <div class="analysis">✦　AI 分析　↓</div>
      <div class="opportunity">
        <div><small>高意向采购场景</small><b>企业软件选型 · 私有化部署</b></div>
        <span>优先布局</span>
      </div>
    </template>
    <template v-else-if="id === 'sources'">
      <div class="sources">
        <div class="source-chart">
          <div class="source-caption">信源类型 <small>引用次数</small></div>
          <div v-for="[name, count, color, icon] in sources" :key="name" class="source-row">
            <component :is="icon" :style="{ color }" aria-hidden="true" />
            {{ name }}
            <i :style="{ width: count / sources[0][1] * 100 + '%', backgroundColor: color }"></i>
            <strong>{{ count }}</strong>
          </div>
        </div>
        <div class="citation">
          <img :src="platformIcons.DeepSeek" alt="DeepSeek">
          <div><small>高频引用文章 · 企业官网</small><b>制造业 CRM 私有化部署指南</b></div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="review">
        <div class="sentiment">
          <b>品牌情感分析</b>
          <div class="donut"><strong>68%</strong>正面评价</div>
          <div class="key"><span>正面</span><span>中性</span><span>负面</span></div>
        </div>
        <div class="correction">
          <b>AI 认知纠偏</b>
          <div><small>AI 原始回答</small>全部版本支持定制开发</div>
          <span aria-hidden="true">↓</span>
          <div><small>✓ 企业知识库核验</small>仅企业版支持定制开发</div>
          <small class="status">已识别信息偏差</small>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { Monitor, Reading, ChatDotRound, Document, Promotion } from "@element-plus/icons-vue";
import { platformIcons } from "../../data/aiPlatforms";

defineProps({ id: String });

const platforms = ["豆包", "DeepSeek", "通义千问", "腾讯元宝", "Kimi", "ChatGPT"];
const metrics = [
  ["品牌提及率", "76%"],
  ["推荐率", "52%"],
  ["首位推荐率", "23%"]
];
const questions = [
  "制造业适合哪些 CRM 系统？",
  "哪些 CRM 支持私有化部署？",
  "CRM 如何与 ERP 对接？"
];
const titles = {
  visibility: "品牌可见度趋势",
  competition: "品牌与竞品排名",
  questions: "高价值选型问题",
  sources: "AI 引用来源排行",
  reputation: "口碑监测与事实核验"
};
const rankings = [
  {
    brand: "竞品 A",
    rate: 78,
    share: 42,
    reasons: ["制造业经验", "交付案例丰富"]
  },
  {
    brand: "本品牌",
    rate: 65,
    share: 35,
    reasons: ["私有化部署", "权限管理灵活"]
  },
  {
    brand: "竞品 B",
    rate: 48,
    share: 23,
    reasons: ["上线快", "培训服务完善"]
  }
];
// 看板演示数据，按引用次数降序显示。
const sources = [
  ["企业官网", 86, "#3979f7", Monitor],
  ["行业媒体", 64, "#8868ed", Reading],
  ["专业社区", 48, "#10aaa9", ChatDotRound],
  ["技术文档", 32, "#f6a040", Document],
  ["社交媒体", 21, "#eb7395", Promotion]
];
</script>

<style scoped>
.ranking {
  display: flex;
  height: 110px;
  margin: 8px 0 36px;
  padding: 0;
  list-style: none;
  background: repeating-linear-gradient(to top, #dfebfa 0 1px, transparent 1px 25%);
  border-bottom: 1px solid #c9dcf5;
}

.ranking li {
  flex: 1;
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.rank-key {
  display: flex;
  gap: 12px;
  font-size: 12px;
}

.rank-key span::before {
  content: "";
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 5px;
  border-radius: 3px;
  background: #3074ff;
}

.rank-key span+span::before {
  background: #80b6ff;
}

.ranking li {
  gap: 4px;
}

.ranking i {
  width: min(24%, 26px);
  border-radius: 5px 5px 0 0;
  background: linear-gradient(#3074ff, #93bcff);
}

.ranking i+i {
  background: linear-gradient(#80b6ff, #c4deff);
}

.ranking span {
  position: absolute;
  top: calc(100% + 8px);
  font-size: 13px;
}

.ranking .own span {
  font-weight: 600;
  color: #145eda;
}

.reasons {
  border-top: 1px solid #dae6f7;
  padding-top: 10px;
  font-size: 12px;
}

.reasons>b {
  font-size: 14px;
  color: #173569;
}

.reason-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  flex-wrap: wrap;
}

.reason-row>span {
  width: 48px;
}

.reason-row em {
  font-style: normal;
  background: #e5efff;
  color: #2555a7;
  padding: 2px 8px;
  border-radius: 6px;
}

@media (max-width: 480px) {
  header:has(.rank-key) {
    flex-wrap: wrap;
    gap: 4px;
  }

  .reason-row {
    gap: 4px;
  }

  .reason-row em {
    padding: 2px 4px;
  }
}

.reasons {
  container-type: inline-size;
}

header,
.opportunity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

header b {
  font-size: 17px;
  color: #173569;
}

small {
  white-space: nowrap;
  color: #52688a;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 12px 0;
  text-align: center;
  font-size: 12px;
}

.stats div+div {
  border-left: 1px solid #dae7fc;
}

.stats strong {
  display: block;
  color: #155eef;
  font: 700 23px/1.35 Arial;
}

.chart {
  width: 100%;
  height: auto;
  display: block;
}

.dashboard.visibility {
  width: 100%;
  max-width: 470px;
  justify-self: center;
  box-sizing: border-box;
  padding: 16px 20px;
  background: linear-gradient(#f1f6ff, white 55%);
  border-color: #e1ebfc;
  box-shadow: 0 8px 28px #234d930d;
}

.legend {
  display: flex;
  gap: 16px;
  margin-top: 6px;
  font-size: 12px;
  color: #425c82;
}

.legend span::before {
  content: "";
  display: inline-block;
  vertical-align: middle;
  width: 17px;
  border-top: 2px solid #2765fd;
  margin-right: 5px;
}

.legend span+span::before {
  border-top: 2px dashed #77afff;
}

.legend+.chart {
  max-width: 380px;
  margin: 0 auto 4px;
}

.platforms {
  display: flex;
  justify-content: space-evenly;
  padding-top: 8px;
  border-top: 1px solid #e2edff;
}

@media (max-width: 480px) {
  .dashboard.visibility {
    padding: 12px 8px;
  }
}

img {
  width: 26px;
  height: 26px;
  object-fit: contain;
  vertical-align: middle;
  border-radius: 5px;
}

.insight {
  padding: 10px 14px;
  border-radius: 10px;
  background: #f0f5ff;
  color: #37577f;
}

.insight b {
  color: #195ccc;
  margin-right: 10px;
}

.source-chart {
  padding: 14px 0 0;
}

.source-caption {
  display: flex;
  justify-content: space-between;
  color: #536c91;
}

.source-row {
  display: grid;
  grid-template-columns: 1.3em 4.2em 1fr 2em;
  align-items: center;
  gap: 8px;
  margin: 13px 0;
}

.source-row i {
  height: 10px;
  border-radius: 5px;
}

.source-row strong {
  color: #22447b;
  text-align: right;
}

.citation {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border: 1px solid #dfebff;
  border-radius: 12px;
  box-shadow: 0 6px 18px #1a5eae12;
  background: linear-gradient(120deg, white, #f4f9ff);
}

.citation img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.citation b {
  display: block;
  color: #193c75;
  margin-top: 3px;
}

.dashboard {
  container-type: inline-size;
}

.bubbles {
  display: grid;
  gap: 7px;
  margin-top: 14px;
  font-size: 13px;
}

.bubbles div {
  justify-self: start;
  padding: 8px 14px;
  background: white;
  border-radius: 14px 14px 14px 2px;
  box-shadow: 0 4px 12px #1746910d;
}

.bubbles div:nth-child(2) {
  justify-self: end;
  background: linear-gradient(115deg, #1861ef, #498cff);
  color: white;
  border-radius: 14px 14px 2px 14px;
}

.bubbles div:last-child {
  margin-left: 7%;
}

.analysis {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #2164ed;
  margin: 12px 0;
  font-weight: 600;
}

.analysis::before,
.analysis::after {
  content: "";
  width: 22%;
  height: 1px;
  background: #c2d9ff;
}

.opportunity {
  background: white;
  padding: 10px 14px;
  border: 1px solid #c8dfff;
  border-radius: 12px;
  color: #173569;
}

.opportunity b,
.correction small {
  display: block;
  margin-top: 3px;
}

.opportunity span {
  font-size: 12px;
  background: #fff1dc;
  color: #a64a07;
  border-radius: 12px;
  white-space: nowrap;
  padding: 3px 9px;
}

.review {
  display: grid;
  grid-template-columns: 44% 1fr;
  align-items: center;
  gap: 12px;
  margin-top: 22px;
  color: #183965;
}

.sentiment {
  text-align: center;
}

.donut {
  width: min(126px, 100%);
  aspect-ratio: 1;
  margin: 12px auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  font-size: 12px;
}

.donut::before {
  content: "";
  position: absolute;
  inset: 0;
  background: conic-gradient(#2267f6 68%, #9cc6ff 68% 92%, #193c80 92%);
  border-radius: 50%;
  mask: radial-gradient(transparent 51%, black 52%);
}

.donut strong {
  font: 700 clamp(18px, 6cqw, 26px) Arial;
  color: #175de4;
}

.key {
  display: flex;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
}

.key span::before {
  content: "";
  display: inline-block;
  width: 7px;
  height: 7px;
  background: #2267f6;
  border-radius: 50%;
  margin-right: 3px;
}

.key span:nth-child(2)::before {
  background: #9cc6ff;
}

.key span:last-child::before {
  background: #193c80;
}

.correction div {
  background: white;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 13px;
}

.correction div:first-of-type {
  margin-top: 12px;
  background: #fff5e9;
  border: 1px solid #ffe1bb;
}

.correction div:first-of-type small,
.correction .status {
  color: #ae4d0e;
}

.correction div:last-of-type {
  border: 1px solid #aeebd6;
  background: #edfcf6;
  font-weight: 600;
}

.correction div:last-of-type small {
  color: #007854;
}

.correction .status {
  margin-top: 8px;
  text-align: center;
}

.correction span {
  display: block;
  text-align: center;
  font-size: 18px;
  line-height: 1.4;
}

@container (max-width: 350px) {
  .review {
    grid-template-columns: 1fr;
    margin-top: 12px;
  }

  .sentiment {
    display: grid;
    grid-template-columns: 95px 1fr;
    align-items: center;
  }

  .donut {
    grid-area: 1/1/3/2;
    margin: 0;
  }

  .opportunity {
    padding: 8px;
    font-size: 12px;
  }

  .stats strong {
    font-size: 20px;
  }

  header b {
    font-size: 15px;
  }
}
</style>
