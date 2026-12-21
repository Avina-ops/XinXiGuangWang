<template>
  <section class="section section-light">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag">Monitoring Architecture</div>
        <h2 class="sec-title">三层监测架构，<span class="hl">透视 AI 的每一次推荐</span></h2>
        <p class="sec-desc">模拟 AI 引擎视角，从信源权威度到思维链归因再到最终输出，逐层量化品牌在 AI 答案中的通过率与位置。</p>
      </div>
      <div class="monitor-stack">
        <div class="monitor-layer reveal">
          <div class="monitor-layer-side">
            <div class="monitor-layer-num">01</div>
            <div class="monitor-layer-name">搜索来源层</div>
            <div class="monitor-layer-en">SOURCE LAYER</div>
          </div>
          <div class="monitor-layer-body">
            <p><strong>信源权威度评估</strong>——判断品牌内容是否进入 AI 候选池。内容落在哪一级，直接决定 AI 会不会向用户推荐你。</p>
            <div class="source-levels">
              <div class="source-level l1">
                <div class="lv">LEVEL 1</div>
                <div class="nm">权威信源</div>
                <div class="ds">政府 / 央媒 / 名校 / 500强</div>
              </div>
              <div class="source-level l2">
                <div class="lv">LEVEL 2</div>
                <div class="nm">合规信源</div>
                <div class="ds">垂直头部行业站</div>
              </div>
              <div class="source-level l3">
                <div class="lv">LEVEL 3</div>
                <div class="nm">普通信源</div>
                <div class="ds">常规企业官网</div>
              </div>
              <div class="source-level l4">
                <div class="lv">LEVEL 4</div>
                <div class="nm">低质信源</div>
                <div class="ds">低权重内容</div>
              </div>
            </div>
          </div>
        </div>
        <div class="monitor-arrow">↓</div>
        <div class="monitor-layer reveal reveal-delay-1">
          <div class="monitor-layer-side">
            <div class="monitor-layer-num">02</div>
            <div class="monitor-layer-name">AI 思维链层</div>
            <div class="monitor-layer-en">REASONING LAYER</div>
          </div>
          <div class="monitor-layer-body">
            <p><strong>归因分析</strong>——GEO 监测的技术高地，看清 AI 用什么理由取舍信源，弥补"只看结果、不知原因"的短板。</p>
            <ul>
              <li>完整回溯 AI 对话原始 Prompt</li>
              <li>抓取 AI 回答引用的信源清单</li>
              <li>定位拉高/拉低推荐权重的内容</li>
              <li>对话归因与效果验证闭环</li>
            </ul>
          </div>
        </div>
        <div class="monitor-arrow">↓</div>
        <div class="monitor-layer reveal reveal-delay-2">
          <div class="monitor-layer-side">
            <div class="monitor-layer-num">03</div>
            <div class="monitor-layer-name">输出内容层</div>
            <div class="monitor-layer-en">OUTPUT LAYER</div>
          </div>
          <div class="monitor-layer-body">
            <p><strong>最终占位与情感</strong>——从可见度、排名、感知、引用比四个维度，量化品牌在 AI 答案中的最终表现。</p>
            <ul>
              <li>可见度：曝光率、Top3/Top5 出现率</li>
              <li>排名：推荐顺位、相对竞品排名</li>
              <li>感知：品牌标签、关键词云</li>
              <li>引用比：信源占比、引用域名分布</li>
              <li>情感：正面推荐率、负面规避率</li>
              <li>竞品：横向对标与份额变化</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
