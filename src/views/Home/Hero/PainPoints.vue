<template>
  <section id="pain-points" class="pain-points">
    <div class="pp-wrap">
      <div class="pp-head">
        <h2 class="pp-heading">增长的难题，从来不止一个</h2>
        <div class="pp-kicker">Industry Challenges</div>
        <p class="pp-lead">
          从获客到经营，我们梳理出 38 项高频增长痛点与 7 项深层难题，覆盖业务、运营、管理、战略四大象限。每一条，都有对应的标准产品与 100% 覆盖方案。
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
          <button type="button" class="pp-btn pp-btn-primary">查看完整痛点与覆盖矩阵 ↗</button>
          <button type="button" class="pp-btn pp-btn-ghost">预约产品演示</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const painPoints = [
  {
    num: "01",
    title: "建站配售太折腾",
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
</script>
