<template>
  <div class="art-stage">
    <div class="halo"></div>
    <div class="floor"></div>
    <Transition name="swap">
      <div :key="scene" class="object" role="img" :aria-label="labels[scene]">
        <div
          class="sprite"
          :class="{ growth: scene >= 9 }"
          :style="{ backgroundPosition: positions[scene] }"
        ></div>
      </div>
    </Transition>
    <i class="spark"></i><i class="bubble"></i><i class="gem"></i>
    <div v-if="scenes.length > 1" class="switches">
      <CarouselDots
        v-model="index"
        v-model:paused="paused"
        :labels="scenes.map((s) => labels[s] ?? `场景 ${s}`)"
        :progress="progress"
        aria-label="场景轮播控制"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import CarouselDots from "../../layout/CarouselDots.vue";
import { useCarousel } from "../../layout/useCarousel";

const props = defineProps({
  slide: { type: Number, default: 0 },
  scenes: { type: Array, default: () => [] },
});
const labels = [
  "AI 搜索助手",
  "品牌竞争排名",
  "全球采购航线",
  "智能分析工作台",
  "专属运营顾问",
  "全球贸易",
  "品牌诊断报告",
  "海外增长",
  "企业知识库",
  "客户与销售商机增长",
  "AI 营销策略与优先任务",
  "智能助手创作图文与视频",
  "多渠道内容发布与排期",
];
const positions = [
  "0% 0%",
  "50% 0%",
  "100% 0%",
  "0% 50%",
  "50% 50%",
  "100% 50%",
  "0% 100%",
  "50% 100%",
  "100% 100%",
  "0% 0%",
  "100% 0%",
  "0% 100%",
  "100% 100%",
];
const { slide: index, paused, progress } = useCarousel(() => props.scenes);
const scene = computed(() => props.scenes[index.value] ?? props.slide);
</script>

<style scoped>
.art-stage {
  width: min(100%, var(--hero-art-width));
  aspect-ratio: var(--hero-art-ratio);
  position: relative;
  margin: auto;
  isolation: isolate;
}

.halo,
.floor,
.object,
.spark,
.bubble,
.gem {
  position: absolute;
  pointer-events: none;
}

.halo {
  inset: -12% -4%;
  background: radial-gradient(
    ellipse,
    #ffffffef 0%,
    #eefaff80 45%,
    transparent 70%
  );
}

.floor {
  inset: 90% 14% 0;
  background: radial-gradient(ellipse, #456cd84d, transparent 68%);
  filter: blur(6px);
}

.object {
  inset: -5% 0 0;
}

.sprite {
  margin: auto;
  height: 100%;
  aspect-ratio: 1;
  background: url(/website/geo-hero-atlas.webp) no-repeat;
  background-size: 300% 300%;
  mask-image:
    linear-gradient(transparent, #000 4%, #000 95%, transparent),
    linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
  mask-composite: intersect;
  animation: drift 5s ease-in-out infinite;
}

.sprite.growth {
  background-image: url(/website/geo-growth-atlas.webp);
  background-size: 200% 200%;
}

.spark,
.gem {
  width: 6%;
  aspect-ratio: 1;
  background: linear-gradient(145deg, white 10%, #ffd353 58%, #fca144);
  clip-path: polygon(
    50% 0,
    64% 35%,
    100% 50%,
    64% 64%,
    50% 100%,
    35% 64%,
    0 50%,
    35% 35%
  );
}

.spark {
  left: 12%;
  top: 17%;
}

.gem {
  right: 11%;
  bottom: 20%;
  width: 5%;
  background: linear-gradient(145deg, white, #638afe);
}

.bubble {
  width: 4%;
  aspect-ratio: 1;
  right: 9%;
  top: 25%;
  border-radius: 50%;
  background: radial-gradient(
    circle at 32% 24%,
    white,
    #a5ccff 34%,
    #6791f8 70%,
    #d9edff
  );
}

.switches {
  display: flex;
  position: absolute;
  top: 100%;
  width: 100%;
  justify-content: center;
}

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 0.4s,
    transform 0.4s;
}

.swap-enter-from {
  opacity: 0;
  transform: translateX(18px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateX(-18px);
}

@keyframes drift {
  50% {
    transform: translateY(-2%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sprite {
    animation: none;
  }

  .swap-enter-active,
  .swap-leave-active {
    transition: none;
  }
}
</style>
