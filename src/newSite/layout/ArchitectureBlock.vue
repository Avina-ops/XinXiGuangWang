<template>
  <section id="technology" class="section section-dark grid-bg-dark">
    <div class="tech-horizon skyline" aria-hidden="true"></div>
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
    <div class="container mechanisms">
      <div class="mechanism-intro reveal">
        <div v-if="mechTag" class="sec-tag cyan">{{ mechTag }}</div>
        <h2 class="sec-title">{{ mechTitle }}<span class="hl">{{ mechHl }}</span></h2>
        <p v-if="mechDesc" class="sec-desc">{{ mechDesc }}</p>
      </div>
      <ul class="mechanism-list reveal">
        <li v-for="(item, i) in mechanisms" :key="item.title">
          <button type="button" :aria-expanded="expanded === i" :aria-controls="'mechanism-' + i"
            @click="expanded = expanded === i ? null : i">
            <span class="name">{{ item.title }}<small lang="en">{{ item.en }}</small></span>
            <span class="summary">{{ item.summary }}</span>
            <span class="toggle" aria-hidden="true">{{ expanded === i ? '−' : '+' }}</span>
          </button>
          <p v-show="expanded === i" :id="'mechanism-' + i">{{ item.desc }}</p>
        </li>
      </ul>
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
import { ref } from "vue";
import { layers, mechanisms } from "../data/architecture";

const expanded = ref(null);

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
}

.mechanisms {
  display: grid;
  grid-template-columns: 32% minmax(0, 1fr);
  gap: 32px 6%;
  align-items: center;
}

.mechanism-intro .sec-desc {
  margin-inline: 0
}

.arch-more {
  grid-column: 1 / -1
}

.mechanism-list {
  --line: 1px solid #a0caff38;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: var(--line);
}

.mechanism-list li {
  border-bottom: var(--line)
}

.mechanism-list button {
  display: grid;
  grid-template-columns: 39% 1fr 28px;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: clamp(12px, 2dvh, 24px) 4px;
  background: transparent;
  border: 0;
  text-align: left;
  font: inherit;
  color: white;
  cursor: pointer;
}

.mechanism-list button:hover {
  background: #80baff0c
}

.name {
  font-size: clamp(17px, 1.4vw, 20px);
  font-weight: 700;
  line-height: 1.4
}

.name small {
  display: block;
  margin-top: 4px;
  color: #80dafa;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: .04em;
}

.summary,
.mechanism-list p {
  color: #bfcee6;
  font-size: 15px;
  line-height: 1.65;
}

.mechanism-list p {
  margin: 0 44px 16px 4px
}

.toggle {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid #80dafa80;
  color: #80dafa;
  font-size: 21px;
  line-height: 1;
}

[aria-expanded="true"] .toggle {
  background: #80dafa;
  color: #091933
}

@media (max-width: 1000px) {
  .mechanisms {
    grid-template-columns: minmax(0, 1fr)
  }
}

@media (max-width: 700px) {
  .mechanism-list button {
    grid-template-columns: 1fr 28px;
    gap: 6px 12px;
    padding-block: 18px;
  }

  .toggle {
    grid-area: 1 / 2 / 3 / 3
  }

  .mechanism-list p {
    margin-right: 4px
  }
}
</style>
