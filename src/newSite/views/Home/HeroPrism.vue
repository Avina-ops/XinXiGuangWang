<template>
  <div class="prism">
    <svg viewBox="0 0 620 398" aria-hidden="true">
      <defs>
        <linearGradient id="visor" x2=".3" y2="1">
          <stop stop-color="#397cf3" />
          <stop offset=".55" stop-color="#12277d" />
          <stop offset="1" stop-color="#274bb4" />
        </linearGradient>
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
      <g v-if="visual === 'studio' || visual === 'sales'" fill="none" stroke="white" opacity=".7">
        <ellipse v-for="r in [218, 245, 286]" :key="r" cx="310" cy="302" :rx="r" :ry="r * .31" />
      </g>
      <g v-if="visual === 'overview'">
        <defs>
          <linearGradient id="aiFace" x1=".25" x2=".65" y2="1">
            <stop stop-color="#79f5ff" />
            <stop offset=".24" stop-color="#238fff" />
            <stop offset=".56" stop-color="#183ec7" />
            <stop offset=".83" stop-color="#3823bc" />
            <stop offset="1" stop-color="#675dff" />
          </linearGradient>
          <linearGradient id="aiShell" x2=".18" y2="1">
            <stop stop-color="white" />
            <stop offset=".39" stop-color="#ccf6ff" />
            <stop offset=".62" stop-color="#f4fbff" />
            <stop offset=".92" stop-color="#86bdff" />
            <stop offset="1" stop-color="#edefff" />
          </linearGradient>
          <radialGradient id="aiDeck">
            <stop stop-color="#73baff" />
            <stop offset=".67" stop-color="#b4eaff" />
            <stop offset=".93" stop-color="#f5feff" />
            <stop offset="1" stop-color="#9bbaff" />
          </radialGradient>
          <linearGradient id="aiLight">
            <stop stop-color="white" stop-opacity="0" />
            <stop offset=".72" stop-color="white" stop-opacity=".56" />
            <stop offset="1" stop-color="white" stop-opacity="0" />
          </linearGradient>
          <path id="aiType" :d="letters" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <mask id="aiMask" maskUnits="userSpaceOnUse" x="-135" y="-110" width="265" height="220">
            <use href="#aiType" stroke="white" stroke-width="38" />
          </mask>
        </defs>
        <g transform="translate(311 261)">
          <path d="M-148 0v15a148 46 0 0 0 296 0V0" fill="url(#edge)" stroke="#c3eaff" />
          <path d="M-148 8a148 46 0 0 0 296 0" fill="none" stroke="#affaff" stroke-width="2" />
          <ellipse rx="148" ry="46" fill="url(#aiShell)" stroke="white" stroke-width="2" />
          <ellipse rx="135" ry="40" fill="url(#aiDeck)" stroke="white" stroke-width="2" />
          <ellipse class="ai-shadow" rx="94" ry="14" fill="#1c28c7" opacity=".65" filter="url(#soft)" />
        </g>
        <g class="ai-hover">
          <g transform="translate(318 146) skewY(-6) scale(.94)">
            <use href="#aiType" transform="translate(-19 10)" stroke="white" stroke-width="68" />
            <use v-for="n in 16" :key="n" href="#aiType"
              :transform="'translate(' + (-20 + n * 1.25) + ' ' + (10 - n * .625) + ')'" stroke="url(#edge)"
              stroke-width="65" />
            <use href="#aiType" stroke="white" stroke-width="67" />
            <use href="#aiType" stroke="url(#aiShell)" stroke-width="63" />
            <use href="#aiType" stroke="#fff" stroke-width="46" />
            <use href="#aiType" stroke="url(#ice)" stroke-width="43" />
            <use href="#aiType" stroke="url(#aiFace)" stroke-width="38" />
            <g mask="url(#aiMask)">
              <path d="M-140-110H120V-74Q30-15-140 8Z" fill="white" opacity=".17" />
              <path class="ai-shine" d="M-240-115h78l-90 235h-78Z" fill="url(#aiLight)" />
            </g>
            <path d="M-64-44l9-23q6-17 17-18M72-45v-25q0-10 11-13" fill="none" stroke="white" opacity=".8"
              stroke-width="4" stroke-linecap="round" />
          </g>
        </g>
      </g>
      <g v-else-if="visual === 'agents'">
        <use href="#disc" transform="translate(310 283) scale(.69 .55)" />
        <ellipse cx="310" cy="278" rx="64" ry="11" fill="#2540c8" opacity=".46" filter="url(#soft)" />
        <g class="float">
          <path d="M310 107V72" stroke="#538aff" stroke-width="10" />
          <circle cx="310" cy="68" r="14" fill="url(#pearl)" />
          <rect x="249" y="187" width="122" height="83" rx="40" fill="url(#ice)" stroke="white" stroke-width="2" />
          <path d="M260 223Q310 240 360 223L348 256Q310 274 272 256Z" fill="url(#glass)" />
          <circle cx="310" cy="246" r="10" fill="url(#pearl)" />
          <rect v-for="x in [211, 379]" :key="x" :x="x" y="135" width="30" height="58" rx="15" fill="url(#edge)"
            stroke="white" />
          <rect x="225" y="96" width="170" height="128" rx="54" fill="url(#ice)" stroke="white" stroke-width="3" />
          <rect x="230" y="97" width="160" height="118" rx="49" fill="url(#glass)" />
          <rect x="242" y="116" width="136" height="88" rx="40" fill="url(#visor)" stroke="#79baff" stroke-width="3" />
          <path d="M250 150Q266 105 350 126L260 171Z" fill="white" opacity=".12" />
          <rect v-for="x in [277, 329]" :key="x" :x="x" y="143" width="14" height="27" rx="7" fill="#79faff" />
          <path d="M300 179Q310 189 320 179" fill="none" stroke="#86ffff" stroke-width="4" stroke-linecap="round" />
        </g>
      </g>
      <g v-else-if="visual === 'radar'">
        <use href="#disc" transform="translate(310 276) scale(.85 .72)" />
        <ellipse cx="310" cy="270" rx="55" ry="10" fill="#1738be" opacity=".5" filter="url(#soft)" />
        <g v-for="[x, y] in [[206, 231], [418, 213], [374, 278]]" :key="x">
          <circle :cx="x" :cy="y" r="12" fill="url(#pearl)" />
        </g>
        <g class="float">
          <path d="M297 259C268 224 220 169 220 126a90 90 0 0 1 180 0c0 43-48 98-77 133q-13 15-26 0Z" fill="url(#ice)"
            stroke="white" stroke-width="3" />
          <path d="M300 240C270 201 226 159 226 122a84 84 0 0 1 168 0c0 37-44 79-74 118q-10 12-20 0Z"
            fill="url(#glass)" />
          <circle cx="310" cy="128" r="68" fill="url(#visor)" stroke="#80caff" stroke-width="4" />
          <path d="M248 122Q265 40 356 85L253 152Z" fill="white" opacity=".16" />
          <circle cx="310" cy="110" r="21" fill="url(#glass)" stroke="#afffff" stroke-width="2" />
          <path d="M274 161C276 125 344 125 346 161Q310 178 274 161Z" fill="url(#glass)" stroke="#afffff"
            stroke-width="2" />
          <circle cx="310" cy="218" r="7" fill="url(#pearl)" />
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

const letters = "M-94 68 -43-63Q-34-83-25-63L26 68M-73 19H5M85-71V68";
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
  .ai-hover {
    transform-box: fill-box;
    transform-origin: center;
    animation: ai-hover 5s ease-in-out infinite;
  }

  .ai-shadow {
    animation: ai-shadow 5s ease-in-out infinite;
  }

  .ai-shine {
    animation: ai-shine 5s ease-in-out infinite;
  }

  .float {
    animation: lift 5s ease-in-out infinite;
  }
}

@keyframes ai-hover {

  0%,
  100% {
    transform: perspective(780px) rotateY(-5deg);
  }

  50% {
    transform: perspective(780px) translateY(-10px) rotateY(6deg) rotateX(4deg);
  }
}

@keyframes ai-shadow {
  50% {
    opacity: 0.36;
    transform: scaleX(0.85);
  }
}

@keyframes ai-shine {

  45%,
  100% {
    transform: translateX(480px);
  }
}

@keyframes lift {
  50% {
    transform: translateY(-7px);
  }
}
</style>
