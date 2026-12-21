<template>
  <section class="hero">
    <div class="hero-bg"></div>
    <div class="hero-grid"></div>
    <div class="glow-orb hero-orb-1"></div>
    <div class="glow-orb hero-orb-2"></div>
    <div class="hero-visual">
      <svg fill="none" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <circle cx="200" cy="200" r="170" stroke="rgba(96,165,250,0.2)" stroke-dasharray="4 6" stroke-width="1" />
        <g class="orbit-ring">
          <circle cx="200" cy="200" r="140" stroke="rgba(34,211,238,0.35)" stroke-dasharray="120 40 30 40"
            stroke-width="1.5" />
          <circle cx="200" cy="60" fill="#22D3EE" r="5" />
          <circle cx="200" cy="60" opacity="0.5" r="11" stroke="#22D3EE" stroke-width="1" />
        </g>
        <g class="orbit-ring-rev">
          <circle cx="200" cy="200" r="105" stroke="rgba(96,165,250,0.5)" stroke-dasharray="80 30 60 30"
            stroke-width="1.5" />
          <circle cx="305" cy="200" fill="#60A5FA" r="5" />
        </g>
        <path d="M200 95 L292 150 L292 250 L200 305 L108 250 L108 150 Z" stroke="rgba(96,165,250,0.35)"
          stroke-width="1" />
        <path d="M200 95 L200 305 M108 150 L292 250 M292 150 L108 250" stroke="rgba(96,165,250,0.15)"
          stroke-width="1" />
        <circle cx="200" cy="200" fill="url(#hg)" r="44" />
        <circle cx="200" cy="200" fill="#0C1735" r="30" stroke="#22D3EE" stroke-width="1.5" />
        <text fill="#22D3EE" font-family="Arial" font-size="13" font-weight="700" text-anchor="middle" x="200"
          y="205">AI</text>
        <g class="node-pulse">
          <circle cx="292" cy="150" fill="#22D3EE" r="4" />
        </g>
        <g class="node-pulse">
          <circle cx="108" cy="250" fill="#60A5FA" r="4" />
        </g>
        <circle cx="292" cy="250" fill="#8B5CF6" r="4" />
        <circle cx="108" cy="150" fill="#22D3EE" r="4" />
        <circle cx="200" cy="305" fill="#60A5FA" r="4" />
        <defs>
          <linearGradient id="hg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#2563EB" />
            <stop offset="1" stop-color="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
    </div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-badge"><span class="dot"></span> AI-Driven Marketing Technology Company · 2026</div>
        <div class="hero-eyebrow">A Marketing Technology Company Powered by AI</div>
        <h1 class="hero-title">
          <span class="en">Agentic MarTech</span>
          <span class="cn">AI 驱动的<br>营销科技公司</span>
        </h1>
        <p class="hero-sub">新熙科技以 AI 与智能体工程为核心，打造<strong>面向全球与本土的数智化全域增长平台</strong>——1 个 Agentic OS 底座 + 3 大核心业务云 + 12
          款标准产品 + 3 大战略行业套件，为企业智慧经营与全域增长全面赋能。</p>
        <div class="hero-btns">
          <RouterLink class="btn btn-primary btn-lg" to="/demo.html">预约产品演示
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </RouterLink>
          <a class="btn btn-outline-light btn-lg" href="#products">探索产品矩阵</a>
        </div>
      </div>
    </div>
    <div class="hero-stats">
      <div class="hero-stats-inner">
        <div class="hero-stat">
          <div class="hero-stat-num"><span>100</span>%</div>
          <div class="hero-stat-label">38 项原生 + 7 项二阶痛点全覆盖</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>12</span> + <span>3</span></div>
          <div class="hero-stat-label">标准产品矩阵 + 战略行业套件</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>71</span> 项</div>
          <div class="hero-stat-label">标准化原子能力与人机边界</div>
        </div>
        <div class="hero-stat">
          <div class="hero-stat-num"><span>18</span> 个月</div>
          <div class="hero-stat-label">5 人精锐四阶段务实落地路线</div>
        </div>
      </div>
    </div>
  </section>
</template>
