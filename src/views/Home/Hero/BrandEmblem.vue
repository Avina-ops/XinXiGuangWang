<template>
  <svg class="emblem" viewBox="0 0 144 132" role="presentation">
    <!-- 按 public/logo-site.webp 左侧图标的比例描绘风帆和环带。 -->
    <defs>
      <linearGradient id="emblemLight">
        <stop stop-color="#fff5cb" stop-opacity="0" />
        <stop offset="50%" stop-color="#fff5cb" />
        <stop offset="100%" stop-color="#fff5cb" stop-opacity="0" />
      </linearGradient>
      <clipPath id="emblemBands">
        <use href="#emblemInner" />
        <use href="#emblemOuter" />
      </clipPath>
    </defs>
    <g class="emblem-breathe" fill="#ffda80" fill-opacity="0.62">
      <path
        d="M37 86 L75 0 L107 72 Q101 78 93 82
                     L75 21 L55 85 Z"
      />
      <path
        id="emblemInner"
        d="M55 26 C24 49 8 72 14 84
                     C22 101 70 94 107 72
                     C87 99 35 113 10 103
                     C-16 92 13 51 55 26 Z"
      />
      <path
        id="emblemOuter"
        d="M91 13 C157 5 159 57 117 94
                     L133 131 H109 L101 106
                     Q65 130 17 132 L23 116
                     C78 116 133 76 137 43
                     Q140 13 93 17 Z"
      />
      <g clip-path="url(#emblemBands)">
        <rect
          class="emblem-glint"
          width="48"
          height="132"
          fill="url(#emblemLight)"
          fill-opacity="1"
        />
      </g>
    </g>
  </svg>
</template>
