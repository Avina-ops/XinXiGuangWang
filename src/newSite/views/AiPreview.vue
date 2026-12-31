<template>
  <div class="preview" role="group" :aria-label="item.title">
    <div class="panel">
      <div class="head"><b>✦　{{ item.title }}</b><small>展示示例</small></div>
      <div class="body">
        <template v-if="item.type === 'buyers'">
          <div class="query">⌕　华东地区 · 工业设备采购企业</div>
          <div v-for="(name, i) in companies" :key="name" class="row">
            <span>{{ name }}</span><small>{{ ['近期采购', '业务扩张', '新增项目'][i] }}</small>
            <meter min="0" max="100" :value="[96, 92, 89][i]" /><b>{{ [96, 92, 89][i] }}%</b>
          </div>
        </template>
        <div v-else-if="item.type === 'channels'" class="columns">
          <div>
            <div
              v-for="s in ['企业官网　12', 'B2B 平台　9', '短视频　　7', '数字名片　4']"
              :key="s"
              class="row"
            >{{ s }} 条</div>
          </div>
          <div class="ring">32<br />新商机</div>
        </div>
        <div v-else-if="item.type === 'world'" class="columns">
          <img src="/website/global.webp" alt="" />
          <div>
            <b>海外采购需求</b>
            <div
              v-for="s in ['德国　产品选型', '巴西　样品报价', '泰国　交付周期']"
              :key="s"
              class="row"
            >{{ s }}</div>
          </div>
        </div>
        <div v-else-if="item.type === 'knowledge'" class="columns">
          <div class="query">企业知识库<p>✓　选型指南</p><p>✓　技术参数</p>✓　产品手册</div>
          <div><b>工业泵选型指南</b><p>如何选择耐腐蚀材质？先确认介质、浓度和使用温度，再对照材料适用范围。</p><b>引用 · 产品手册第 6 页</b></div>
        </div>
        <div v-else-if="works[item.type]" class="posters" :class="'work-'+item.type">
          <div v-for="(s, i) in works[item.type]" :key="s">
            <small>0{{ i + 1 }} / INDUSTRY</small>{{ s }}
            <span v-if="item.type === 'studio' && i === 1">▶</span>
          </div>
        </div>
        <template v-else-if="item.type === 'video'">
          <div class="video">▷　智能制造 · Smart Manufacturing</div>
          <div class="track">00:08　┃　产品展示　　　┃　技术讲解</div>
          <div class="wave">
            <i
              v-for="n in 72"
              :key="n"
              :style="{ height: 20 + 75 * Math.abs(Math.sin(n * 1.32) * Math.cos(n * 0.19)) + '%' }"
            />
          </div>
        </template>
        <div v-else-if="item.type === 'board'" class="columns board">
          <div v-for="(s, i) in ['需求确认', '方案报价', '商务洽谈']" :key="s">
            <b>{{ s }}</b><p>{{ companies[i] }}<br />工业泵采购</p><small>{{ ['核对参数', '已报价 5 天', '确认交期'][i] }}</small>
          </div>
        </div>
        <template v-else-if="item.type === 'profile'">
          <div class="stats"><span v-for="s in ['新增线索 86', '待跟进 32', '重点商机 18']" :key="s">{{ s }}</span></div>
          <h3>华东精密机械　 <small>方案沟通中</small></h3>
          <div class="row">客户来源 <b>官网产品咨询</b></div><div class="row">采购需求 <b>工业泵 · 选型与报价</b></div>
        </template>
        <template v-else-if="item.type === 'trend'">
          <div class="stats"><span v-for="s in ['投入 12.8 万', '商机 480', '成交 164 万']" :key="s">{{ s }}</span></div>
          <div class="row">有效线索趋势 · 近七日</div>
          <svg viewBox="0 0 400 100" width="100%">
            <g stroke="#e3eafa"><path d="M0 10H400M0 50H400M0 90H400" /></g>
            <g>
              <path
                d="M0 84L65 56 130 68 195 33 260 46 325 27 398 6V100H0Z"
                fill="currentColor"
                opacity="0.1"
              />
              <path
                d="M0 84L65 56 130 68 195 33 260 46 325 27 398 6"
                stroke="currentColor"
                fill="none"
                stroke-width="4"
              />
            </g>
          </svg>
        </template>
        <div v-else-if="item.type === 'goal'" class="goal">
          <span>已成交 164 万元</span><b>82%</b>
          <div><i /></div>
          <small>月度目标 200 万元</small>
        </div>
        <template v-else-if="item.type === 'list'">
          <div v-for="row in item.rows" :key="row" class="row fact">
            {{ row.split("|")[0] }} <b>{{ row.split("|")[1] }}</b>
          </div>
        </template>
        <template v-else-if="item.type === 'letter'">
          <h3>{{ item.rows[0] }}</h3><p class="letter">{{ item.rows[1] }}</p>
        </template>
        <template v-else-if="item.type === 'chat'">
          <div class="query">{{ item.rows[0] }}</div>
          <h3>✦　{{ item.rows[1] }}</h3>
          <p>{{ item.rows[2] }}</p>
        </template>
        <div v-else-if="item.type === 'funnel'" class="funnel">
          <div
            v-for="(step, i) in ['客户线索　1,200', '有效商机　480', '方案报价　240', '商务洽谈　120', '成交　60']"
            :key="step"
            :style="{ width: 94 - i * 15 + '%', opacity: 1 - i * 0.08 }"
          >{{ step }}</div>
        </div>
        <template v-else-if="item.type === 'bars'">
          <div class="row"><span>销售团队</span><span>首次响应</span><span>报价转成交</span></div>
          <div v-for="[team,time,rate] in teams" :key="team" class="row">
            <b>{{ team }}</b><span>{{ time }} 分钟</span><b>{{ rate }}%</b>
          </div>
          <p>商机贡献最高的素材 · 设备演示短片</p>
        </template>
        <template v-else-if="item.type === 'cost'">
          <div v-for="[label, num] in costs" :key="label" class="bar">
            <span>{{ label }}</span>
            <i :style="{ width: num / 5 + 'cqw' }"></i>
            <b>{{ item.type === 'cost' ? '¥' + num : num + ' 条' }}</b>
          </div>
        </template>
      </div>
    </div>
    <div class="tag"><small>{{ item.badge }}</small><b>{{ item.value }}</b></div>
  </div>
