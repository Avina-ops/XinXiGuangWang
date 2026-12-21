<template>
  <svg class="sector-art" viewBox="0 0 320 170" aria-hidden="true">
    <g transform="translate(160 85) rotate(-18)">
      <circle r="65" fill="#0b3e70" />
      <g opacity=".45">
        <ellipse rx="34" ry="65" />
        <ellipse rx="56" ry="65" />
        <ellipse rx="65" ry="20" />
        <path d="M-55-34Q0-9 55-34M-55 34Q0 9 55 34M0-65V65" />
      </g>
      <ellipse rx="120" ry="26" />
      <path id="flight-path" d="M-116 5Q-50-101 32-16Q98-63 118 3" />
      <use href="#flight-path" class="flight" />
      <g fill="white">
        <circle cx="-116" cy="5" r="3" />
        <circle cx="32" cy="-16" r="4" />
        <circle cx="118" cy="3" r="3" />
      </g>
    </g>
  </svg>
</template>
