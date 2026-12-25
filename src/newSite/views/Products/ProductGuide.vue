<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { clouds } from "../../data/products";

defineEmits(["select"]);
const products = clouds.flatMap(cloud => cloud.products);
const heading = "我们能为您提供什么？";
let total = heading.length;
const rows = [
  ["我想建多语言官网，让海外买家在 AI 搜索中找到我", "01", "07"],
  ["我想从 B2B 平台获取询盘，也想主动联系买家", "03", "06"],
  ["我想更快做出符合品牌风格的文案和海报", "08", "09"],
  ["我想持续制作短视频，吸引客户咨询", "10", "04"],
  ["我想统一运营多个平台的账号，了解哪些渠道带来了客户", "05", "12"],
  ["我想把展会交换的名片变成可持续跟进的商机", "02", "11"],
].map(([question, ...ids]) => {
  const start = total;
  total += question.length;
  const links = ids.map(id => {
    const { name } = products.find(product => product.icon === id);
    const offset = total;
    total += name.length;
    return { id, name, offset };
  });
  return { question, start, links };
});

const panel = ref(null);
const position = ref(0);
let observer;
let timer;
function showAll() {
  clearInterval(timer);
  observer?.disconnect();
  position.value = total;
}
onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)) return showAll();
  observer = new IntersectionObserver(([entry]) => {
    clearInterval(timer);
    if (!entry.isIntersecting || position.value === total) return;
    timer = setInterval(() => {
      if (++position.value >= total) showAll();
    }, 42);
  }, { threshold: 0.15 });
  observer.observe(panel.value);
});
onUnmounted(() => {
  observer?.disconnect();
  clearInterval(timer);
});
</script>

<template>
  <section id="product-guide" ref="panel" class="section section-dark" aria-labelledby="guide-title">
    <div class="container">
      <header>
        <div class="sec-tag">PRODUCT GUIDE</div>
        <h2 id="guide-title" class="sec-title" :aria-label="heading">
          <span :class="{ typing: position < heading.length }">{{ heading.slice(0, position) }}</span><span
            class="pending">{{ heading.slice(position) }}</span>
        </h2>
        <p class="sec-desc reveal">按您想解决的业务问题，为您匹配最合适的产品组合；也可以直接进入下方三大业务云，查看全部 12 款产品。</p>
      </header>
      <div class="columns">
        <span>我想解决的问题</span>
        <span>推荐产品</span>
      </div>
      <ol>
        <li v-for="row in rows" :key="row.start" :class="{ waiting: position < row.start }">
          <div>
            <span :class="{ typing: position < row.links[0].offset }">{{ row.question.slice(0, Math.max(0, position -
              row.start)) }}</span><span class="pending">{{ row.question.slice(Math.max(0, position - row.start))
              }}</span>
          </div>
          <div class="links">
            <template v-for="(link, i) in row.links" :key="link.id">
              <span v-if="i" :class="{ waiting: position < link.offset }">+</span>
              <RouterLink :to="'#product-' + link.id" :class="{ waiting: position < link.offset }"
                :aria-label="link.name" @click.exact="$emit('select', link.id)">
                <span :class="{ typing: position < link.offset + link.name.length }">{{ link.name.slice(0, Math.max(0,
                  position - link.offset)) }}</span><span class="pending">{{ link.name.slice(Math.max(0, position -
                    link.offset)) }}</span>
              </RouterLink>
            </template>
          </div>
        </li>
      </ol>
      <div class="guide-more">
        <button v-if="position < total" @click="showAll">显示全部</button>
        <RouterLink v-else to="#clouds">全部产品 ↓</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
#product-guide {
  background: radial-gradient(ellipse at 50% 0%, #173a6b, transparent 62%), #081528;
  color: #e8f2ff;
}

header {
  text-align: center;
  margin-bottom: clamp(20px, 4vh, 48px);
}

.sec-title {
  margin: 10px 0 0;
  color: #f2f8ff;
}

header .sec-desc {
  margin: clamp(12px, 1.8vh, 20px) auto 0;
}

.columns,
ol {
  max-width: 1080px;
  margin: auto;
  padding: 0;
}

.columns,
li {
  display: grid;
  grid-template-columns: 58% 1fr;
  align-items: center;
  padding: clamp(12px, 2.1vh, 24px) 2%;
  border-bottom: 1px solid #ffffff26;
}

.columns {
  grid-template-columns: 58% 1fr;
  font-size: 14px;
  color: #9db4d4;
}

.guide-more {
  display: flex;
  justify-content: center;
  margin-top: clamp(20px, 3vh, 34px);
}

button,
a {
  color: #6fc3ff;
  font-weight: 600;
}

button {
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  padding: 0;
}

a:hover,
button:hover {
  text-decoration: underline;
}

li {
  font-size: clamp(16px, 1.25vw, 19px);
  line-height: 1.6;
}

li>div:first-child {
  padding-right: 1em;
}

.links {
  display: flex;
  gap: .65em;
  align-items: center;
  color: #7f9dc4;
}

.pending,
.waiting {
  visibility: hidden;
}

.typing::after {
  content: "";
  display: inline-block;
  width: 2px;
  margin-right: -2px;
  height: 1em;
  vertical-align: -.1em;
  background: #7fd4ff;
}

@media (max-width: 800px) {
  .columns {
    grid-template-columns: auto 1fr;
  }

  .columns span+span::before {
    content: " → ";
  }

  li {
    grid-template-columns: 1fr;
    gap: 6px;
  }

  .links {
    font-size: 15px;
  }
}
</style>
