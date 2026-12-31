<template>
  <div class="solutions">
    <IndustryCarousel
      @select="context = $event === 'overview' ? {} : { solution: $event }"
    />
    <section id="industries" class="wrap">
      <h2>行业解决方案，让获客更精准、转化更高效</h2>
      <div class="industries" role="group" aria-label="选择行业">
        <button
          v-for="item in sectors"
          :key="item.id"
          :aria-pressed="item.id === sector.id"
          @click="chooseSector(item)"
        >
          <component :is="industryIcons[item.id]" aria-hidden="true" />{{
            item.name
          }}
        </button>
      </div>
      <div class="showcase" :key="sector.id" aria-live="polite">
        <div class="message">
          <b>{{ sector.name }}解决方案</b>
          <h3>{{ sector.title }}</h3>
          <p>{{ sector.intro }}</p>
          <div class="product-links">
            <RouterLink
              v-for="p in recommended"
              :key="p.name"
              :to="productLink(p)"
              :title="p.detail"
              >{{ p.name }} ↗</RouterLink
            >
          </div>
          <RouterLink class="primary" :to="contact({ sector: sector.id })"
            >获取{{ sector.name }}方案</RouterLink
          >
        </div>
        <IndustryResult :sector="sector.id" :icon="industryIcons[sector.id]" />
      </div>
      <RouterLink class="other" :to="contact({ sector: 'other' })"
        >咨询其他行业需求 →</RouterLink
      >
    </section>
    <section id="applications">
      <div class="wrap">
        <h2>客户案例</h2>
        <div class="filters" role="group" aria-label="按行业筛选案例">
          <button
            v-for="item in filters"
            :key="item.name"
            :aria-pressed="filter === item.name"
            @click="chooseFilter(item)"
          >
            {{ item.name }}
          </button>
        </div>
        <div class="stories">
          <RouterLink
            v-for="item in stories.slice(0, limit)"
            :key="item.displayOrder"
            class="story"
            :to="{
              query: { project: item.headline },
              hash: '#solution-contact',
            }"
            @click="context = projectContext(item)"
          >
            <div class="client">
              <component :is="item.icon" aria-hidden="true" />{{
                item.clientType
              }}
            </div>
            <h3>{{ item.headline }}</h3>
            <p>{{ item.summary }}</p>
            <strong>咨询类似项目 →</strong>
          </RouterLink>
        </div>
        <button
          v-if="stories.length > 3"
          class="other"
          @click="limit = limit === 3 ? stories.length : 3"
        >
          {{ limit === 3 ? "查看全部案例 ↓" : "收起案例 ↑" }}
        </button>
      </div>
    </section>
    <section id="solution-contact">
      <h2>获取专属行业解决方案</h2>
      <p v-if="selectedName">
        {{ selectedName }}
        <button @click="context = {}" aria-label="清除已选需求">×</button>
      </p>
      <div>
        <RouterLink class="primary" :to="contact(context)"
          >咨询解决方案</RouterLink
        >
        <RouterLink :to="contact(context, 'demo')">预约产品演示</RouterLink>
        <RouterLink :to="contact(context, 'technology')"
          >预约技术交流</RouterLink
        >
      </div>
    </section>
  </div>
  <SiteFooter />
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import {
  FirstAidKit,
  OfficeBuilding,
  Reading,
  Shop,
  ShoppingBag,
  Suitcase,
  Goods,
  Box,
  Van,
  Food,
  ShoppingCart,
  House,
  Sell,
  Promotion,
} from "@element-plus/icons-vue";
import { catalog } from "../../data/products";
import SiteFooter from "../../layout/SiteFooter.vue";
import { cases, filters } from "../Cases/cases";
import IndustryResult from "./IndustryResult.vue";
import IndustryCarousel from "./IndustryCarousel.vue";
import { scenes } from "./scenes";
import { sectors } from "../../data/industrySolutions";

const route = useRoute();
const sector = ref(sectors[0]);
const context = ref({});

const limit = ref(3);
const filter = ref(filters[0].name);
const industryIcons = {
  manufacturing: OfficeBuilding,
  retail: ShoppingBag,
  healthcare: FirstAidKit,
  education: Reading,
  local: Shop,
  business: Suitcase,
  fashion: Goods,
  fmcg: Box,
  wholesale: Van,
  dining: Food,
  mall: ShoppingCart,
  renovation: House,
  grocery: Sell,
  foreignTrade: Promotion,
};
const productsByName = new Map(
  catalog.map((product) => [product.name, product]),
);
const selectedName = computed(
  () =>
    context.value.project ||
    scenes.find((scene) => scene.id === context.value.solution)?.name ||
    sectors.find((item) => item.id === context.value.sector)?.name,
);
const stories = computed(() =>
  cases.filter(
    (item) =>
      filter.value === filters[0].name || item.industry === filter.value,
  ),
);
const recommended = computed(() =>
  sector.value.products.map((name) => productsByName.get(name)),
);

function chooseSector(item) {
  sector.value = item;
  context.value = { sector: item.id };
}

function chooseFilter(item) {
  limit.value = 3;
  filter.value = item.name;
  context.value = { sector: item.sector, solution: item.solution };
}

function projectContext(item) {
  const { sector, solution } = filters.find(
    (entry) => entry.name === item.industry,
  );
  return { sector, solution, project: item.headline };
}

function contact(details, topic = "solutions") {
  const mode = topic === "demo" ? { intent: "demo" } : { topic };
  return {
    path: "/contact.html",
    query: { ...details, ...mode },
    hash: "#book",
  };
}

function productLink(product) {
  return {
    path: "/products.html",
    query: { sector: sector.value.id },
    hash: "#product-" + product.icon,
  };
}

watch(
  () => route.fullPath,
  () => {
    const scene = scenes.find((item) => "#" + item.id === route.hash);
    const item = sectors.find((entry) => entry.id === route.query.sector);
    const project = cases.find(
      (entry) => entry.headline === route.query.project,
    );
    if (route.hash === "#solution-contact" && project)
      context.value = projectContext(project);
    else if (scene) context.value = { solution: scene.id };
    else if (item && route.hash === "#industries") chooseSector(item);
    else context.value = {};
  },
  { immediate: true },
);
</script>

<style scoped src="./solutions.css"></style>
