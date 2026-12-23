<template>
  <section id="governance" class="section section-dark grid-bg-dark">
    <div class="container">
      <div class="sec-head center reveal">
        <div class="sec-tag cyan">CROSS-LAYER GOVERNANCE</div>
        <h2 class="sec-title">贯穿六层架构的<span class="hl">治理体系</span></h2>
        <p class="sec-desc">同一项智能体任务，从访问企业资料到生成结果，都涉及权限、质量、成本与运行管理。选择治理维度，查看需要记录和复核的内容。</p>
      </div>
      <div class="timeline reveal" role="group" aria-label="选择治理维度">
        <button v-for="item in dimensions" :key="item.key" type="button" :aria-pressed="current === item"
          aria-controls="governance-record" @click="current = item">
          {{ item.title }}<small lang="en">{{ item.en }}</small>
        </button>
      </div>
      <article id="governance-record" class="reveal">
        <div aria-live="polite">
          <small>任务示例 · EN-042　核对英文产品页中的材质描述</small>
          <h3>{{ current.question }}</h3>
          <p>{{ current.summary }}</p>
          <dl v-show="open" id="record-fields">
            <div v-for="(value, label) in current.fields" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-outline-light" :aria-expanded="open" aria-controls="record-fields"
            @click="open = !open">{{ open ? '收起记录示例' : '查看记录示例' }}</button>
          <RouterLink class="btn btn-primary" to="/technology.html#engineering">了解工程实现</RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { shallowRef, ref, watch } from "vue";
import { useRoute } from "vue-router";

const dimensions = [
  {
    key: "security", title: "安全合规", en: "SECURITY",
    question: "谁可以查阅或修改资料？",
    summary: "海外编辑可以查阅已发布的规格书，修改材质参数需由产品负责人审核。",
    fields: { 角色: "海外编辑", 数据范围: "已发布的产品规格书", 授权结果: "允许读取，禁止改写原件", 审核记录: "产品负责人已确认查阅范围" },
  },
  {
    key: "observability", title: "可观测性", en: "OBSERVABILITY",
    question: "哪一步出现异常？",
    summary: "检索规格书时首次请求超时，重试成功后继续比对材质。",
    fields: { 调用链: "权限校验 → 资料检索 → 参数比对", 耗时: "共 3.2 秒，含一次重试", 错误节点: "资料检索超时", 关联任务编号: "EN-042" },
  },
  {
    key: "quality", title: "质量管理", en: "QUALITY",
    question: "译文是否保留原始技术参数？",
    summary: "英文页遗漏了不锈钢牌号，复核人员要求补回 304。",
    fields: { 原句: "外壳材质为 304 不锈钢。", 译文: "The housing is made of stainless steel.", 差异项: "缺少牌号 304", 人工复核结论: "改为 304 stainless steel 后再发布" },
  },
  {
    key: "cost", title: "成本控制", en: "FINOPS",
    question: "哪些模型调用产生了费用？",
    summary: "本次任务按模型的输入和输出用量计费，费用归入海外内容项目。",
    fields: { 模型: "多语种比对模型 A", 输入输出用量: "输入 1,200 tokens，输出 180 tokens", 策略: "仅比对发生变更的段落", 成本归属: "海外内容项目 · 产品页核验" },
  },
  {
    key: "devops", title: "持续交付", en: "DEVOPS",
    question: "规则更新后如何验证？",
    summary: "新增材质牌号检查规则后，使用这份英文产品页进行回归测试。",
    fields: { 发布版本: "核验规则 v1.3", 验证结果: "已识别缺失的 304 牌号", 变更记录: "新增中英文材质牌号一致性检查" },
  },
  {
    key: "data", title: "数据治理", en: "DATA GOVERNANCE",
    question: "本次回答使用了哪一版资料？",
    summary: "核验依据为已获授权的产品规格书，复核时可以追溯到具体版本和原句。",
    fields: { 来源文件: "产品规格书.pdf", 版本: "v2.1", 更新时间: "2026-03-12 10:00", 引用片段: "外壳材质为 304 不锈钢。" },
  },
];

const route = useRoute();
const current = shallowRef(dimensions[0]);
const open = ref(false);
watch(() => route.query.governance, key => {
  current.value = dimensions.find(item => item.key === key) ?? dimensions[0];
}, { immediate: true });
</script>

<style scoped>
.timeline {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  margin-block: clamp(24px, 5dvh, 56px) 28px;
}

.timeline button {
  position: relative;
  background: none;
  border: 0;
  padding: 0 4px 28px;
  font: 600 clamp(16px, 1.4vw, 21px)/1.5 var(--font-en);
  color: #c5d7f2;
  cursor: pointer;
}

.timeline small {
  display: block;
  font-size: 11px;
  letter-spacing: .05em;
  margin-top: 4px
}

.timeline button::before,
.timeline button::after {
  content: "";
  position: absolute;
  bottom: 7px;
  left: 0;
  width: 100%;
  height: 1px;
  background: #416694;
}

.timeline button::after {
  width: 10px;
  height: 10px;
  bottom: 3px;
  left: calc(50% - 5px);
  border-radius: 50%;
  background: #729ad2;
}

.timeline button:hover,
.timeline [aria-pressed="true"] {
  color: #68e8ff
}

.timeline [aria-pressed="true"]::after {
  background: currentColor;
  box-shadow: 0 0 0 5px #43dfff24, 0 0 20px currentColor
}

article {
  padding: clamp(20px, 3vw, 42px);
  background: linear-gradient(120deg, #153564db, #0a1935e6);
  border: 1px solid #87bcff47;
  border-radius: 16px;
}

article small {
  color: #86dfff;
  font-size: 14px
}

h3 {
  margin: 12px 0;
  font-size: clamp(21px, 2vw, 30px)
}

p,
dd {
  margin: 0;
  color: #c5d7f2;
  line-height: 1.65
}

dl {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
  gap: 16px;
  margin: 20px 0 0;
  border-top: 1px solid #ffffff29;
  padding-top: 16px;
}

dt {
  color: #82dfff;
  margin-bottom: 6px;
  font-size: 14px
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px
}

@media (max-width: 820px) {
  .timeline {
    grid-template-columns: repeat(3, 1fr);
    row-gap: 18px
  }

  .timeline small {
    font-size: 9px;
    letter-spacing: 0
  }
}

@media (max-width: 520px) {
  .timeline {
    grid-template-columns: repeat(2, 1fr)
  }

  .actions .btn {
    flex: 1;
    padding-inline: 10px;
    white-space: nowrap
  }
}
</style>
