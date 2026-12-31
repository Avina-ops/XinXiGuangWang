<template>
  <div class="mockup" aria-hidden="true">
    <div class="screen">
      <div class="bar">
        <i /><i /><i />
        <span>{{ label }}</span>
      </div>
      <div class="body">
        <div v-if="variant === 'content'" class="editor">
          <aside><i v-for="n in 3" :key="n" /></aside>
          <div class="doc">
            <b class="line" />
            <b class="line short" />
            <b class="line" />
            <span class="img" />
          </div>
        </div>
        <div v-else-if="variant === 'sales'" class="talk">
          <span class="in" />
          <span class="out" />
          <span class="in short" />
          <div class="reply"><i /><i class="short" /></div>
        </div>
        <template v-else-if="variant === 'analytics'">
          <div class="kpis"><i v-for="n in 4" :key="n" /></div>
          <div class="graph">
            <i
              v-for="(h, i) in [42, 64, 52, 78, 60, 88]"
              :key="i"
              :style="{ height: h + '%' }"
            />
          </div>
        </template>
        <template v-else>
          <b class="eyebrow" />
          <b class="line" />
          <b class="line short" />
          <span class="cta" />
          <div class="tiles"><i v-for="n in 3" :key="n" /></div>
        </template>
      </div>
    </div>
    <div class="side" :class="variant">
      <template v-if="variant === 'content'">
        <i v-for="n in 3" :key="n" />
      </template>
      <svg v-else-if="variant === 'analytics'" viewBox="0 0 100 40">
        <polyline points="2,32 20,22 38,27 58,11 78,17 98,5" />
      </svg>
      <template v-else-if="variant === 'sales'">
        <span class="avatar" />
        <span class="mini"><i /><i class="short" /></span>
      </template>
      <template v-else>
        <i
          v-for="(h, i) in [46, 72, 58]"
          :key="i"
          :style="{ height: h + '%' }"
        />
      </template>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, default: "新熙科技" },
  variant: { type: String, default: "leads" },
});
</script>

<style scoped>
.mockup {
  position: absolute;
  inset: 0;
  container-type: inline-size;
}

.screen {
  position: absolute;
  inset: 6% 7% 6% 7%;
  overflow: hidden;
  border-radius: 16px;
  background: white;
  box-shadow: 0 28px 60px -20px #12277d66;
  transform: perspective(1200px) rotateY(-15deg) rotateX(6deg) rotateZ(-1deg);
}

.bar {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 9%;
  padding: 0 12px;
  background: #f2f7ff;
  border-bottom: 1px solid #e2eeff;
}

.bar i {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffb3ae;
}

.bar i:nth-child(2) {
  background: #ffdf9e;
}

.bar i:nth-child(3) {
  background: #a9e8bd;
}

.bar span {
  margin-left: 6px;
  padding: 1px 10px;
  border: 1px solid #e3eeff;
  border-radius: 20px;
  background: white;
  color: #5c7ba8;
  font-size: clamp(8px, 2cqw, 11px);
  white-space: nowrap;
}

.body {
  display: flex;
  flex-direction: column;
  gap: 3cqw;
  height: 91%;
  padding: 7% 8% 6%;
}

.line {
  width: 92%;
  height: 4cqw;
  border-radius: 6px;
  background: linear-gradient(90deg, #16233f, #46699f);
}

.line.short {
  width: 62%;
}

.eyebrow {
  width: 34%;
  height: 1.6cqw;
  border-radius: 6px;
  background: var(--accent, #1672ff);
  opacity: 0.65;
}

.cta {
  width: 17cqw;
  height: 4.6cqw;
  border-radius: 20px;
  background: linear-gradient(120deg, var(--accent, #1672ff), #7cc0ff);
}

.tiles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.6cqw;
  margin-top: auto;
}

.tiles i {
  height: 14cqw;
  border: 1px solid #e4efff;
  border-radius: 10px;
  background: #f1f7ff;
}

.editor {
  display: grid;
  grid-template-columns: 16% 1fr;
  gap: 3.5cqw;
  height: 100%;
}

.editor aside {
  display: grid;
  align-content: start;
  gap: 2.4cqw;
  padding-top: 1cqw;
}

.editor aside i {
  height: 3cqw;
  border-radius: 6px;
  background: #e8f1fd;
}

.doc {
  display: flex;
  flex-direction: column;
  gap: 2.6cqw;
}

.doc .img {
  margin-top: auto;
  height: 26cqw;
  border-radius: 10px;
  background: linear-gradient(120deg, var(--accent, #1672ff), #b9e2ff);
  opacity: 0.85;
}

.talk {
  display: flex;
  flex-direction: column;
  gap: 2.6cqw;
  height: 100%;
}

.talk > span {
  height: 6.4cqw;
  border-radius: 10px;
  background: #eef4fd;
}

.talk .out {
  width: 62%;
  align-self: flex-end;
  background: linear-gradient(120deg, var(--accent, #1672ff), #8ec9ff);
}

.talk .short {
  width: 52%;
}

.reply {
  display: grid;
  gap: 1.8cqw;
  margin-top: auto;
  padding: 3cqw;
  border: 1px solid #e4efff;
  border-radius: 10px;
}

.reply i {
  height: 2.2cqw;
  border-radius: 6px;
  background: #dbe8fa;
}

.reply .short {
  width: 60%;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2.4cqw;
}

.kpis i {
  height: 9cqw;
  border: 1px solid #e4efff;
  border-radius: 8px;
  background: #f1f7ff;
}

.graph {
  display: flex;
  flex: 1;
  align-items: flex-end;
  gap: 2.4cqw;
  margin-top: 2cqw;
  border-bottom: 1px solid #e4efff;
}

.graph i {
  flex: 1;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, var(--accent, #1672ff), #b6e0ff);
}

.side {
  position: absolute;
  bottom: 6%;
  left: 0;
  display: flex;
  gap: 4px;
  width: 30%;
  height: 23%;
  padding: 10px 12px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 16px 34px -14px #12277d59;
  transform: rotate(-3deg);
}

.side.leads {
  align-items: flex-end;
}

.side.leads i {
  flex: 1;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, var(--accent, #1672ff), #a9d8ff);
}

.side.content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.side.content i {
  border-radius: 6px;
  background: var(--accent, #1672ff);
}

.side.content i:nth-child(2) {
  background: #ffd48a;
}

.side.content i:nth-child(3) {
  background: #9ff0d2;
}

.side.sales {
  align-items: center;
  gap: 8px;
}

.side.sales .avatar {
  flex: none;
  width: 7cqw;
  height: 7cqw;
  border-radius: 50%;
  background: linear-gradient(120deg, var(--accent, #1672ff), #9ad8ff);
}

.side.sales .mini {
  display: grid;
  flex: 1;
  gap: 6px;
}

.side.sales .mini i {
  height: 1.7cqw;
  border-radius: 6px;
  background: #dbe8fa;
}

.side.sales .mini .short {
  width: 58%;
}

.side.analytics {
  padding: 12px;
}

.side.analytics svg {
  width: 100%;
  height: 100%;
}

.side.analytics polyline {
  fill: none;
  stroke: var(--accent, #1672ff);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (prefers-reduced-motion: no-preference) {
  .side {
    animation: lift 6s ease-in-out infinite;
  }
}

@keyframes lift {
  50% {
    translate: 0 -6px;
  }
}
</style>
