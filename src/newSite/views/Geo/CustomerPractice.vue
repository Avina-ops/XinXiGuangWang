<script setup>
import { applications } from './content'
</script>

<template>
  <div class="examples" role="region" aria-label="GEO 行业应用示例">
    <article v-for="[industry, question, action] in applications" :key="industry" class="reveal">
      <h3>{{ industry }}</h3>
      <p class="question">{{ question }}</p>
      <p>{{ action }}</p>
    </article>
  </div>
</template>

<style scoped>
.examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 255px), 1fr));
  gap: 16px;
}

article {
  padding: 20px;
  border: 1px solid #dae6f6;
  border-radius: 14px;
  background: white;
  color: #506583;
  line-height: 1.7;
}

h3 {
  color: #165cc9;
  font-size: 16px;
}

.question {
  margin: 10px 0;
  color: #10294e;
  font-weight: 600;
}

@media (min-width: 1220px) {
  .examples {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
