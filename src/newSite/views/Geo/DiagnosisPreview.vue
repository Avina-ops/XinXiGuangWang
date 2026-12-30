<template>
  <dialog ref="dialog" aria-labelledby="report-title" @click.self="dialog.close()">
    <div>
      <button aria-label="关闭报告" autofocus @click="dialog.close()">×</button>
      <h2 id="report-title">品牌 AI 可见度报告</h2>
      <p>近 7 天 · 工业泵选型问题组 · 豆包与 DeepSeek</p>
      <Panel title="品牌趋势" diagnostic />
      <p>20 条有效回答中，12 条提及本品牌，8 条明确推荐。可先查看未提及品牌的回答，再对照同行被引用的资料，确定要补充的内容。</p>
      <dl>
        <dt>同行对比</dt>
        <dd>在 10 条有明确排序的回答中，本品牌排名第一 3 次，同行 A 排名第一 5 次。</dd>
        <dt>引用证据</dt>
        <dd>16 条可观测引用的回答中，4 条引用品牌官网。示例引用页为同行 A《耐腐蚀材质对照表》。</dd>
        <dt>原始回答示例</dt>
        <dd>“选择工业泵前，请对照介质、温度和材质的适用范围。”</dd>
        <dt>优先任务</dt>
        <dd>补充材质选型表与应用案例，发布后用原问题组复测。</dd>
      </dl>
      <RouterLink :to="audit" @click="dialog.close()">申请 GEO 诊断 →</RouterLink>
    </div>
  </dialog>
</template>

<script setup>
import { ref } from "vue";
import Panel from "./Panel.vue";

defineProps({ audit: String });
const dialog = ref(null);

defineExpose({ showModal: () => dialog.value.showModal() });
</script>

<style scoped>
dialog {
  border: 0;
  border-radius: 18px;
  width: min(92%, 600px);
  max-height: 85dvh;
  padding: 0;
  text-align: left;
  color: #415878;
  overscroll-behavior: contain;
}

dialog::backdrop {
  background: #0a1e4480;
}

dialog>div {
  padding: clamp(18px, 4vw, 34px);
}

button {
  float: right;
  border: 0;
  cursor: pointer;
  border-radius: 50%;
  font-size: 24px;
  width: 35px;
  height: 35px;
  color: #2452a4;
}

h2 {
  font-size: 21px;
  margin: 0;
  color: #122341;
}

dt {
  font-weight: bold;
  color: #165bd7;
}

dd {
  margin: 0 0 12px;
}

a {
  display: inline-block;
  background: #166aff;
  border-radius: 8px;
  padding: 10px 18px;
  color: white;
}
</style>
