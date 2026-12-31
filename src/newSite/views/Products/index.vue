<script setup>
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from "vue";
import { useRoute } from "vue-router";
import { CircleCheckFilled, Right, Close } from "@element-plus/icons-vue";
import { clouds, productsById } from "../../data/products";
import { plans } from "../../data/plans";
import { combinations } from "../../data/combinations";
import { banners, benefits, presentations, journeys, editions, faq } from "./content";
import HeroPrism from "../Home/HeroPrism.vue";
import ProductPreview from "./ProductPreview.vue";
import AiPreview from "../AiPreview.vue";
import Contact from "../Contact/index.vue";
import CarouselDots from "../../layout/CarouselDots.vue";
import SiteFooter from "../../layout/SiteFooter.vue";
import { useCarousel } from "../../layout/useCarousel";

const route = useRoute();
const { slide, progress, paused } = useCarousel(banners);
const banner = computed(() => banners[slide.value]);
let startTouch;
function swipe(event) {
  if (!startTouch) return;
  const dx = event.changedTouches[0].clientX - startTouch.clientX;
  const dy = event.changedTouches[0].clientY - startTouch.clientY;
  startTouch = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    slide.value = (slide.value + (dx < 0 ? 1 : -1) + banners.length) % banners.length;
  }
}
const nav = [
  ["product-guide","产品全景"], ["product-features","产品功能"], ["product-combinations","产品组合"],
  ["sku","服务版本"], ["product-faq","常见问题"]
];
const colors = ["#126bf1","#7749df","#008e91","#3452b6"];
const groupName = cloud => cloud.label.split(" · ")[1];
const product = ref(clouds[0].products[0]);
const category = computed(() => clouds.findIndex(group => group.products.some(p => p.icon === product.value.icon)));
const info = computed(() => presentations[product.value.icon]);
const preview = computed(() => {
  const [, , , , type, badge, value, rows] = info.value;
  return { title: product.value.position, type, badge, value, rows };
});
const combo = ref(0);
const journey = computed(() => journeys[combo.value]);
const current = ref(nav[0][0]);
const navEl = ref(null);
function updateNav() {
  const line = navEl.value.getBoundingClientRect().bottom + 40;
  current.value = nav.filter(([id]) => document.getElementById(id).getBoundingClientRect().top <= line).at(-1)?.[0] ?? nav[0][0];
}
onMounted(() => {
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", updateNav));

function selectHash(hash) {
  const cloud = clouds.find(group => "#" + group.id === hash);
  const target = cloud?.products[0] ?? productsById.get(hash.match(/^#product-(\d+)$/)?.[1]?.padStart(2,"0"));
  if (target) product.value = target;
}
watch(() => route.hash, selectHash, { immediate: true });
const dialog = ref(null);
const request = ref(null);
async function consult(intent, interest = "") {
  request.value = { intent, interest };
  await nextTick();
  dialog.value.showModal();
  dialog.value.scrollTop = 0;
}
const comparisons = [
  ["适用企业","audience"],["产品配置","products"],["交付方式","deployment"],["计费方式","price"]
];
</script>

<template>
  <div class="products-page">
    <section class="product-hero" :style="{ '--wash': banner[6] }" aria-roledescription="轮播" aria-label="产品与服务"
      @touchstart.passive="startTouch = $event.touches.length === 1 ? $event.touches[0] : null"
      @touchend="swipe" @touchcancel="startTouch = null">
      <div class="wrap hero-grid">
        <div class="pitch" :key="banner[0]">
          <h1>{{ banner[0] }}<br>{{ banner[1] }}</h1>
          <p>{{ banner[2] }}</p>
          <div class="actions">
            <RouterLink class="primary" :to="slide ? '#cloud'+slide : '#product-guide'" @click="selectHash('#cloud'+slide)">{{ banner[3] }}</RouterLink>
            <button class="secondary" @click="consult('demo',slide ? groupName(clouds[slide-1]) : '')">预约产品演示</button>
          </div>
        </div>
        <div class="art"><HeroPrism :key="banner[4]" :visual="banner[4]" :title="banner[5]" /></div>
        <CarouselDots v-model="slide" v-model:paused="paused" :progress="progress" :labels="banners.map(b=>b[0])" aria-label="产品轮播控制"/>
      </div>
    </section>
    <nav ref="navEl" class="product-nav" aria-label="产品与服务分区">
      <RouterLink v-for="[id,label] in nav" :key="id" :to="'#'+id" :class="{ active:current===id }">{{ label }}</RouterLink>
    </nav>
    <section id="product-guide" class="wrap">
      <h2>三大产品体系，按需选择，灵活组合</h2>
      <p>无论是拓展客户、制作营销内容，还是管理销售与经营数据，都能找到适合的产品。</p>
      <div class="catalog">
        <article v-for="(cloud,i) in clouds" :key="cloud.id" :style="{ '--accent':colors[i] }">
          <h3>{{ groupName(cloud) }}</h3><p>{{ benefits[i] }}</p>
          <RouterLink v-for="item in cloud.products" :key="item.icon" :to="'#product-'+item.icon" @click="product=item">
            <component :is="presentations[item.icon][0]"/><strong>{{ item.name }}</strong><span>{{ item.position }}</span><Right/>
          </RouterLink>
        </article>
      </div>
    </section>

    <section id="product-features" class="wash" :style="{'--accent':colors[category]}">
      <div class="wrap">
        <h2>从市场获客到客户经营，找到适合您的产品</h2>
        <div class="tabs" role="group" aria-label="产品体系">
          <button v-for="(group,i) in clouds" :key="group.id" :aria-pressed="category===i" @click="product=group.products[0]">{{ groupName(group) }}</button>
        </div>
        <div class="options" role="group" aria-label="切换产品">
          <button v-for="item in clouds[category].products" :key="item.icon" :aria-pressed="product.icon===item.icon" @click="product=item">{{ item.name }}</button>
        </div>
        <article class="feature" :key="product.icon" aria-live="polite">
          <div>
            <strong>{{ product.name }}</strong>
            <h3>{{ info[1] }}</h3>
            <p>{{ info[2] }}</p>
            <ul><li v-for="label in info[3].split(' ')" :key="label"><CircleCheckFilled/>{{ label }}</li></ul>
            <div class="actions">
              <button class="primary" @click="consult('demo',product.name)">预约产品演示</button>
              <button class="secondary" @click="consult('quote',product.name)">咨询产品价格</button>
            </div>
          </div>
          <ProductPreview v-if="preview.rows || product.icon === '01'" :product="product" :preview="preview"/>
          <AiPreview v-else :item="preview"/>
        </article>
      </div>
    </section>

    <section id="product-combinations" class="wrap">
      <h2>多款产品协同使用，减少跨环节重复工作</h2>
      <p>从新品上市到海外市场拓展，根据实际工作流程组合产品，让市场、内容与销售团队更顺畅地协作。</p>
      <div class="tabs combo-tabs" role="group" aria-label="应用场景">
        <button v-for="([name],i) in journeys" :key="name" :aria-pressed="i===combo" @click="combo=i">{{ name }}</button>
      </div>
      <article class="journey" :key="combo" aria-live="polite">
        <h3>{{ journey[1] }}</h3><p>{{ journey[2] }}</p>
        <ol><li v-for="(step,i) in journey[3].split(' ')" :key="step"><b>0{{ i+1 }}</b>{{ step }}<Right v-if="i<3"/></li></ol>
        <div class="bundle">
          <RouterLink v-for="item in combinations[combo].products" :key="item.icon" :to="'#product-'+item.icon" @click="product=item"><component :is="presentations[item.icon][0]"/>{{ item.name }}</RouterLink>
        </div>
        <button class="text-link" @click="consult('quote',combinations[combo].title+'组合')">咨询产品组合 →</button>
      </article>
    </section>

    <section id="sku" class="wash">
      <div class="wrap">
        <h2>从轻量启用到专属部署，匹配企业不同阶段的需求</h2>
        <p>根据团队规模、业务范围和服务需求，选择适合的产品配置与交付方式。</p>
        <div class="plans">
          <article v-for="(plan,i) in plans" :key="plan.id" :style="{ '--accent':colors[i] }">
            <component :is="editions[i][2]"/><h3>{{ plan.name }}</h3>
            <strong>{{ editions[i][0] }}</strong><p>适合{{ plan.audience }}</p>
            <ul><li v-for="item in plan.products" :key="item"><CircleCheckFilled/>{{ item }}</li></ul>
            <small>{{ plan.deployment }}</small>
            <button class="secondary" @click="consult('quote',plan.name)">{{ editions[i][1] }}</button>
          </article>
        </div>
        <details class="comparison">
          <summary><span>展开完整版本对比 ↓</span><span>收起版本对比 ↑</span></summary>
          <div tabindex="0" role="region" aria-label="版本对比表">
            <table>
              <thead><tr><th>对比项目</th><th v-for="plan in plans" :key="plan.id">{{ plan.name }}</th></tr></thead>
              <tbody><tr v-for="[label,field] in comparisons" :key="field"><th scope="row">{{ label }}</th>
                <td v-for="plan in plans" :key="plan.id">{{ field==='products' ? plan.products.join('；') : plan[field] }}</td>
              </tr></tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
    <section id="product-faq" class="wrap">
      <h2>产品选购常见问题</h2>
      <details v-for="[q,a] in faq" :key="q"><summary>{{ q }}</summary><p>{{ a }}</p></details>
    </section>
    <section id="product-demo">
      <h2>找到适合您企业的产品与服务</h2>
      <p>告诉我们您的业务需求，获取针对性的产品推荐、功能演示与服务报价。</p>
      <div class="actions">
        <button class="primary" @click="consult('demo')">预约产品演示</button>
        <button class="secondary" @click="consult('quote')">获取服务报价</button>
      </div>
    </section>
    <dialog ref="dialog" aria-label="产品咨询" @close="request=null" @click.self="dialog.close()">
      <button class="close" aria-label="关闭咨询" @click="dialog.close()"><Close/></button>
      <Contact v-if="request" embedded :product-request="request"/>
    </dialog>
  </div>
  <SiteFooter/>
</template>

<style scoped src="./products.css"></style>
