<template>
  <!-- 行业解决方案弹窗 -->
  <dialog ref="dialog" id="industry-detail" :data-sector="sector?.id" aria-labelledby="detail-title"
    @cancel.prevent="close">
    <button type="button" autofocus @click="close">
      ← 返回行业解决方案
    </button>
    <div class="sector-en">{{ sector?.en }}</div>
    <h2 id="detail-title">{{ sector?.title }}</h2>
    <ExportDetail v-if="sector?.id === 'export'" :enabled="enabled" />
    <TelecomDetail v-if="sector?.id === 'telecom'" />
    <PublicDetail v-if="sector?.id === 'public'" />
  </dialog>
</template>

<script setup>
import { ref, watchEffect } from "vue";
import { useRouter } from "vue-router";
import ExportDetail from "./ExportDetail.vue";
import TelecomDetail from "./TelecomDetail.vue";
import PublicDetail from "./PublicDetail.vue";

const props = defineProps({
  sector: Object,
  enabled: Boolean,
});
const router = useRouter();
const dialog = ref(null);
const close = () => {
  if (history.state?.industryDetail) router.back();
  else router.replace({ hash: "#solutions" });
};
watchEffect(
  () => {
    if (!dialog.value) return;
    if (props.sector) {
      if (!dialog.value.open) dialog.value.showModal();
      dialog.value.scrollTop = 0;
    } else dialog.value.close();
  },
  { flush: "post" },
);
</script>
