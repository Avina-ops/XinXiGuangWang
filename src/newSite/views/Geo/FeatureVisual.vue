<template>
  <div v-if="!mode" class="insights">
    <Panel compare title="AI 搜索 · 选型问题" />
    <div class="topics">社媒讨论样本<span
      v-for="word in ['材质', '适用介质', '交付周期']"
      :key="word"
    >{{ word }}</span></div>
  </div>
  <div v-else class="scene" :class="'mode' + mode">
    <div v-for="(item, j) in items" :key="item" class="node">
      <component :is="icons[mode][j]" aria-hidden="true" />
      <b>{{ item.split(' · ')[0] }}</b>
      <span v-if="item.includes(' · ')">{{ item.split(' · ')[1] }}</span>
    </div>
  </div>
</template>

<script setup>
import {
  ChatDotRound,
  CircleCheck,
  Document,
  Files,
  FolderOpened,
  Link,
  List,
  Phone,
  Picture,
  Reading,
  Search,
  Tickets,
  Trophy,
  User,
  VideoCamera,
  Warning
} from "@element-plus/icons-vue";
import Panel from "./Panel.vue";

defineProps({ mode: Number, items: Array });

const icons = [
  [],
  [ChatDotRound, Document, Link],
  [Warning, Files, CircleCheck],
  [Search, List, User],
  [FolderOpened, Reading, Picture, VideoCamera],
  [Reading, Tickets, Phone, Trophy]
];
</script>

<style scoped>
.insights, .scene {
  min-width: 0;
  container-type: inline-size;
  border-radius: 14px;
  background: linear-gradient(130deg, #f5f9ff, #eaf1ff);
  color: #253c63;
}

.insights .panel {
  background: transparent;
  box-shadow: none;
  border: none;
  font-size: clamp(10px, 2.5cqw, 12px);
  padding: 1.2em 1.4em .6em;
}

.insights :deep(.numbers div) {
  background: white;
}

.insights :deep(.numbers div:nth-child(2) b) {
  color: #db5946;
}

.insights :deep(.numbers div:last-child b) {
  color: #7754d6;
}

.topics {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2%;
  padding: 6px 0 14px;
  font-size: clamp(10px, 3cqw, 12px);
}

.topics span {
  padding: 3px 2%;
  background: white;
  color: #325fc7;
  border-radius: 20px;
}

.topics span:nth-child(2) {
  color: #7844c4;
}

.topics span:last-child {
  color: #b7552c;
}

.scene {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 188px;
  gap: 10px;
  padding: 16px;
}

.node {
  --accent: #2868f3;
  display: flex;
  align-items: center;
  gap: 9px;
  background: white;
  box-shadow: 0 6px 16px #31529a11;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.5;
}

.node:nth-child(2) {
  --accent: #8051de;
}

.node:nth-child(3) {
  --accent: #10846c;
}

.node:nth-child(4) {
  --accent: #dc604a;
}

.node svg {
  flex: none;
  width: 32px;
  height: 32px;
  padding: 6px;
  border-radius: 10px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, white);
}

.node b {
  font-weight: 600;
}

.node span {
  color: #536786;
}

.mode1, .mode3, .mode5 {
  flex-direction: column;
}

.mode1 .node, .mode3 .node {
  width: 90%;
  padding: 5px 12px;
}

.mode1 .node:first-child {
  align-self: flex-start;
}

.mode1 .node:last-child {
  align-self: flex-end;
}

.mode2 {
  background: linear-gradient(125deg, #f4f6ff, #eeedff);
}

.mode2 .node, .mode4 .node {
  flex: 1;
  flex-direction: column;
  padding: 16px 3px;
  gap: 5px;
  text-align: center;
}

.mode2 .node:first-child, .mode3 .node:first-child {
  --accent: #d97825;
}

.mode2 .node svg, .mode4 .node svg {
  height: 40px;
  width: 40px;
  padding: 9px;
  margin-bottom: 4px;
  border-radius: 13px;
}

.mode2 .node:last-child {
  box-shadow: inset 0 -3px #54c5a8, 0 6px 18px #26776515;
}

.mode3 {
  background: linear-gradient(135deg, #f5f8ff, #edeaff);
}

.mode3 .node b {
  color: var(--accent);
}

.mode3 .node:last-child {
  --accent: #2868f3;
}

.mode3 .node:nth-child(2) {
  transform: translateX(4%);
  box-shadow: 0 5px 16px #6841d61c;
}

.mode4 {
  flex-wrap: wrap;
}

.mode4 .node:nth-child(odd) {
  transform: translateY(-6px);
}

.mode4 .node:nth-child(even) {
  transform: translateY(6px);
}

.mode5 {
  gap: 6px;
}

.mode5 .node {
  width: 96%;
  color: white;
  background: linear-gradient(105deg, var(--accent), color-mix(in srgb, var(--accent) 74%, white));
  padding: 5px;
  justify-content: center;
  border-radius: 7px;
}

.mode5 .node:nth-child(2) {
  width: 81%;
  --accent: #505be2;
}

.mode5 .node:nth-child(3) {
  width: 66%;
  --accent: #7950cb;
}

.mode5 .node:last-child {
  width: 51%;
  --accent: #ad4883;
}

.mode5 .node svg {
  width: 19px;
  height: 19px;
  color: white;
  background: none;
  padding: 0;
}

@container (max-width: 390px) {
  .node {
    font-size: 12px;
    gap: 4px;
  }

  .mode1 .node, .mode3 .node {
    width: 100%;
    padding: 6px;
  }

  .mode3 .node:nth-child(2), .mode4 .node:nth-child(n) {
    transform: none;
  }

  .mode4 .node {
    flex: 1 0 43%;
    padding: 10px 2px;
  }

  .mode2 .node span {
    min-height: 3em;
  }
}

@container (max-width: 300px) {
  .mode1 .node, .mode3 .node {
    display: grid;
    grid-template-columns: auto 1fr;
  }

  .node svg {
    grid-row: span 2;
  }
}

@media (max-width: 1000px) {
  .scene {
    padding: 12px;
    gap: 6px;
  }
}
</style>
