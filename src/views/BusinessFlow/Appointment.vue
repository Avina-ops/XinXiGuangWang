<script setup>
import { ref } from "vue";
// 表单接口前缀由 .env.development / .env.production 的 VITE_API_BASE 提供
const API_BASE = import.meta.env.VITE_API_BASE || "/api";
const dialog = ref(null);
const busy = ref(false);
const receipt = ref("");
const error = ref("");
const minDate = ref("");
defineExpose({
  open() {
    minDate.value = new Date(Date.now() + 32 * 3600000).toISOString().slice(0, 10);
    dialog.value.showModal();
  }
});
async function submit(event) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    const response = await fetch(API_BASE + "/appointments", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(event.target))),
      signal: AbortSignal.timeout(15000)
    });
    if (response.status === 422) {
      error.value = "请检查姓名、电话和预约日期。";
      return;
    }
    if (response.status !== 201) throw new Error();
    const { id } = await response.json();
    if (!id) throw new Error();
    receipt.value = id;
  } catch {
    error.value = "未收到预约回执，请检查网络或稍后重试。";
  } finally { busy.value = false; }
}
</script>
<template>
  <dialog ref="dialog" aria-labelledby="booking-title" @keydown.stop @wheel.stop>
    <button class="close" aria-label="关闭" @click="dialog.close()">×</button>
    <h2 id="booking-title">{{ receipt ? "已收到预约申请" : "预约专属演示" }}</h2>
    <div v-if="receipt" role="status">预约编号 {{ receipt.slice(0, 8) }}<br>具体时间以电话确认为准。</div>
    <form v-else @submit.prevent="submit">
      <label>姓名<input name="name" required maxlength="50" autocomplete="name" pattern=".*\S.*"></label>
      <label>联系电话<input type="tel" name="phone" autocomplete="tel" required pattern="\+?[0-9]{7,15}"
          placeholder="请输入 7 至 15 位号码"></label>
      <label>期望日期（北京时间）<input type="date" required name="date" :min="minDate"></label>
      <label>期望时段<select name="period">
          <option>上午</option>
          <option>下午</option>
        </select></label>
      <div>信息仅用于联系您安排演示，提交后需人工确认时间。</div>
      <div v-if="error" role="alert">{{ error }}</div>
      <button class="send" :disabled="busy">{{ busy ? "正在提交…" : "提交预约申请" }}</button>
    </form>
  </dialog>
</template>
<style scoped>
dialog {
  width: min(90vw, 420px);
  border: 0;
  border-radius: 18px;
  padding: 28px;
  color: #132d55;
  background: white;
  font-size: 14px;
  line-height: 1.6;
  overscroll-behavior: contain;
}

dialog::backdrop {
  background: #010b22b8;
}

h2 {
  margin: 0 0 16px;
}

form {
  display: grid;
  gap: 12px;
}

input,
select {
  display: block;
  margin-top: 4px;
  border: 1px solid #bdcde2;
  border-radius: 6px;
  padding: 10px;
  width: 100%;
  font: inherit;
  color: inherit;
  background: white;
}

dialog .close {
  position: absolute;
  top: 14px;
  right: 14px;
  font-size: 24px;
}

dialog .send {
  color: white;
  background: #125edf;
  padding: 12px;
  border-radius: 6px;
}

[role=alert] {
  color: #ad2828;
}
</style>
