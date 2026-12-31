<template>
  <div class="carousel-dots" role="group" :aria-label="ariaLabel">
    <button
      v-for="(label, i) in labels"
      :key="i"
      type="button"
      :aria-label="label"
      :aria-pressed="modelValue === i"
      @click="$emit('update:modelValue', i)"
    >
      <span v-if="modelValue === i" class="carousel-fill" :style="{ transform: `scaleX(${0.12 + 0.88 * progress})` }" />
    </button>
    <button
      type="button"
      class="carousel-toggle"
      :aria-label="paused ? '播放' : '暂停'"
      @click="$emit('update:paused', !paused)"
    >{{ paused ? '▶' : 'Ⅱ' }}</button>
  </div>
</template>

<script setup>
defineProps({
  labels: { type: Array, required: true },
  modelValue: { type: Number, default: 0 },
  progress: { type: Number, default: 0 },
  paused: { type: Boolean, default: false },
  ariaLabel: { type: String, default: "轮播控制" }
});

defineEmits(["update:modelValue", "update:paused"]);
</script>

<style scoped>
.carousel-dots {
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 3;
}

.carousel-dots button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #4271ae;
  font: inherit;
  line-height: 1;
  cursor: pointer;
}

.carousel-dots button:not(.carousel-toggle) {
  position: relative;
}

.carousel-dots button:not(.carousel-toggle)::before {
  content: "";
  display: block;
  width: 100%;
  height: 4px;
  background: #afc8e8;
  border-radius: 3px;
}

.carousel-dots button[aria-pressed="true"]::before {
  background: #89bafa;
}

.carousel-fill {
  position: absolute;
  top: calc(50% - 2px);
  left: 0;
  width: 100%;
  height: 4px;
  border-radius: 3px;
  background: var(--blue, #0073f5);
  transform-origin: left center;
  will-change: transform;
}

.carousel-toggle {
  font-size: 14px;
}

@media (max-width: 740px) {
  .carousel-dots button {
    width: 29px;
  }
}
</style>
