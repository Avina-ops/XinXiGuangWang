<template>
  <div class="canvas" :style="{ '--hue': result.hue }">
    <div v-if="result.kind === 'creative'" class="gallery">
      <div v-for="(label,i) in result.labels" :key="label" class="poster">
        <div class="paper">
          <small>{{ result.kicker }}</small>
          <strong>{{ result.title }}</strong>
          <svg viewBox="0 0 180 155" aria-hidden="true">
            <ellipse cx="90" cy="134" rx="63" ry="10" fill="#2737b1" opacity=".14"/>
            <circle cx="90" cy="75" r="65" fill="#ffffff" opacity=".5"/>
            <g v-if="sector==='fashion'" stroke="#5264bc" stroke-width="2">
              <path d="M68 24 40 34 10 69 33 88 49 72 48 131H132L131 72 147 88 170 69 140 34 112 24Q90 51 68 24" fill="#6580ed"/>
              <path d="M48 105H132M48 112H132M68 24Q90 64 112 24" stroke="white" stroke-width="4" fill="none"/>
              <path d="M102 63H122V78L112 84 102 78Z" fill="#d2e6ff"/>
            </g>
            <g v-else-if="sector==='grocery'||sector==='dining'">
              <ellipse cx="90" cy="93" rx="78" ry="45" fill="white"/>
              <ellipse cx="90" cy="88" rx="66" ry="36" fill="#ffeac3"/>
              <circle v-for="(pt,k) in [[60,83],[95,60],[120,89],[82,98]]" :key="k" :cx="pt[0]" :cy="pt[1]" r="23" :fill="['#ff923d','#ffc446','#ff6c46','#ffac2d'][k]"/>
              <path d="M88 54Q83 22 48 29Q59 53 88 54M90 51Q122 50 127 19Q95 21 90 51" fill="#48ac74"/>
            </g>
            <component v-else :is="icon" x="48" y="32" width="84" height="84" />
          </svg>
          <i v-if="i===1">▶</i>
        </div>
        <span>{{ label }}</span>
      </div>
    </div>
    <div v-else class="report">
      <header><component :is="icon" />{{ result.title }}</header>
      <div v-if="result.kind==='ring'" class="distribution">
        <div class="ring" :style="{ '--split': result.rows[0][1]/total*100+'%' }">
          <div><strong>{{ total }}</strong>{{ result.unit }}</div>
        </div>
        <div class="legend">
          <div v-for="[label,num] in result.rows" :key="label"><span>{{ label }}</span><b>{{ num }}</b></div>
        </div>
      </div>
      <div v-else-if="result.kind==='bars'" class="bars">
        <div v-for="[label,num] in result.rows" :key="label">
          <span>{{ label }}</span><div><i :style="{width:100*num/result.rows[0][1]+'%'}"/></div><b>{{ num }}</b>
        </div>
      </div>
      <div v-else class="ticket">
        <div v-for="[label,value] in result.rows" :key="label"><span>{{ label }}</span><b>{{ value }}</b></div>
      </div>
    </div>
    <div class="badge"><span>✓</span>{{ result.note }}</div>
    <small class="example">场景示例</small>
  </div>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({ sector: String, icon: Object });
const samples = {
  manufacturing: {kind:"ring",title:"设备采购询价",unit:"本周询价",rows:[["已分配",36],["待分配",6]],note:"华东区 · 12 条新询价"},
  retail: {kind:"creative",kicker:"NEW COLLECTION",title:"春季上新",labels:["新品海报","发布短片","商品主图"],note:"1 份资料 · 3 种素材"},
  healthcare: {title:"科普内容审核",rows:[["稿件","健康科普问答"],["引用资料","3 处可查"],["专业复核","已完成"]],note:"发布版本已确认",hue:174},
  education: {kind:"bars",title:"试听转化进度",rows:[["课程咨询",120],["预约试听",80],["到课学员",64]],note:"预约到课率 80%",hue:228},
  local: {kind:"ring",title:"门店预约",unit:"今日预约",rows:[["门店已确认",24],["待回电",6]],note:"城南店 · 新增预约",hue:185},
  business: {title:"顾问数字名片",rows:[["服务方向","企业数字化咨询"],["客户关注","系统集成案例"],["回访时间","明天 10:00"]],note:"已分配专属顾问"},
  fashion: {kind:"creative",title:"轻盈入夏",kicker:"SUMMER EDIT",labels:["搭配海报","上新视频","导购配图"],hue:245,note:"门店上新素材已备齐"},
  fmcg: {kind:"bars",title:"区域招商进度",rows:[["目标经销商",96],["意向合作",42],["已寄样",18]],note:"18 家待跟进试销反馈",hue:192},
  wholesale: {title:"批量询价单",rows:[["采购品类","商用照明"],["规格与数量","18 W × 500 件"],["收货地区","江苏苏州"]],note:"询价信息已齐全"},
  dining: {kind:"creative",title:"今日招牌",kicker:"CHEF’S SPECIAL",labels:["门店海报","菜品短片","聚餐推荐"],hue:24,note:"3 家门店同步推广"},
  mall: {kind:"bars",title:"周末活动咨询量",rows:[["亲子体验",168],["美食特惠",124],["新品首发",82]],note:"亲子体验咨询最多",hue:252},
  renovation: {title:"量房预约",rows:[["房屋户型","三室两厅 · 108 ㎡"],["意向风格","现代简约"],["预约时间","周六 14:00"]],note:"已提醒设计师确认",hue:195},
  grocery: {kind:"creative",title:"鲜果到店",kicker:"FRESH PICKS",labels:["特惠海报","到货短片","社群配图"],note:"今日特惠 · 城东店",hue:157},
  foreignTrade: {title:"海外采购询盘",rows:[["采购数量","2,000 件"],["目的港","汉堡 · 德国"],["期望交期","30 天内"]],note:"英文报价邮件待确认",hue:210}
};
const result = computed(() => ({hue:215,...samples[props.sector]}));
const total = computed(() => result.value.rows.reduce((sum,row) => sum + row[1],0));
</script>

