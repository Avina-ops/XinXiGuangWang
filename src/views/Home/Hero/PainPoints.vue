<template>
  <section id="pain-points" class="pain-points" :data-expanded="opened ? true : null" @keydown.esc="opened && collapse()">
    <div v-show="!opened" class="pp-wrap">
      <div class="pp-head section-intro">
        <h2>
          增长的难题，
          <br />
          从来不止一个
        </h2>
        <div class="label">38 PAIN POINTS, ONE PLATFORM</div>
        <p>
          从获客到经营，我们梳理出 38 项高频痛点与 7 项深层难题，并逐一给出对应的产品与解决路径。
        </p>
      </div>

      <div class="pp-grid">
        <article v-for="item in painPoints" :key="item.num" class="pp-card" :style="{ '--accent': item.accent }">
          <div class="pp-headline">
            <h3 class="pp-title">{{ item.title }}</h3>
            <span class="pp-num">{{ item.num }}</span>
          </div>
          <p class="pp-pain">{{ item.pain }}</p>
          <div class="pp-solution">
            <span class="pp-arrow">→</span>
            <b>{{ item.product }}：</b>{{ item.solution }}
          </div>
        </article>
      </div>

      <div class="pp-foot">
        <div class="pp-txt">
          <strong>从第一步数字化，到全球化增长</strong>
          不同发展阶段，不同业务需求，灵活的产品组合与企业级服务，帮助企业找到适合自己的 AI 增长路径。
        </div>
        <div class="pp-btns">
          <button type="button" ref="trigger" class="pp-btn pp-btn-primary" @click="expand">查看完整痛点与覆盖矩阵 ↗</button>
          <RouterLink class="pp-btn pp-btn-ghost" to="/business.html">预约产品演示</RouterLink>
        </div>
      </div>
    </div>

    <div v-show="opened" ref="details" tabindex="-1" class="pp-more">
      <div class="pp-more-head">
        <h2>更多增长难题，逐一拆解</h2>
        <p>
          以下 10 条为首页 6 张精选卡片之外的痛点，按四大象限分组陈列，每条均给出对应产品与解决路径。
        </p>
        <button type="button" class="pp-back" @click="collapse">← 返回精选痛点</button>
      </div>
      <div v-for="group in moreGroups" :key="group.name" class="pp-group" :style="{ '--accent': group.accent }">
        <div class="pp-group-head">
          <span class="pp-group-dot"></span>
          <strong>{{ group.name }}</strong>
          <small>{{ group.items.length }} 项</small>
        </div>
        <div class="pp-more-grid">
          <article v-for="item in group.items" :key="item.num" class="pp-more-card">
            <div class="pp-more-top">
              <span class="pp-more-tag">{{ group.name }}</span>
              <span class="pp-more-num">{{ item.num }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p class="pp-more-pain">{{ item.pain }}</p>
            <div class="pp-more-solution">
              <span class="pp-arrow">→</span>
              <b>{{ item.product }}：</b>{{ item.solution }}
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { nextTick, ref } from "vue";

const opened = ref(false);
const trigger = ref(null);
const details = ref(null);
const reduced = typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const expand = async () => {
  const section = trigger.value?.closest("section");
  if (!reduced) {
    section?.classList.add("overview-leaving");
    await wait(280);
    section?.classList.remove("overview-leaving");
  }
  opened.value = true;
  await nextTick();
  details.value?.focus({ preventScroll: true });
  details.value?.scrollIntoView({ behavior: "instant", block: "start" });
};
const collapse = async () => {
  const section = details.value?.closest("section");
  if (!reduced) {
    section?.classList.add("overview-collapsing");
    await wait(280);
    section?.classList.remove("overview-collapsing");
  }
  opened.value = false;
  await nextTick();
  trigger.value?.focus();
};

const painPoints = [
  {
    num: "01",
    title: "建站配置太折腾",
    pain: "域名、备案、解析全要自己搞，官网、小程序、智能商铺多套系统重复打通。",
    product: "智站通",
    solution: "一站托管域名与备案，官网＋小程序＋商铺一套底座搞定。",
    accent: "#2563eb",
  },
  {
    num: "02",
    title: "短视频：有播放，没询盘",
    pain: "养号慢、缺脚本、无人出镜，热度带不来客户。",
    product: "智播矩阵",
    solution: "AI 脚本＋数字人自动出镜，7×24 小时自动回私信。",
    accent: "#2563eb",
  },
  {
    num: "03",
    title: "客户问 AI，查无此人",
    pain: "用户直接问豆包、DeepSeek、ChatGPT，你的品牌不在答案里。",
    product: "全栈 GEO 智擎",
    solution: "主流 AI 引擎全覆盖，让品牌被推荐、效果可量化。",
    accent: "#2563eb",
  },
  {
    num: "04",
    title: "4 万点赞，0 询盘",
    pain: "内容看着精美，却不带来客户；用户对「AI 味」越来越免疫。",
    product: "内容工场＋增长闭环云",
    solution: "生产即锁定转化钩子，每条内容都能追到成交。",
    accent: "#0891b2",
  },
  {
    num: "05",
    title: "销售一走，客户全带走",
    pain: "看不到员工拓客量，客户资源随离职全部流失。",
    product: "智名片＋增长闭环云",
    solution: "客户资产 100% 归企业，离职一键交接。",
    accent: "#7c3aed",
  },
  {
    num: "06",
    title: "展会热闹，跟进断线",
    pain: "展会结束后商机无人跟进，名片与现场问答白白浪费。",
    product: "出海闭环",
    solution: "展前建库、现场问答、展后 48 小时自动生成跟进邮件草稿。",
    accent: "#d97706",
  },
];

const moreGroups = [
  {
    name: "象限一 · 业务数字化",
    accent: "#2563eb",
    items: [
      {
        num: "07",
        title: "AI 建的站，中看不中用",
        pain: "通用模板不贴行业，完站即荒废；找人改一次，续费又一轮。",
        product: "行业模板＋零代码拖拽",
        solution: "万套精品模板，一次编辑多端同步。",
      },
      {
        num: "08",
        title: "出海，卡在语言关",
        pain: "想做外贸，多语言站点不会建、上线搜不到、流量数据散落。",
        product: "60＋ 语种一键建站",
        solution: "内嵌 SEO 与访客看板，让海外客户找得到你。",
      },
      {
        num: "09",
        title: "B2B 铺货，发了也白发",
        pain: "拓客不准、入驻繁琐，发布的信息石沉大海。",
        product: "商机引擎",
        solution: "高权重平台一站集成，AI 精准拓词，发布即收录。",
      },
    ],
  },
  {
    name: "象限二 · 运营数字化",
    accent: "#0891b2",
    items: [
      {
        num: "10",
        title: "节日海报，改到头秃",
        pain: "24 节气反复改尺寸，各平台重复排版，素材散落在个人电脑里。",
        product: "智图工场",
        solution: "节日模板＋全平台尺寸预设，一次生成、多端自适应。",
      },
      {
        num: "11",
        title: "剪辑一走，资产全没",
        pain: "剪辑师离职视频资产流失，产品讲解追不上行业热点。",
        product: "智视工场",
        solution: "场景化视频模板＋数字人，脚本自动拆成分镜。",
      },
    ],
  },
  {
    name: "象限三 · 管理数字化",
    accent: "#7c3aed",
    items: [
      {
        num: "12",
        title: "投入前，心里没底",
        pain: "不清楚自己在搜索、社媒与 AI 引擎里的真实表现，投入全凭感觉。",
        product: "经营驾驶舱 BI",
        solution: "一键 AI 诊断，量化基线，自动生成高 ROI 优化路径。",
      },
      {
        num: "13",
        title: "报表一堆，还是看不懂",
        pain: "看不懂经营数据，也不清楚团队每天到底干了什么。",
        product: "经营驾驶舱 BI",
        solution: "三大核心评分一屏呈现，出品量、工具使用、流量趋势全透明。",
      },
      {
        num: "14",
        title: "线索散落，漏接没人管",
        pain: "官网、抖音、小红书、展会各管一段，线索漏接，CRM 打通难。",
        product: "增长闭环云",
        solution: "全渠道线索统一归集，AI 智能派单，双向同步 CRM/ERP。",
      },
    ],
  },
  {
    name: "象限四 · 战略行业场景",
    accent: "#d97706",
    items: [
      {
        num: "15",
        title: "AI 成本，一笔糊涂账",
        pain: "模型算力接入乱、重复调用无人管，成本看不清。",
        product: "统一网关调度",
        solution: "按场景选用，Token 用量可归集、可核对。",
      },
      {
        num: "16",
        title: "对外表述，字字要溯源",
        pain: "政策内容多版本、易失效，对外发布必须可追溯。",
        product: "权威知识库＋三审三校",
        solution: "关键表述关联原文，全程留痕可追溯。",
      },
    ],
  },
];
</script>