</template>

<script setup>
defineProps({ item: { type: Object, required: true } });

const companies = ["华东精密机械", "远景工业设备", "江南智能装备"];
const works = {
  studio: ["产品海报", "演示视频", "推广图文"],
  languages: ["智能制造", "Smart Factory", "Intelligente Fabrik"],
  posters: ["社交海报", "产品主图", "官网横幅"]
};
const costs = [["官网营销", 120], ["B2B 平台", 180], ["短视频", 200]];
const teams = [['销售一组',12,30],['销售二组',26,20]];
</script>

<style scoped>
.preview {
  container-type: inline-size;
  position: relative;
  width: 100%;
  aspect-ratio: 1.55;
  color: #263958;
  text-align: left;
}

.panel,
.tag {
  position: absolute;
  background: #ffffffef;
  border: 1px solid white;
  box-shadow: 0 3cqw 7cqw #17347520, 0 0 0 0.8cqw #ffffff55;
  border-radius: 2.6cqw;
  font-size: 2.55cqw;
  line-height: 1.5;
}

.panel {
  inset: 5% 8% 10% 7%;
  overflow: hidden;
}

.head,
.row,
.stats,
.columns,
.posters,
.wave {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.head {
  padding: 2cqw 4cqw;
  background: linear-gradient(115deg, var(--tint), #f6faff);
  font-size: 3cqw;
}

small {
  font-size: 2.2cqw;
  color: #536682;
}

.body {
  padding: 3cqw 4cqw;
}

.tag {
  right: 1%;
  bottom: 3%;
  padding: 1.6cqw 3cqw;
  border-radius: 2cqw;
}

.tag b {
  display: block;
  font-size: 3cqw;
}

b,
h3,
svg,
.query,
.stats {
  color: var(--accent);
}

h3,
p {
  margin: 2cqw 0;
}

.row {
  padding: 1.55cqw 0;
  border-bottom: 1px solid #edf1fa;
}

.query,
.stats,
.board > div,
.track {
  padding: 2cqw;
  border-radius: 1.4cqw;
  background: color-mix(in srgb, var(--tint) 40%, white);
}

meter {
  width: 17cqw;
  height: 2cqw;
  accent-color: var(--accent);
}

.columns {
  gap: 3cqw;
  min-height: 33cqw;
}

.columns > * {
  flex: 1;
  min-width: 0;
}

img {
  width: 49%;
  height: 29cqw;
  object-fit: cover;
  border-radius: 2cqw;
}

.ring {
  display: grid;
  place-content: center;
  text-align: center;
  height: 30cqw;
  background: radial-gradient(circle, white 46%, transparent 47%),
    conic-gradient(var(--accent) 38%, #42bdda 38% 66%, #91d6fc 66% 88%, #deeafa 88%);
  max-width: 30cqw;
  border-radius: 50%;
  margin: auto;
  color: var(--accent);
  font-weight: bold;
}

.posters {
  gap: 2cqw;
  align-items: flex-end;
  height: 34cqw;
}

.posters div,
.video {
  background: radial-gradient(ellipse at 64% 95%, #4634bc 19%, #bc99ff 30%, #fff9 33%, transparent 34%),
    linear-gradient(150deg, #231678, #9167f8 60%, #ffb5f4);
  color: white;
  border-radius: 1cqw;
  padding: 2cqw;
  font-size: 3cqw;
  font-weight: bold;
  flex: 1;
  height: 100%;
}

.posters div:nth-child(2) {
  height: 26cqw;
  filter: hue-rotate(-45deg);
}

.posters div:last-child {
  height: 20cqw;
  filter: hue-rotate(45deg);
}

.posters small {
  display: block;
  font-size: 1.4cqw;
  color: white;
}

.video {
  height: 20cqw;
  display: grid;
  place-content: center;
  background: linear-gradient(90deg, #181344dc, #4b399680),
    url("/website/global.webp") center/cover;
}

.track {
  padding: 0.7cqw;
  margin: 1cqw 0;
  font-size: 2cqw;
}

.wave {
  height: 5cqw;
}

.wave i {
  width: 0.55cqw;
  background: var(--accent);
}

.fact {
  padding: 3cqw 0;
}

.letter {
  line-height: 1.9;
}

.bar {
  display: flex;
  align-items: center;
  gap: 2cqw;
  height: 10cqw;
}

.bar span {
  width: 18cqw;
}

.bar i {
  height: 3cqw;
  border-radius: 0.6cqw;
  background: linear-gradient(90deg, var(--accent), #879eff);
}

.funnel div {
  margin: 0 auto 0.65cqw;
  background: var(--accent);
  color: white;
  text-align: center;
  line-height: 6cqw;
  border-radius: 0.8cqw;
}

.posters div:nth-child(n) {
  background: linear-gradient(160deg, #161244dc, transparent 80%),
    url("/website/industry.webp") center/cover;
  filter: none;
}

.posters div:nth-child(2) {
  background-position: 30% center;
}

.posters div:last-child {
  background-position: 80% center;
}

.posters span {
  display: grid;
  place-items: center;
  background: #ffffff40;
  border: 1px solid white;
  width: 7cqw;
  height: 7cqw;
  margin: 3cqw auto;
  border-radius: 50%;
}

.work-languages div:nth-child(n) {
  height: 32cqw;
  font-size: 2.5cqw;
}

@media (prefers-reduced-motion: no-preference) {
  .panel,
  .tag,
  svg {
    animation: enter 0.55s both;
  }

  .tag,
  svg {
    animation-delay: 0.16s;
  }

  @keyframes enter {
    from {
      opacity: 0;
      transform: translateY(3cqw);
    }
  }
}
.goal {padding:5cqw 1cqw;font-size:3cqw}
.goal b {float:right;font-size:4cqw}
.goal div {margin:4cqw 0 2cqw;background:#e5ebff;border-radius:2cqw}
.goal i {display:block;width:82%;height:3cqw;border-radius:inherit;background:linear-gradient(90deg,var(--accent),#809cff)}
.work-posters div:nth-child(2) {height:23cqw}
.work-posters div:last-child {height:15cqw;flex:1.5}
</style>