<style scoped>
.canvas{position:relative;container-type:inline-size;aspect-ratio:1.58;display:grid;place-items:center;--ink:hsl(var(--hue) 79% 47%);--ice:hsl(var(--hue) 95% 91%);background:radial-gradient(ellipse,var(--ice),transparent 70%);color:#17305a}
.report,.badge,.paper{box-shadow:0 2cqw 6cqw #145aa523,0 0 0 .65cqw #ffffff5e;border:1px solid white}
.report{width:76%;padding:4cqw 5cqw 5cqw;border-radius:2.8cqw;background:linear-gradient(130deg,#fff,#ffffffcf);font-size:2.65cqw}
header,.badge,.legend div,.ticket div,.bars>div,.distribution{display:flex;align-items:center}
header{gap:1.5cqw;font-weight:650;font-size:3.2cqw;margin-bottom:3cqw}
header svg{width:4cqw;color:var(--ink)}
.distribution{justify-content:space-around}
.ring,.ring div,.badge span,.paper i{display:grid;place-content:center;border-radius:50%;text-align:center}
.ring{height:27cqw;width:27cqw;background:conic-gradient(var(--ink) var(--split),#67dcf3 0)}
.ring div{background:white;height:20cqw;width:20cqw;font-size:2.2cqw}
.ring strong{font-size:5.8cqw;line-height:1.15}
.legend{width:28cqw}
.legend div,.ticket div{justify-content:space-between;padding:2cqw 0;border-bottom:1px solid #e6eef8}
.legend span:before{content:"";display:inline-block;width:1.4cqw;height:1.4cqw;background:var(--ink);border-radius:50%;margin-right:1cqw}
.legend div+div span:before{background:#67dcf3}
.ticket span{color:#657692}
.bars>div{gap:2cqw;line-height:8cqw}
.bars span{width:16cqw}
.bars>div>div{flex:1;background:#edf3fc;border-radius:2cqw}
.bars i{display:block;height:2.6cqw;background:linear-gradient(90deg,var(--ink),#68d4fc);border-radius:2cqw}
.bars b{width:6cqw;text-align:right}
.badge{position:absolute;bottom:9%;right:6%;gap:1.5cqw;background:white;color:#123765;border-radius:1.6cqw;padding:2cqw 3cqw;font-size:2.65cqw;font-weight:600}
.badge span{color:white;background:#08b995;width:3.5cqw;height:3.5cqw}
.example{position:absolute;left:8%;bottom:5%;font-size:2cqw;color:#647590}
.gallery{display:flex;align-items:center;gap:2cqw;text-align:center;transform:translateY(-3cqw)}
.poster{width:25cqw;font-size:2.3cqw}
.poster:nth-child(2){width:28cqw}
.paper{position:relative;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(150deg,#fff,var(--ice) 52%,hsl(var(--hue) 90% 75%));border-radius:1.7cqw;margin-bottom:1.5cqw;height:33cqw;color:var(--ink)}
.poster:nth-child(2) .paper{height:41cqw;background:linear-gradient(150deg,var(--ice),var(--ink))}
.poster:last-child .paper{height:25cqw}
.paper small{font-size:1.5cqw;letter-spacing:.13em}
.paper strong{font-size:3.6cqw}
.paper svg{height:60%;width:100%}
.paper i{position:absolute;top:49%;left:36%;width:8cqw;height:8cqw;background:#112b6680;border:1px solid white;color:white;font-style:normal}
@media(prefers-reduced-motion:no-preference){.report,.gallery,.badge{animation:enter .45s ease both}.badge{animation-delay:.15s}@keyframes enter{from{opacity:0;translate:0 10px}}}
</style>
