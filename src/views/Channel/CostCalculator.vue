<template>
  <section id="finops" class="extra">
    <small>AI FinOps</small>
    <h2>AI 调用成本测算</h2>
    <p>按每百万 Token 人民币单价计算。默认值仅作演算，请替换为所用模型的合同价格。未计入缓存、固定服务费等其他费用。</p>
    <div class="inputs">
      <label v-for="[key, label] in fields" :key="key">{{ label }}
        <input v-model.number="form[key]" type="number" min="0" :max="key === 'share' ? 100 : undefined" step="any">
      </label>
    </div>
    <output v-if="totals">
      <span v-for="(amount, label) in totals" :key="label">{{ label }} <b>{{ money.format(amount) }}</b></span>
    </output>
    <p v-else role="alert">请填写非负数，任务数和 Token 数须为整数，异步占比须在 0 至 100 之间。</p>
  </section>
</template>

<script setup>
import { computed, reactive } from "vue";

const fields = [
  ["tasks", "每月任务数"], ["input", "单次输入 Token"], ["output", "单次输出 Token"],
  ["inputRate", "输入单价"], ["outputRate", "输出单价"], ["share", "异步任务占比（%）"],
  ["batchInput", "异步输入单价"], ["batchOutput", "异步输出单价"]
];
const form = reactive({
  tasks: 100000, input: 8000, output: 2000, share: 35,
  inputRate: 2, outputRate: 8, batchInput: 1, batchOutput: 4
});
const money = new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY" });
const totals = computed(() => {
  if (fields.some(([key]) => !Number.isFinite(form[key]) || form[key] < 0) ||
    form.share > 100 || ![form.tasks, form.input, form.output].every(Number.isSafeInteger)) return null;
  const cost = (a, b) => form.tasks * (form.input * a + form.output * b) / 1e6;
  const current = cost(form.inputRate, form.outputRate);
  const delta = (current - cost(form.batchInput, form.batchOutput)) * form.share / 100;
  if (![current, delta].every(Number.isFinite)) return null;
  return { 当前月成本: current, 调整后月成本: current - delta, [delta < 0 ? "预计增加" : "预计节省"]: Math.abs(delta) };
});
</script>

<style scoped>
.inputs,
output {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 18px;
}

.channel .inputs {
  margin: 22px 0;
}

input {
  width: 100%;
  padding: 10px;
  font: inherit;
  border: 1px solid #bccfe9;
  border-radius: 6px;
}

output {
  background: #eef5ff;
  padding: 20px;
}

b {
  display: block;
  font-size: 22px;
  color: #145dc2;
}
</style>
