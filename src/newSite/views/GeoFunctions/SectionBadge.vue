<template>
  <strong class="section-badge">
    <span class="badge-num">{{ number }}</span>
    <span class="badge-text">{{ label }}</span>
  </strong>
</template>

<script setup>
defineProps({
  number: { type: String, required: true },
  label: { type: String, required: true }
});
</script>

<style scoped>
.section-badge {
  display: inline-flex;
  align-items: stretch;
  max-width: 100%;
  padding: 3px 13px 3px 3px;
  border-radius: 9px;
  background: linear-gradient(165deg, #4b9bff 0%, #1671f0 55%, #0b55cc 100%);
  box-shadow:
    0 4px 0 #0b4bb0,
    0 8px 16px #1468ee33,
    inset 0 1px 0 #ffffff80;
  color: #fff;
  line-height: 1;
  vertical-align: middle;
}

.badge-num {
  display: grid;
  place-items: center;
  flex: none;
  min-width: 34px;
  padding: 6px 8px;
  border-radius: 6px;
  background: linear-gradient(160deg, #b6dcff 0%, #5ea6ff 42%, #2278f5 100%);
  box-shadow:
    inset 0 1px 1px #ffffffd9,
    inset 0 -2px 3px #0a4dbb66,
    0 1px 2px #063a9a55;
  font: 900 16px/1 "Arial Black", "Arial", sans-serif;
  letter-spacing: 0.04em;
  color: #fff;
  text-shadow: 0 -1px 0 #0a4bb8, 0 1px 1px #ffffff66;
}

.badge-text {
  display: flex;
  align-items: center;
  min-width: 0;
  margin-left: 10px;
  font: 700 13px/1.25 "Microsoft YaHei", "PingFang SC", sans-serif;
  letter-spacing: 0.08em;
  text-shadow: 0 1px 2px #083b9966;
}

@media (max-width: 720px) {
  .section-badge {
    padding: 3px 10px 3px 3px;
    border-radius: 8px;
  }

  .badge-num {
    min-width: 30px;
    padding: 5px 7px;
    font-size: 14px;
  }

  .badge-text {
    margin-left: 8px;
    font-size: 12px;
    letter-spacing: 0.04em;
  }
}
</style>
