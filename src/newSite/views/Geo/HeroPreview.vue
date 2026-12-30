<template>
  <div class="preview">
    <div v-if="slide === 0" class="platforms">
      <Panel title="品牌可见度" />
      <div class="icons">
        <img v-for="(src, name) in platformIcons" :key="name" :src="src" :alt="name" :title="name">
      </div>
    </div>
    <div v-else-if="slide === 1" class="card">
      <header>AI 推荐率对比<small>近 7 天</small></header>
      <div class="bars">
        <div v-for="[name, rate] in comparison" :key="name">
          <strong>{{ rate }}%</strong>
          <i :style="{ height: rate * 1.1 + '%' }"></i>
          {{ name }}
        </div>
      </div>
    </div>
    <div v-else class="card">
      <header>海外询盘 <strong>{{ inquiries }} 条</strong><small>近 30 天</small></header>
      <div class="world">
        <span v-for="[name, count, x, y] in regions" :key="name" :style="{ left: x + '%', top: y + '%' }">{{ name }}
          <b>{{ count }}</b></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { platformIcons } from "../../data/aiPlatforms";
import Panel from "./Panel.vue";

defineProps({ slide: Number });

// 轮播预览数据，上线前替换为核实后的业务数据。
const comparison = [
  ["您的品牌", 52],
  ["竞品 A", 41],
  ["竞品 B", 29]
];
const regions = [
  ["北美", 26, 21, 34],
  ["欧洲", 18, 52, 25],
  ["亚太", 12, 79, 57]
];
const inquiries = regions.reduce((total, region) => total + region[1], 0);
</script>

<style scoped>
.preview {
  position: relative;
  isolation: isolate;
  width: min(85%, 480px);
  margin: auto;
  container-type: inline-size;
  aspect-ratio: 1.25;
  min-height: 242px;
  display: grid;
  align-items: center;
  text-align: left;
}

.preview::before,
.preview::after {
  position: absolute;
  content: "";
  inset: 18% -19%;
  border: 1px solid #ffffffa6;
  border-radius: 50%;
  transform: rotate(-18deg);
  z-index: -1;
}

.preview::after {
  transform: rotate(24deg);
}

.platforms,
.card {
  font-size: 3.35cqw;
  min-width: 0;
}

.card,
.platforms .panel {
  outline: 1.6cqw solid #ffffff59;
  box-shadow: 0 4cqw 10cqw #2359bd20;
}

.platforms .panel {
  font-size: clamp(10px, 3cqw, 14px);
}

.icons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 2.4cqw 4cqw;
  border-radius: 3cqw;
  box-shadow: 0 2cqw 6cqw #2359bd22;
  margin: -2cqw -4cqw 0;
  position: relative;
}

.icons img {
  width: 6.6%;
  aspect-ratio: 1;
  object-fit: contain;
}

.card {
  background: linear-gradient(165deg, #fff 45%, #eef6ff);
  border-radius: 4cqw;
  padding: 5cqw;
  height: 65cqw;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  color: #243957;
}

header {
  display: flex;
  align-items: center;
  gap: 3cqw;
  font-weight: 600;
  font-size: 4cqw;
}

small {
  margin-left: auto;
  font-weight: 400;
  color: #627693;
  font-size: 3cqw;
}

strong {
  color: #1564ec;
  font: 700 6cqw/1.2 Arial, sans-serif;
}

.bars {
  flex: 1;
  display: flex;
  justify-content: space-around;
  background: repeating-linear-gradient(to top, transparent 0 9.7cqw, #dae7fa 9.7cqw 10cqw) center bottom 7cqw / 100% 40cqw no-repeat;
}

.bars div {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  gap: 1.6cqw;
  line-height: 5.4cqw;
}

.bars i {
  width: 13cqw;
  background: linear-gradient(#85baff, #c9e2ff);
  border-radius: 2cqw 2cqw 0 0;
}

.bars div:first-child i {
  background: linear-gradient(#145aff, #41acff);
}

.bars div:first-child {
  color: #125edc;
  font-weight: 600;
}

.bars div:not(:first-child) strong {
  color: #5275a7;
  font-size: 5cqw;
}

.world {
  position: relative;
  flex: 1;
  background: url(/website/geo-world.svg) center/contain no-repeat;
}

.world span {
  position: absolute;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 2cqw;
  box-shadow: 0 1cqw 4cqw #2760bd30;
  padding: 1cqw 2cqw;
  white-space: nowrap;
}

.world span::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 110%;
  width: 2cqw;
  height: 2cqw;
  background: #1672ff;
  border: 0.5cqw solid white;
  border-radius: 50%;
  box-shadow: 0 0 0 1cqw #1672ff30;
}

.world b {
  color: #1667ee;
  font-size: 4.4cqw;
}

@media (max-width: 900px) {
  .preview {
    width: min(90%, 460px);
  }
}
</style>
