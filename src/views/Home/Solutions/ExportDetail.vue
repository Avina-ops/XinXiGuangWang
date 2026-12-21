<script setup>
defineProps({ enabled: Boolean });
</script>
<template>
  <div data-content="export">
    <article>
      <h3>展前 30 天 · 吸引海外采购商</h3>
      <p>
        梳理目标市场的搜索需求，建立产品知识库。把规格、应用场景和常见问题整理成多语种产品页，供海外采购商搜索和查阅。
      </p>
    </article>
    <article>
      <h3>展会现场 · 解答技术问题</h3>
      <p>
        采购商扫码查看产品，用熟悉的语言提问。回答关联产品手册中的规格依据，非标需求交给技术人员确认。
      </p>
    </article>
    <article>
      <h3>展后 48 小时 · 跟进询盘</h3>
      <p>
        汇总名片和现场问答，按采购意向分级。为销售生成包含产品资料和待确认事项的跟进邮件草稿。
      </p>
    </article>
    <div id="global" :class="{ entering: enabled }">
      <svg viewBox="-210 -190 420 380" fill="none" stroke="#71bdff" aria-hidden="true">
        <defs>
          <radialGradient id="earth" cx="62%" cy="42%" r="63%">
            <stop stop-color="#154e98" />
            <stop offset=".8" stop-color="#082456" />
            <stop offset="1" stop-color="#1257a4" />
          </radialGradient>
          <path id="route1" pathLength="100" d="M-143 -58 Q-42 -175 46 -22" />
          <path id="route2" pathLength="100" d="M-132 63 Q-61 -52 46 -22" />
          <path id="route3" pathLength="100" d="M-50 134 Q-48 21 46 -22" />
          <path id="route4" pathLength="100" d="M102 105 Q128 10 46 -22" />
          <path id="route5" pathLength="100" d="M152 -40 Q104 -94 46 -22" />
          <path id="route6" pathLength="100" d="M-12 -147 Q65 -128 46 -22" />
        </defs>
        <circle r="172" fill="url(#earth)" />
        <g transform="rotate(-24)" opacity=".52">
          <ellipse rx="35" ry="172" opacity=".45" />
          <ellipse rx="72" ry="172" opacity=".45" />
          <ellipse rx="108" ry="172" opacity=".45" />
          <ellipse rx="139" ry="172" opacity=".45" />
          <ellipse rx="161" ry="172" opacity=".45" />
          <ellipse cy="-145" rx="92" ry="13" opacity=".45" />
          <ellipse cy="-101" rx="139" ry="13" opacity=".45" />
          <ellipse cy="-51" rx="164" ry="13" opacity=".45" />
          <ellipse cy="0" rx="172" ry="13" opacity=".45" />
          <ellipse cy="51" rx="164" ry="13" opacity=".45" />
          <ellipse cy="101" rx="139" ry="13" opacity=".45" />
          <ellipse cy="145" rx="92" ry="13" opacity=".45" />
        </g>
        <g class="routes">
          <use href="#route1" />
          <use href="#route2" />
          <use href="#route3" />
          <use href="#route4" />
          <use href="#route5" />
          <use href="#route6" />
        </g>
        <g class="signals">
          <use href="#route1" />
          <use href="#route2" />
          <use href="#route3" />
          <use href="#route4" />
          <use href="#route5" />
          <use href="#route6" />
        </g>
        <g fill="#97eeff" stroke="#3eaaff" stroke-width="2">
          <circle cx="-143" cy="-58" r="4" />
          <circle cx="-132" cy="63" r="4" />
          <circle cx="-50" cy="134" r="4" />
          <circle cx="102" cy="105" r="4" />
          <circle cx="152" cy="-40" r="4" />
          <circle cx="-12" cy="-147" r="4" />
        </g>
        <circle class="pulse" cx="46" cy="-22" r="12" stroke="#70edff" />
        <circle cx="46" cy="-22" r="7" fill="#fff" stroke="#36dfff" stroke-width="3" />
        <text x="46" y="12" text-anchor="middle" fill="#fff" stroke="#093064" stroke-width="4" paint-order="stroke"
          font-size="19">
          中国
        </text>
      </svg>
      <div>
        <h3>立足本土，连接全球</h3>
        <p>多语种门户、内容本地化与区域合规支持。</p>
      </div>
    </div>
    <article>
      <h3>场景示例 · 品牌官网</h3>
      <p>追踪访客从搜索到提交询盘的路径。</p>
    </article>
    <article>
      <h3>场景示例 · 国际展会</h3>
      <p>汇总名片和现场问答，安排展后跟进。</p>
    </article>
  </div>
</template>
