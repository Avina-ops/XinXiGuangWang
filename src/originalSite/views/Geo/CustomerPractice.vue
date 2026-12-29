<script setup>
import { applications } from './content'
</script>

<template>
  <div class="examples" role="region" aria-label="GEO 行业应用示例">
    <article v-for="industry in applications" :key="industry" class="reveal">
      <h3>{{ industry }}</h3>
    </article>
  </div>
</template>

<style scoped>
.examples {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(10px, 1.6dvh, 18px);
  --subheading-size: clamp(17px, min(1.55vw, 2.5dvh), 24px);
}

article {
  padding: clamp(10px, 2dvh, 24px) clamp(12px, 1.2vw, 24px);
  border: 1px solid #dae6f6;
  border-radius: 14px;
  background: white;
  color: #506583;
  font-size: clamp(14px, min(1.1vw, 1.9dvh), 18px);
  line-height: 1.55;
}

h3 {
  margin: 0;
}

h3 {
  color: #165cc9;
}

@media (max-width: 1000px),
(max-height: 600px) {
  .examples {
    grid-template-columns: none;
    grid-auto-flow: column;
    grid-auto-columns: 46%;
    grid-template-rows: repeat(2, auto);
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
  }

  article {
    scroll-snap-align: start;
  }
}

@media (max-width: 600px) {
  .examples {
    grid-auto-columns: 92%;
  }
}

@media (max-height: 600px) {
  .examples {
    grid-template-rows: auto;
  }
}
</style>
