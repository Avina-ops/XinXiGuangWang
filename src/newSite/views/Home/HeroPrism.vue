<template>
  <div class="prism">
    <svg viewBox="0 0 620 398" aria-hidden="true">
      <defs>
        <linearGradient id="ice" x2=".8" y2="1">
          <stop stop-color="#fff" />
          <stop offset=".32" stop-color="#9aeaff" />
          <stop offset=".56" stop-color="#438aff" />
          <stop offset=".79" stop-color="#3945f5" />
          <stop offset="1" stop-color="#a59aff" />
        </linearGradient>
        <linearGradient id="glass" x2=".5" y2="1">
          <stop stop-color="#fff" />
          <stop offset=".48" stop-color="#e2faff" />
          <stop offset="1" stop-color="#90baff" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stop-color="#3a47cf" />
          <stop offset=".13" stop-color="#79dbff" />
          <stop offset=".36" stop-color="#4452f3" />
          <stop offset=".61" stop-color="#248fff" />
          <stop offset=".84" stop-color="#acfaff" />
          <stop offset="1" stop-color="#3d40da" />
        </linearGradient>
        <linearGradient id="deep" x2=".25" y2="1">
          <stop stop-color="#34cbff" />
          <stop offset=".52" stop-color="#1676ff" />
          <stop offset="1" stop-color="#4827e4" />
        </linearGradient>
        <radialGradient id="pearl" cx=".28" cy=".2" r=".8">
          <stop stop-color="white" />
          <stop offset=".35" stop-color="#83efff" />
          <stop offset=".76" stop-color="#2486ff" />
          <stop offset="1" stop-color="#5043e6" />
        </radialGradient>
        <filter id="soft" x="-60%" width="220%" y="-200%" height="500%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <g id="disc">
          <path d="M-163 0v15a163 62 0 0 0 326 0V0" fill="url(#edge)" stroke="#fff" />
          <ellipse rx="163" ry="62" fill="url(#glass)" stroke="white" stroke-width="2" />
          <ellipse rx="150" ry="55" fill="none" stroke="#779eff" stroke-width="2" />
        </g>
        <g id="sheet">
          <rect x="-91" y="-100" width="182" height="200" rx="21" fill="url(#edge)" />
          <rect x="-84" y="-106" width="182" height="200" rx="21" fill="url(#glass)" stroke="white" stroke-width="3" />
        </g>
      </defs>
      <ellipse cx="310" cy="322" rx="163" ry="24" fill="#4158da" opacity=".34" filter="url(#soft)" />
      <g fill="none" stroke="white" opacity=".7">
        <ellipse v-for="r in [218, 245, 286]" :key="r" cx="310" cy="302" :rx="r" :ry="r * .31" />
      </g>
      <g v-if="visual === 'radar'">
        <g transform="translate(310 233) scale(1 1.27)">
          <use href="#disc" y="8" />
          <use href="#disc" y="-10" />
          <ellipse cy="-10" rx="142" ry="51" fill="url(#deep)" />
          <ellipse v-for="r in [47, 91, 131]" :key="r" cy="-10" :rx="r" :ry="r * .36" stroke="#bdffff" fill="none" />
          <path d="M0-10 138-21Q129-50 53-57Z" fill="#7bfffc" opacity=".8" />
        </g>
        <g v-for="[x, y] in [[214, 224], [396, 203], [368, 257]]" :key="x">
          <ellipse :cx="x" :cy="y" rx="15" ry="7" stroke="white" fill="none" />
          <path :d="`M${x} ${y}v-41`" stroke="#fff" stroke-width="2" />
          <circle :cx="x" :cy="y - 41" r="10" fill="url(#pearl)" />
        </g>
        <g class="float">
          <path v-for="i in 2" :key="i" d="M310 224C295 207 247 155 247 113a63 63 0 1 1 126 0c0 42-48 94-63 111Z"
            :transform="i === 1 ? 'translate(-13 -3)' : ''" :fill="i === 1 ? 'url(#edge)' : 'url(#ice)'" stroke="white"
            stroke-width="2" />
          <path d="M251 108Q256 51 312 54Q348 55 363 88Q323 79 251 108" fill="white" opacity=".34" />
          <circle cx="310" cy="116" r="43" fill="url(#deep)" stroke="#bbfaff" stroke-width="4" />
          <circle cx="310" cy="105" r="14" fill="white" />
          <path d="M284 138a27 22 0 0 1 52 0Z" fill="white" />
        </g>
      </g>
      <g v-else-if="visual === 'studio'" class="float">
        <g transform="translate(262 172) rotate(-19) skewY(5) scale(.87 1)">
          <use href="#sheet" />
          <path d="M-58-68H49M-58-42H37M-58-16H52M-58 10H35" stroke="#539afa" stroke-width="10"
            stroke-linecap="round" />
        </g>
        <g transform="translate(354 154) rotate(12) skewY(-7) scale(.84 .96)">
          <use href="#sheet" />
          <rect x="-73" y="-94" width="160" height="158" rx="15" fill="url(#ice)" />
          <circle cx="39" cy="-48" r="20" fill="white" />
          <path d="M-73 15-19-38 34 22 87 2V49Q87 64 72 64H-58Q-73 64-73 49Z" fill="url(#deep)" />
        </g>
        <g transform="translate(297 230) skewY(-9)">
          <rect x="-90" y="-56" width="180" height="112" rx="22" fill="url(#edge)" />
          <rect x="-83" y="-64" width="180" height="112" rx="22" fill="url(#deep)" stroke="white" stroke-width="3" />
          <path d="M-78-43Q-77-58-62-58H81L-78 24Z" fill="white" opacity=".22" />
          <circle cx="7" cy="-9" r="34" stroke="#9afaff" stroke-width="2" fill="#ffffff24" />
          <path d="M-4-29 26-9-4 11Z" fill="white" stroke="white" stroke-width="5" stroke-linejoin="round" />
        </g>
        <path d="M364 28Q368 62 401 64Q368 68 364 101Q361 68 329 64Q361 62 364 28" fill="white" />
      </g>
      <g v-else transform="translate(303 256) skewY(-10)">
        <path d="M-96 44 -155-16V-3L-96 57H152V44Z" fill="url(#edge)" />
        <path d="M-96 44 -155-16H93L152 44Z" fill="url(#glass)" stroke="white" stroke-width="2" />
        <g v-for="(h, i) in [64, 110, 90, 164]" :key="i" :transform="`translate(${i * 57 - 82} 23)`">
          <g v-for="dy in [0, -h]" :key="dy" :transform="`translate(0 ${dy})`">
            <ellipse v-if="dy === 0" rx="23" ry="10" fill="#1c31b9" />
            <path v-if="dy === 0" :d="`M-23 0V-${h}H23V0A23 10 0 0 1-23 0`" fill="url(#edge)" stroke="white" />
            <ellipse v-else rx="23" ry="10" fill="url(#glass)" stroke="white" stroke-width="2" />
          </g>
        </g>
        <path d="M-109-89Q-61-162-24-135T88-177" fill="none" stroke="#ffffff" stroke-width="13" />
        <path d="M-109-89Q-61-162-24-135T88-177" fill="none" stroke="url(#deep)" stroke-width="8" />
        <circle v-for="[x, y] in [[-109, -89], [-24, -135], [88, -177]]" :key="x" :cx="x" :cy="y" r="12"
          fill="url(#pearl)" />
      </g>
    </svg>
    <strong>{{ title }}</strong>
  </div>
</template>

<script setup>
defineProps({ visual: String, title: String });
</script>

<style scoped>
.prism {
  position: absolute;
  inset: 0;
  text-align: center;
}

.prism svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

strong {
  position: absolute;
  bottom: 5%;
  left: 50%;
  transform: translateX(-50%);
  color: #103e9e;
  font-size: 3.5cqw;
  text-shadow: 0 1px 6px white;
}

@media (prefers-reduced-motion: no-preference) {
  .float {
    animation: lift 5s ease-in-out infinite;
  }
}

@keyframes lift {
  50% {
    transform: translateY(-7px);
  }
}
</style>
