<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import PageBanner from "../../layout/PageBanner.vue";

const route = useRoute();
const topics = { consult: "产品咨询", geo: "GEO 诊断", partner: "商务合作", career: "加入我们" };
const topic = ref("consult");
const status = ref("");
watch(() => route.query.topic, value => {
  topic.value = Object.hasOwn(topics, value) ? value : "consult";
  status.value = "";
}, { immediate: true });

async function submit(event) {
  const form = event.currentTarget;
  if (status.value === "sending") return;
  status.value = "sending";
  try {
    const response = await fetch("/home/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (response.status !== 201) throw new Error();
    form.reset();
    topic.value = "consult";
    status.value = "sent";
  } catch { status.value = "error"; }
}
</script>

<template>
  <PageBanner title="联系我们" label="CONTACT US" intro="了解 GEO 诊断或洽谈商务合作。" />
  <section class="section-light">
    <form class="inquiry container" @submit.prevent="submit">
      <h2>提交咨询</h2>
      <RouterLink class="link-arrow" to="/demo.html">预约产品演示 →</RouterLink>
      <label>咨询类型<select v-model="topic" name="topic">
          <option v-for="(label, key) in topics" :key="key" :value="key">{{ label }}</option>
        </select></label>
      <label>姓名<input name="name" required maxlength="50" autocomplete="name" /></label>
      <label>联系电话<input name="phone" type="tel" required pattern="[+]?[0-9]{7,15}" autocomplete="tel"
          placeholder="7 至 15 位数字，可加国际区号" /></label>
      <label>需求说明（选填）<textarea name="message" maxlength="600" rows="4"></textarea></label>
      <p>提交后将保存以上信息，用于联系您处理本次咨询。</p>
      <button class="btn btn-primary" :disabled="status === 'sending'">提交咨询 →</button>
      <p role="status">{{ status === 'sent' ? '已收到您的咨询。' : status === 'error' ? '提交失败，请检查信息后重试。' : '' }}</p>
    </form>
  </section>
</template>
