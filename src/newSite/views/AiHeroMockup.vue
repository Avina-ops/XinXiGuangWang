<template>
  <div class="mockup" aria-hidden="true">
    <div class="screen">
      <div class="bar">
        <i /><i /><i />
        <span>{{ label }}</span>
      </div>
      <div class="body">
        <b class="eyebrow" />
        <b class="line" />
        <b class="line short" />
        <span class="cta" />
        <div class="tiles">
          <i v-for="n in 3" :key="n" />
        </div>
      </div>
    </div>
    <div class="float chart">
      <i v-for="h in [38, 66, 52, 88]" :key="h" :style="{ height: h + '%' }" />
    </div>
    <div class="float chat">
      <span class="avatar" />
      <div>
        <b />
        <b class="short" />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ label: { type: String, default: "新熙科技" } });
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
  gap: 3.4cqw;
  height: 91%;
  padding: 7% 8% 0;
}

.eyebrow {
  width: 34%;
  height: 1.6cqw;
  border-radius: 6px;
  background: var(--accent, #1672ff);
  opacity: 0.65;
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

.float {
  position: absolute;
  border-radius: 12px;
  background: white;
  box-shadow: 0 16px 34px -14px #12277d59;
}

.chart {
  top: 4%;
  right: 2%;
  display: flex;
  align-items: flex-end;
  gap: 5px;
  width: 26%;
  height: 27%;
  padding: 10px 12px;
  transform: rotate(4deg);
}

.chart i {
  width: 18%;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, var(--accent, #1672ff), #a9d8ff);
}

.chat {
  left: 0;
  bottom: 7%;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 44%;
  height: 21%;
  padding: 10px 12px;
  transform: rotate(-3deg);
}

.chat .avatar {
  flex: none;
  width: 7cqw;
  height: 7cqw;
  border-radius: 50%;
  background: linear-gradient(120deg, var(--accent, #1672ff), #9ad8ff);
}

.chat div {
  display: grid;
  flex: 1;
  gap: 6px;
}

.chat b {
  height: 1.7cqw;
  border-radius: 6px;
  background: #dbe8fa;
}

.chat b.short {
  width: 58%;
}

@media (prefers-reduced-motion: no-preference) {
  .float {
    animation: lift 6s ease-in-out infinite;
  }

  .chat {
    animation-delay: -3s;
  }
}

@keyframes lift {
  50% {
    translate: 0 -6px;
  }
}
</style>
