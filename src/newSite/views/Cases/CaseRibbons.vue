<template>
  <svg class="ribbons" viewBox="0 0 800 720" preserveAspectRatio="none" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="case-ice">
        <stop stop-color="#3958ff" stop-opacity="0" />
        <stop offset=".32" stop-color="#427bff" />
        <stop offset=".59" stop-color="#9afaff" />
        <stop offset=".8" stop-color="#397aff" />
        <stop offset="1" stop-color="#948aff" />
      </linearGradient>
      <linearGradient id="case-silk">
        <stop stop-color="#6daaff" stop-opacity="0" />
        <stop offset=".48" stop-color="#75daff" />
        <stop offset=".72" stop-color="#fff0c5" />
        <stop offset="1" stop-color="#e8ac56" stop-opacity=".25" />
      </linearGradient>
      <radialGradient id="case-glow">
        <stop stop-color="#aaffff" stop-opacity=".75" />
        <stop offset=".22" stop-color="#37bcff" stop-opacity=".38" />
        <stop offset="1" stop-color="#005bff" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="494" cy="374" rx="316" ry="138" transform="rotate(-38 494 374)" fill="url(#case-glow)" />
    <g stroke="url(#case-ice)">
      <path v-for="n in 36" :key="n" :d="wave(n)" stroke-width=".95" opacity=".58" />
      <path :d="wave(1)" stroke-width="2" />
      <path :d="wave(35)" stroke-width="9" opacity=".14" />
    </g>
    <g stroke="url(#case-silk)">
      <path v-for="n in 16" :key="n" :d="thread(n)" stroke-width=".85" opacity=".52" />
      <path :d="thread(1)" stroke-width="1.6" />
    </g>
    <g stroke-linecap="round" stroke="#e8ffff">
      <path v-for="n in [2, 17, 34]" :key="n" class="glint" :d="wave(n)" pathLength="1000"
        :style="{ animationDelay: -n / 4 + 's' }" />
      <path class="glint warm" :d="thread(1)" pathLength="1000" />
    </g>
  </svg>
</template>

<script setup>
// Vary the control points across each band to twist the strands together.
const wave = n => `M-20 ${485 + n * 6} C260 ${380 + n * 7} 300 ${705 - n * 10} 488 ${380 - n * .7} S680 ${165 + n * 9} 850 ${68 + n * 6}`;
const thread = n => `M-10 ${670 - n * 5} C285 ${700 - n * 13} 335 ${175 + n * 10} 540 ${340 + n * 2} S730 ${430 - n * 6} 850 ${240 + n * 3}`;
</script>

<style scoped>
.ribbons {
  position: absolute;
  pointer-events: none;
  z-index: -1;
  right: 0;
  top: 6%;
  width: 54%;
  height: 94%;
  mask-image: linear-gradient(90deg, transparent, #0004 21%, black 48%);
}

.glint {
  stroke-width: 1.8;
  stroke-dasharray: 32 1200;
  stroke-dashoffset: 40;
}

.warm {
  stroke: #fff0c2;
  stroke-width: 2.2;
}

@media (prefers-reduced-motion: no-preference) {
  .glint {
    animation: flow 12s linear infinite;
  }

  .warm {
    animation-duration: 16s;
    animation-delay: -9s;
  }
}

@keyframes flow {
  to {
    stroke-dashoffset: -1192;
  }
}

@media (max-width: 1000px) {
  .ribbons {
    width: 65%;
    opacity: .68;
    mask-image: linear-gradient(90deg, transparent 22%, black 82%);
  }
}

@media (max-width: 680px) {
  .ribbons {
    top: auto;
    bottom: 0;
    width: 100%;
    height: 47%;
    opacity: .95;
    mask-image: linear-gradient(90deg, transparent, black 50%);
  }
}
</style>
