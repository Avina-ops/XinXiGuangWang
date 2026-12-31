<template>
  <svg
    class="revised-mini"
    :viewBox="outcomes[step] ? '0 0 180 162' : '0 0 180 136'"
    role="img"
    :aria-label="outcomes[step] || titles[step]"
  >
    <rect
      x="36"
      y="9"
      width="140"
      height="116"
      rx="9"
      fill="#fff"
      opacity=".48"
    />
    <path d="M36 30V18Q36 9 45 9H167Q176 9 176 18V30Z" fill="#ffffffbd" />
    <circle
      v-for="x in [47, 54, 61]"
      :key="x"
      :cx="x"
      cy="20"
      r="2.3"
      fill="#b9d0ff"
    />
    <text x="46" y="46">{{ titles[step] }}</text>
    <g v-if="step === 0">
      <rect
        v-for="i in 3"
        :key="i"
        x="46"
        :y="40 + i * 15"
        :width="108 - i * 19"
        height="7"
        rx="3"
        :fill="colors[i - 1]"
      />
      <rect x="120" y="38" width="54" height="76" rx="6" fill="white" />
      <g v-for="(name, i) in ['ChatGPT', 'Gemini', 'Kimi']" :key="name">
        <image
          :href="platformIcons[name]"
          x="126"
          :y="44 + i * 23"
          width="15"
          height="15"
        />
        <rect
          x="145"
          :y="50 + i * 23"
          width="22"
          height="4"
          rx="2"
          fill="#d2e7ff"
        />
      </g>
    </g>
    <g v-else-if="step === 1">
      <g v-for="(color, i) in colors" :key="color">
        <rect
          :x="46 + i * 41"
          y="54"
          width="36"
          height="49"
          rx="4"
          fill="white"
        />
        <rect
          :x="50 + i * 41"
          y="58"
          width="28"
          height="18"
          rx="2"
          :fill="color"
          opacity=".55"
        />
        <path
          :d="'M' + (50 + i * 41) + ' 82h26m-26 6h19'"
          stroke="#d5e2fa"
          stroke-width="3"
        />
      </g>
    </g>
    <g v-else-if="step === 2">
      <g v-for="(item, i) in ['产品参数', '品牌口径', '宣传用语']" :key="item">
        <text x="47" :y="64 + i * 21">{{ item }}</text>
        <rect
          x="92"
          :y="58 + i * 21"
          width="46"
          height="5"
          rx="2"
          fill="#ccdcff"
        />
        <circle cx="154" :cy="60 + i * 21" r="7" fill="#20bc99" />
        <path
          :d="'M151 ' + (60 + i * 21) + 'l2 2 4-4'"
          fill="none"
          stroke="white"
          stroke-width="1.6"
        />
      </g>
    </g>
    <g v-else-if="step === 3">
      <g v-for="(item, i) in ['央视网', '抖音', '快手']" :key="item">
        <rect
          :x="46 + i * 41"
          y="53"
          width="36"
          height="52"
          rx="5"
          fill="white"
        />
        <circle :cx="64 + i * 41" cy="64" r="9" :fill="colors[i]" />
        <text :x="64 + i * 41" y="71" fill="white" text-anchor="middle">
          {{ ["央", "抖", "快"][i] }}
        </text>
        <text :x="64 + i * 41" y="87" text-anchor="middle" font-size="7.5">
          {{ item }}
        </text>
      </g>
    </g>
    <g v-else>
      <path
        d="M46 92L68 76 90 82 112 63 135 68 164 44V111H46Z"
        fill="#c9e5ff"
      />
      <path
        d="M46 92L68 76 90 82 112 63 135 68 164 44"
        stroke="#4185fc"
        stroke-width="2.5"
        fill="none"
      />
      <circle
        cx="164"
        cy="44"
        r="5"
        fill="#4185fc"
        stroke="white"
        stroke-width="2"
      />
    </g>
    <g class="float">
      <rect x="4" y="91" width="112" height="39" rx="6" fill="white" />
      <template v-if="!step">
        <image
          v-for="(name, i) in ['豆包', 'DeepSeek', '通义千问', '腾讯元宝']"
          :key="name"
          :href="platformIcons[name]"
          :x="11 + i * 23"
          y="102"
          width="17"
          height="17"
        />
      </template>
      <template v-else>
        <circle
          cx="21"
          cy="111"
          r="9"
          :fill="step === 1 ? '#7961ed' : '#13b889'"
        />
        <path d="M17 111l3 3 5-6" stroke="white" stroke-width="2" fill="none" />
        <text x="36" y="115" font-size="11">{{ statuses[step] }}</text>
      </template>
    </g>
    <g v-if="outcomes[step]">
      <rect
        x="4"
        y="136"
        width="172"
        height="24"
        rx="6"
        fill="white"
        opacity=".9"
      />
      <text
        x="90"
        y="152"
        text-anchor="middle"
        font-size="12"
        :fill="step === 1 ? '#5341a9' : '#2157a1'"
      >
        {{ outcomes[step] }}
      </text>
    </g>
  </svg>
</template>

<script setup>
import { platformIcons } from "../../data/aiPlatforms";

defineProps({ step: Number });
const outcomes = {
  0: "品牌诊断报告 · GEO 优化方案",
  1: "内容选题清单 · 营销素材",
  4: "阶段效果报告 · 优化建议",
};
const titles = [
  "品牌推荐表现",
  "选择内容模板",
  "内容核验",
  "渠道发布",
  "推荐率变化",
];
const statuses = ["", "选型指南已生成", "审核通过", "多渠道已发布", "复测完成"];
const colors = ["#6497ff", "#9882ff", "#ff996d"];
</script>

<style scoped>
svg.revised-mini {
  position: absolute;
  right: 3%;
  bottom: 12px;
  width: min(41%, 178px);
  height: auto;
  font:
    9px "Microsoft YaHei",
    sans-serif;
  fill: #39587f;
  pointer-events: none;
}

.float {
  filter: drop-shadow(0 3px 4px #2454b51c);
}
</style>
