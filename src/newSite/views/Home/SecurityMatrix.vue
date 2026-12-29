<template>
  <div class="security" @keydown.esc="active = null">
    <aside>
      <h3>{{ content.heading }}</h3>
      <div><strong>{{ count }}</strong> 项<span>数据安全与隐私保护要求</span></div>
      <div><strong>{{ content.rows.length }}</strong> 大<span>核心安全保障维度</span></div>
    </aside>
    <div class="dimensions">
      <button v-for="(row, i) in content.rows" :key="row.name" :aria-expanded="active === i"
        :aria-controls="'security-detail-' + i" @pointerenter="$event.pointerType === 'mouse' && (active = i)"
        @pointerleave="$event.pointerType === 'mouse' && (active = null)"
        @click="active = $event.pointerType === 'mouse' || active !== i ? i : null"
        @blur="active === i && (active = null)">
        <span class="symbol" aria-hidden="true">
          <component :is="icons[i]" />
        </span>
        <span class="label">{{ row.name }}</span>
        <span :id="'security-detail-' + i" class="description" :aria-hidden="active !== i">{{ row.description }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import {
  Files, Key, Hide, Lock, Cpu, DocumentChecked, Refresh, Connection
} from "@element-plus/icons-vue";

const props = defineProps({ content: { type: Object, required: true } });
const icons = [Files, Key, Hide, Lock, Cpu, DocumentChecked, Refresh, Connection];
const count = computed(() => new Set(props.content.rows.flatMap((row) => row.requirements)).size);
const active = ref(null);
</script>

<style scoped>
.security {
  display: grid;
  grid-template-columns: 24% 1fr;
  background: #141b2780;
  border-radius: 5px;
  overflow: hidden;
}

aside {
  display: grid;
  align-content: space-evenly;
  padding: 16px clamp(18px, 2.4vw, 38px);
  text-align: left;
  background: linear-gradient(145deg, transparent 55%, #ffffff0d 55% 73%, transparent 73%),
    linear-gradient(35deg, #0054db, #009cff);
}

h3 {
  margin: 0;
  font-size: 21px;
  font-weight: 600;
}

aside strong {
  font: 500 46px/1.1 Arial;
}

aside span {
  display: block;
  font-size: 14px;
  margin-top: 5px;
}

.dimensions {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
}

button {
  position: relative;
  min-height: 202px;
  background: #ffffff0c;
  border: none;
  color: white;
  font: inherit;
  cursor: pointer;
}

button:nth-child(4n + 1),
button:nth-child(4n + 3) {
  background: #ffffff15;
}

button:nth-child(n + 5) {
  box-shadow: inset 0 0 0 300px #050e191f;
}

button:focus-visible {
  outline: 2px solid #77dcff;
  outline-offset: -3px;
}

.symbol {
  display: grid;
  place-items: center;
  position: relative;
  margin: 0 auto 18px;
  width: 44px;
  height: 44px;
  isolation: isolate;
}

.symbol::before,
.symbol::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: 13px;
  background: linear-gradient(135deg, #63d9ff, #095aff 70%);
  transform: translate(-6px, -4px) rotate(-12deg);
}

.symbol::after {
  transform: translate(4px, 4px);
  background: linear-gradient(135deg, #d4ecff9c, #546fb788);
  border: 1px solid #ffffff69;
  backdrop-filter: blur(5px);
}

.symbol svg {
  width: 25px;
  height: 25px;
  transform: translate(4px, 4px);
}

.label {
  display: block;
  font-weight: 500;
}

.description {
  position: absolute;
  inset: 50% 14px auto;
  font-size: 14px;
  line-height: 1.6;
  color: #e1efff;
  visibility: hidden;
  opacity: 0;
}

button[aria-expanded=true] {
  background: #144b8f;
}

button[aria-expanded=true] .symbol {
  transform: translateY(-37px) scale(.7);
}

button[aria-expanded=true] .label {
  transform: translateY(-48px);
}

button[aria-expanded=true] .description {
  visibility: visible;
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {

  button,
  .symbol,
  .label,
  .description {
    transition: transform .24s, opacity .2s, background-color .24s;
  }
}

@media (max-width: 1050px) {
  .security {
    grid-template-columns: 1fr;
  }

  aside {
    grid-template-columns: 1fr 1fr 1fr;
    align-items: center;
    padding: 24px;
    text-align: center;
  }
}

@media (max-width: 820px) {
  .dimensions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  aside {
    grid-template-columns: 1fr 1fr;
    gap: 16px 4px;
    padding: 20px 8px;
  }

  h3 {
    grid-column: 1 / -1;
    font-size: 19px;
  }

  aside strong {
    font-size: 36px;
  }

  aside span {
    font-size: 12px;
  }

  button {
    min-height: 212px;
    font-size: 15px;
  }

  .description {
    inset: 47% 9px auto;
    font-size: 13px;
  }
}
</style>
