<template>
  <section
    id="contact"
    data-lazy-bg="/website/contact-horizon.webp"
    data-lazy-bg-mobile="/website/contact-horizon-mobile.webp"
    class="dark"
  >
    <div class="invitation section-intro">
      <h2>
        下一次增长
        <br />
        从连接开始
      </h2>
      <div class="label">BUILD THE NEXT GROWTH</div>
      <p>与我们一起，探索 AI 如何真正走进你的业务。</p>
      <div class="contact-actions">
        <RouterLink class="cta" to="/business.html"> 预约演示 ↗ </RouterLink>
        <button
          class="cta"
          :aria-expanded="showQuestions"
          aria-controls="consult-options"
          @pointerenter="
            $event.pointerType === 'mouse' && (showQuestions = true)
          "
          @click="showQuestions = !showQuestions"
        >
          咨询解决方案
        </button>
      </div>
      <div class="diagnosis">
        <h3>你的企业，在 AI 时代被看见了吗？</h3>
        <input
          type="url"
          aria-label="企业官网地址"
          :placeholder="placeholder"
        />
        <ul class="diagnosis-checks">
          <li>官网健康度</li>
          <li>搜索可见性</li>
          <li>AI 品牌提及</li>
          <li>转化路径</li>
        </ul>
        <div class="diagnosis-actions">
          <button
            type="button"
            class="cta"
            :aria-expanded="showQuestions"
            aria-controls="consult-options"
            @pointerenter="
              $event.pointerType === 'mouse' && (showQuestions = true)
            "
            @click="showQuestions = !showQuestions"
          >
            开始诊断 ↗
          </button>
        </div>
      </div>
      <div v-show="showQuestions" id="consult-options" class="consult-options">
        <h3 id="question">你希望解决什么问题？</h3>
        <details
          @pointerenter="
            $event.pointerType === 'mouse' && ($event.currentTarget.open = true)
          "
        >
          <summary>获取更多客户</summary>
          <p>从全域获客云开始，结合官网、AI 搜索优化与短视频获客。</p>
        </details>
        <details
          @pointerenter="
            $event.pointerType === 'mouse' && ($event.currentTarget.open = true)
          "
        >
          <summary>开拓海外市场</summary>
          <p>建设多语种门户，配合海外搜索优化与展会跟进。</p>
        </details>
        <details
          @pointerenter="
            $event.pointerType === 'mouse' && ($event.currentTarget.open = true)
          "
        >
          <summary>降低营销成本</summary>
          <p>通过可信内容工场复用素材，结合经营分析追踪渠道投入。</p>
        </details>
        <details
          @pointerenter="
            $event.pointerType === 'mouse' && ($event.currentTarget.open = true)
          "
        >
          <summary>建设企业智能体</summary>
          <p>整理企业知识，编排工作流，再按业务场景评估效果。</p>
        </details>
        <details
          @pointerenter="
            $event.pointerType === 'mouse' && ($event.currentTarget.open = true)
          "
        >
          <summary>运营商业务</summary>
          <p>将模型调用按场景封装，接入计费和对账系统。</p>
        </details>
        <details
          @pointerenter="
            $event.pointerType === 'mouse' && ($event.currentTarget.open = true)
          "
        >
          <summary>政企传播</summary>
          <p>建立权威知识库，接入内容溯源与审签流程。</p>
        </details>
        <button @click="showQuestions = false">收起问答 ↑</button>
      </div>
    </div>
    <footer>
      <div>
        <a class="brand" href="#top" aria-label="新熙科技">
          <img :src="logoUrl" alt="新熙科技" />
        </a>
        <p>面向全球与本土的数智化全域增长平台。连接智能，驱动增长。</p>
      </div>
      <dl>
        <dt>关于新熙</dt>
        <dd>
          <RouterLink to="/about.html#company">企业介绍</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/about.html#culture">企业文化</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/about.html#global">全球布局</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/about.html#contact">联系我们</RouterLink>
        </dd>
      </dl>
      <dl>
        <dt>
          <RouterLink to="/solutions.html#scenarios">GEO 营销</RouterLink>
        </dt>
      </dl>
      <dl>
        <dt>产品中心</dt>
        <dd>
          <RouterLink to="/products.html#acquisition">全域获客云</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/products.html#studio">可信内容工场</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/products.html#revenue">数智经营云</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/products.html#platform">Agentic OS</RouterLink>
        </dd>
      </dl>
      <dl>
        <dt>解决方案</dt>
        <dd>
          <RouterLink to="/solutions.html#strategy">制造业出海</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/solutions.html#operator">运营商 AI 经营</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/solutions.html#public">政企可信传播</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/solutions.html#industries">行业解决方案</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/solutions.html#scenarios">场景解决方案</RouterLink>
        </dd>
      </dl>
      <dl>
        <dt>资源中心</dt>
        <dd>
          <RouterLink to="/resources.html#news">公司新闻</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/resources.html#insights">行业洞察</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/resources.html#papers">白皮书</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/resources.html#updates">产品更新</RouterLink>
        </dd>
        <dd>
          <RouterLink to="/resources.html#help">帮助中心</RouterLink>
        </dd>
      </dl>
      <address>
        <span>广东新熙科技有限公司</span>
        <span>广州市天河区大观南路</span>
        <a href="#top">返回顶部 ↑</a>
      </address>
    </footer>
  </section>
</template>

<script setup>
import { ref, watch } from "vue";
import { useMedia } from "../../../hooks/usePlayback";

const logoUrl = import.meta.env.BASE_URL + "logo-site.webp";
const showQuestions = ref(false);
const hint = "输入企业官网，开启 AI 营销诊断。";
const placeholder = ref(hint);
const reduced = useMedia("(prefers-reduced-motion: reduce)");

watch(
  reduced,
  (disabled, old, onCleanup) => {
    if (disabled) {
      placeholder.value = hint;
      return;
    }
    let timer;
    let size = 0;
    let direction = 1;
    const tick = () => {
      size += direction;
      placeholder.value = hint.slice(0, size);
      if (size === hint.length || size === 0) direction *= -1;
      const delay =
        size === hint.length
          ? 2200
          : size === 0
            ? 640
            : direction > 0
              ? 96
              : 26;
      timer = setTimeout(tick, delay);
    };
    tick();
    onCleanup(() => clearTimeout(timer));
  },
  { immediate: true },
);
</script>
