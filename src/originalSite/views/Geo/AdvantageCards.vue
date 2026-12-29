<template>
  <div class="advantages">
    <article v-for="([name, summary, detail], index) in items" :key="name" tabindex="0">
      <h3>
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="8" y="6" width="24" height="24" rx="6" fill="#cbf5ff" />
          <path :d="icons[index]" transform="translate(2 1)" fill="none" stroke="#086afa" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        {{ name }}
      </h3>
      <div class="copy">
        <span class="summary">{{ summary }}</span>
        <span class="detail">{{ detail }}</span>
      </div>
    </article>
  </div>
</template>

<script setup>
defineProps({ items: { type: Array, required: true } });

const icons = [
  "M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M7 13v-3m4 3V6m4 7V9",
  "M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6",
  "M3 6l9-4 9 4-9 4zM3 11l9 4 9-4M3 16l9 5 9-5",
  "M3 21V4m0 17h18M6 15l5-6 4 3 6-8m-6 0h6v6",
  "M14 4H4q-2 0-2 2v14q0 2 2 2h14q2 0 2-2v-8M8 16l1-4L19 2l3 3-10 10z",
  "M2 4h20l-8 10v6l-4 2v-8zM7 9h10"
];
</script>

<style scoped>
.advantages {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(12px, 1vw, 20px);
  text-align: left;
}

article {
  display: grid;
  align-content: center;
  padding: clamp(14px, 2.5vh, 28px) clamp(14px, 1.5vw, 30px);
  background: white;
  border: 1px solid #e7eef9;
  border-radius: 10px;
  box-shadow: 0 8px 30px #183e780a;
}

h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding-bottom: clamp(10px, 1.6vh, 18px);
  border-bottom: 1px solid #e6edf6;
  color: #122b52;
  font-size: clamp(15px, 1.1vw, 19px);
  line-height: 1.4;
}

svg {
  width: 32px;
  flex: none;
}

.copy {
  display: grid;
  align-items: center;
  gap: 6px;
  margin-top: clamp(10px, 1.6vh, 18px);
  font-size: 14px;
  line-height: 1.65;
  color: #506482;
}

.summary {
  color: #284875;
  font-size: 15px;
}

@media (hover: hover) and (pointer: fine) {
  article {
    grid-template-rows: auto 1fr;
  }

  h3 {
    grid-area: 1 / 1;
  }

  .copy {
    display: contents;
  }

  .summary {
    grid-area: 2 / 1;
    align-self: center;
    padding-top: clamp(10px, 1.6vh, 18px);
    min-height: 3.8em;
    display: flex;
    align-items: center;
  }

  .detail {
    grid-area: 1 / 1 / 3 / 2;
    align-self: center;
    opacity: 0;
    pointer-events: none;
  }

  article:is(:hover, :focus-visible) :is(h3, .summary) {
    opacity: 0;
    pointer-events: none;
  }

  article:is(:hover, :focus-visible) .detail {
    opacity: 1;
    pointer-events: auto;
  }

  article:is(:hover, :focus-visible) {
    transform: translateY(-4px);
    border-color: #a8d4ff;
    box-shadow: 0 12px 32px #1352a51a;
  }
}

@media (prefers-reduced-motion: no-preference) {
  article {
    transition: transform .22s, box-shadow .22s, border-color .22s;
  }

  h3,
  .copy>span {
    transition: opacity .18s;
  }
}

@media (max-width: 640px) {
  .advantages {
    grid-template-columns: 1fr;
  }
}
</style>
