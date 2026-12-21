<template>
  <!-- 电信解决方案艺术图 -->
  <svg class="sector-art" viewBox="0 0 320 170" aria-hidden="true">
    <g transform="translate(160 85)">
      <g id="circuit">
        <path d="M-35-21H-61L-86-46H-119M-35-7H-93M-35 7H-78L-97 26H-130M-35 21H-60L-89 50H-105" />
        <circle cx="-119" cy="-46" r="3" />
        <circle cx="-93" cy="-7" r="3" />
        <circle cx="-130" cy="26" r="3" />
        <circle cx="-105" cy="50" r="3" />
      </g>
      <use href="#circuit" transform="rotate(180)" />
      <use class="flight" href="#circuit" />
      <use class="flight" href="#circuit" transform="rotate(180)" />
      <rect x="-46" y="-46" width="92" height="92" rx="14" fill="#251752" />
      <rect class="chip-core" x="-34" y="-34" width="68" height="68" rx="9" fill="#623dc9" stroke="white" />
      <path d="M-19 12L-10-12H-6L3 12M-15 4H-1M14-12V12" stroke="white" stroke-width="4" />
      <path d="M-20-46V-62M0-46V-73M20-46V-62M-20 46V62M0 46V73M20 46V62" />
    </g>
  </svg>
</template>
