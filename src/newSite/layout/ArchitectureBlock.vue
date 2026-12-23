<template>
  <section id="technology" class="section section-dark grid-bg-dark">
    <div class="glow-orb" style="width:400px; height:400px; background:rgba(37,99,235,0.25); top:10%; right:-100px">
    </div>
    <div class="container">
      <div class="sec-head center reveal">
        <div v-if="tag" class="sec-tag cyan">{{ tag }}</div>
        <h2 class="sec-title">{{ title }}<span class="hl">{{ hl }}</span></h2>
        <p v-if="desc" class="sec-desc">{{ desc }}</p>
      </div>
      <div class="arch-layers reveal">
        <div v-for="layer in layers" :key="layer.id" class="arch-layer">
          <div class="arch-layer-name"><span class="arch-layer-id">{{ layer.id }}</span><span
              class="arch-layer-title">{{ layer.title }}</span></div>
          <div class="arch-layer-items"><span v-for="item in layer.items" :key="item" class="arch-item">{{ item
          }}</span>
          </div>
        </div>
      </div>
      <p v-if="note" class="arch-note">{{ note }}</p>
    </div>
  </section>
  <section class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div v-if="mechTag" class="sec-tag cyan">{{ mechTag }}</div>
        <h2 class="sec-title">{{ mechTitle }}<span class="hl">{{ mechHl }}</span></h2>
        <p v-if="mechDesc" class="sec-desc">{{ mechDesc }}</p>
      </div>
      <div class="mechanism-grid">
        <div v-for="(item, i) in mechanisms" :key="item.title" class="mechanism-card reveal"
          :class="i % 3 ? 'reveal-delay-' + (i % 3) : ''">
          <div class="mechanism-icon"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path v-for="d in item.icon" :key="d" :d="d" />
            </svg></div>
          <div class="mechanism-title">{{ item.title }}</div>
          <p class="mechanism-desc">{{ item.desc }}</p>
        </div>
      </div>
      <div v-if="more" class="reveal arch-more">
        <RouterLink class="btn btn-outline-light" to="/technology.html">深入了解技术架构
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { layers, mechanisms } from "../data/architecture";

defineProps({
  tag: {
    type: String, default: ""
  },
  title: {
    type: String, required: true
  },
  hl: {
    type: String, default: ""
  },
  desc: {
    type: String, default: ""
  },
  note: {
    type: String, default: ""
  },
  mechTag: {
    type: String, default: ""
  },
  mechTitle: {
    type: String, default: "六大核心"
  },
  mechHl: {
    type: String, default: "工程机制"
  },
  mechDesc: {
    type: String, default: ""
  },
  more: {
    type: {
      type: Boolean, default: false
    }
  }
});

</script>

<style scoped>
.arch-note {
  margin: 22px 0 0;
  color: #9fb4d6;
  font-size: 13px;
  letter-spacing: 0.04em;
  text-align: center;
}

.arch-more {
  margin-top: 50px;
  text-align: center;
}

@media (min-width: 1001px) and (max-height: 840px) {
  #technology .arch-layer-name {
    padding: 6px 10px;
  }

  #technology .arch-layer-items {
    gap: 6px;
    padding: 6px;
  }

  .arch-item {
    padding: 3px 7px;
  }

  .arch-note {
    margin-top: 12px;
  }

  .mechanism-grid {
    gap: 14px;
  }

  .mechanism-grid .mechanism-card {
    padding: 14px 16px;
  }

  .mechanism-icon {
    width: 36px;
    height: 36px;
  }

  .mechanism-title {
    margin: 8px 0 4px;
    font-size: 17px;
  }

  .mechanism-desc {
    margin: 0;
    line-height: 1.55;
  }
}
</style>
