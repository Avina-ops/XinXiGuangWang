<script setup>
defineProps({ standalone: Boolean });
</script>

<template>
  <div :class="{ 'technology-detail': standalone }">
    <section class="section section-dark grid-bg-dark" id="technology">
      <div class="glow-orb" style="width:400px; height:400px; background:rgba(37,99,235,0.25); top:10%; right:-100px">
      </div>
      <div class="container">
        <div class="sec-head center reveal">
          <div class="sec-tag cyan">Technical Architecture</div>
          <h2 class="sec-title">六层分布式架构 · <span class="hl">生产级智能体工程</span></h2>
          <p class="sec-desc">异构云与原生共治理，以六层分布式参考架构 + 多纵治理体系，支撑 71 项标准化原子能力稳定运行。</p>
        </div>
        <div class="arch-layers reveal">
          <div class="arch-layer">
            <div class="arch-layer-name"><span class="arch-layer-id">LAYER 06</span><span
                class="arch-layer-title">基础设施与云服务层</span></div>
            <div class="arch-layer-items"><span class="arch-item">混合云</span><span class="arch-item">容器化 K8s</span><span
                class="arch-item">GPU 算力池</span><span class="arch-item">CDN 加速</span><span class="arch-item">多地互备</span>
            </div>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-name"><span class="arch-layer-id">LAYER 05</span><span
                class="arch-layer-title">数据与智能底座层</span></div>
            <div class="arch-layer-items"><span class="arch-item">CDP</span><span class="arch-item">向量数据库</span><span
                class="arch-item">数据飞轮</span><span class="arch-item">模型中枢 CID-CORE</span><span
                class="arch-item">知识图谱</span></div>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-name"><span class="arch-layer-id">LAYER 04</span><span
                class="arch-layer-title">智能体协同编排层</span></div>
            <div class="arch-layer-items"><span class="arch-item">Agentic Orchestration</span><span
                class="arch-item">MCP
                / A2A 连接总线</span><span class="arch-item">Skills 中心</span><span class="arch-item">上下文工程</span></div>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-name"><span class="arch-layer-id">LAYER 03</span><span
                class="arch-layer-title">能力中台</span></div>
            <div class="arch-layer-items"><span class="arch-item">AI 统一网关</span><span class="arch-item">FinOps
                治理</span><span class="arch-item">内容生成服务</span><span class="arch-item">身份与权限</span><span
                class="arch-item">审计日志</span></div>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-name"><span class="arch-layer-id">LAYER 02</span><span
                class="arch-layer-title">业务应用与编排层</span></div>
            <div class="arch-layer-items"><span class="arch-item">全域获客云</span><span class="arch-item">可信内容工场</span><span
                class="arch-item">数智经营云</span><span class="arch-item">行业增强套件</span></div>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-name"><span class="arch-layer-id">LAYER 01</span><span
                class="arch-layer-title">统一接入层</span></div>
            <div class="arch-layer-items"><span class="arch-item">官网 / 门户</span><span class="arch-item">企微</span><span
                class="arch-item">短视频平台</span><span class="arch-item">海外媒体</span><span class="arch-item">API /
                Webhook</span></div>
          </div>
        </div>
      </div>
    </section>
    <section :class="standalone ? 'section-white' : 'section-dark'">
      <div class="container">
        <div class="sec-head center reveal">
          <div v-if="standalone" class="sec-tag">CORE ENGINEERING</div>
          <h3 class="sec-title">六大核心工程机制</h3>
        </div>
        <div class="mechanism-grid">
          <div class="mechanism-card reveal">
            <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path d="M12 2a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z" />
                <path d="M19 14a5 5 0 0 1-5 5M5 14a5 5 0 0 0 5 5M12 19v3" />
              </svg></div>
            <div class="mechanism-title">上下文工程</div>
            <p class="mechanism-desc">Context Engineering，让智能体精准理解业务语义与用户意图，告别反复调教 Prompt。</p>
          </div>
          <div class="mechanism-card reveal reveal-delay-1">
            <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1M6 8H5a4 4 0 0 0 0 8h1M8 8v8M12 6v12M16 8v8" />
              </svg></div>
            <div class="mechanism-title">AI Foundry 能力流水线</div>
            <p class="mechanism-desc">能力生产标准化流水线，将业务经验沉淀为可复用的 Skills 与数字资产。</p>
          </div>
          <div class="mechanism-card reveal reveal-delay-2">
            <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <rect height="11" rx="2" width="16" x="4" y="10" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg></div>
            <div class="mechanism-title">零信任安全与审计</div>
            <p class="mechanism-desc">权限、合规、安全与审计全生命周期管理，满足政企数据不出域与人责可追溯红线。</p>
          </div>
          <div class="mechanism-card reveal">
            <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="18" cy="18" r="3" />
                <path d="M8.5 10.5l7-3M8.5 13.5l7 3" />
              </svg></div>
            <div class="mechanism-title">MCP / A2A 连接协议</div>
            <p class="mechanism-desc">标准化连接总线，打通内外工具与智能体协作，构建开放的 Agentic 生态。</p>
          </div>
          <div class="mechanism-card reveal reveal-delay-1">
            <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path d="M3 12h4l3-9 4 18 3-9h4" />
              </svg></div>
            <div class="mechanism-title">可观测性治理与评估</div>
            <p class="mechanism-desc">基于 OTel 的全链路可观测 + 数据飞轮与黄金评测集，持续优化智能体表现。</p>
          </div>
          <div class="mechanism-card reveal reveal-delay-2">
            <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <rect height="18" rx="2" width="18" x="3" y="3" />
                <path d="M9 9h6v6H9zM9 1v2M15 1v2M9 21v2M15 21v2M1 9h2M1 15h2M21 9h2M21 15h2" />
              </svg></div>
            <div class="mechanism-title">CID-CORE 智能中枢</div>
            <p class="mechanism-desc">一体化智能运营中台，统一模型调度与算力治理，让 AI 能力稳定可控。</p>
          </div>
        </div>
        <div v-if="!standalone" class="reveal" style="text-align:center; margin-top:50px">
          <RouterLink class="btn btn-outline-light" to="/technology.html">深入了解技术架构
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
