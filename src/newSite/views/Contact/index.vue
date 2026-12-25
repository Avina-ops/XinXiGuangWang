<template>
  <PageBanner id="audit-intro"
    :label="profile ? profile.tag : isTech ? 'TECHNICAL CONSULTATION' : isGeo ? 'REQUEST A GEO AUDIT' : isSolution ? 'INDUSTRY SOLUTIONS' : isQuote ? 'REQUEST A QUOTE' : 'GET IN TOUCH'"
    :title="profile ? profile.title : isTech ? '预约技术交流' : isGeo ? '申请 GEO 诊断' : isSolution ? '咨询行业解决方案' : isQuote ? '咨询方案报价' : '携手同行，探索增长新可能'"
    :intro="profile ? profile.intro : isTech ? '结合企业现有系统、数据管理与部署要求，与技术团队共同梳理接入方式和实施路径。' : isGeo ? '提供品牌信息和客户常问的问题，顾问将与您确认目标市场、评估范围与监测平台。' : isSolution ? '介绍您所在的行业与业务目标，顾问将结合现有流程与系统环境，为您提供实施建议。' : isQuote ? '提交您关注的产品、版本与业务需求，便于顾问准备报价沟通。' : '从业务咨询、产品体验到战略合作，期待与您携手，以专业的技术能力与服务经验，共同开拓更广阔的商业空间。'">
    <template v-if="general" #headline>携手同行<br>探索增长新可能</template>
    <div class="banner-actions">
      <RouterLink class="btn btn-primary btn-lg" :to="bookLink">{{ profile ? profile.action : isTech ? '填写技术需求' : isGeo
        ?
        '填写诊断申请' : isSolution ?
          '填写咨询需求' : isQuote ?
            '填写报价需求' : '预约产品演示' }}
      </RouterLink>
      <RouterLink v-if="general" class="btn btn-outline-light btn-lg" to="/contact.html?topic=partner#book">咨询合作
      </RouterLink>
    </div>
  </PageBanner>

  <section id="book" class="section section-white contact-section audit-book">
    <div class="container contact-grid split-layout">
      <!-- 预约表单 -->
      <form class="contact-card reveal" @submit.prevent="submit">
        <div class="sec-tag">{{ formTag }}</div>
        <h2 class="sec-title">{{ profile ? profile.title : isTech ? "预约技术交流" : isGeo ? "填写诊断申请" : isSolution ?
          "咨询行业解决方案" : isQuote ? "提交报价需求" :
            "预约产品演示" }}</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="contact-lead">{{ profile ? profile.lead : isTech ? "请选择交流方向，并简要说明现有业务系统和希望解决的技术问题。" : isGeo ?
          "请在需求描述中提供品牌名称、目标市场和一个典型问题，便于确认诊断范围。" : "填写以下信息，我们将安排专业顾问与您联系，为您定制专属方案。" }}
        </p>
        <div class="form-grid">
          <label>您的姓名 <em>*</em>
            <input name="name" required maxlength="50" autocomplete="name" placeholder="请输入姓名" />
          </label>
          <label v-if="profile !== career">公司名称 <em>*</em>
            <input name="company" required maxlength="100" autocomplete="organization" placeholder="请输入公司名称" />
          </label>
          <label>联系电话 <em>*</em>
            <input name="phone" type="tel" required pattern="[+]?[0-9]{7,15}" autocomplete="tel"
              placeholder="请输入联系电话" />
          </label>
          <label>电子邮箱
            <input name="email" type="email" maxlength="100" autocomplete="email" placeholder="请输入邮箱" />
          </label>
          <label v-if="profile !== career">所属行业
            <select v-model="industry" name="industry">
              <option value="">请选择行业</option>
              <option v-for="item in industries" :key="item">{{ item }}</option>
            </select>
          </label>
          <label>{{ profile ? profile.direction : isTech ? "技术交流方向" : "关注的产品 / 方案" }}
            <select v-model="interest" name="interest">
              <option value="">请选择</option>
              <option v-for="item in interests" :key="item">{{ item }}</option>
            </select>
          </label>
          <label class="form-full">{{ profile?.message || "需求描述" }}
            <textarea :value="initialMessage" name="message" rows="2" :maxlength="profile ? 300 : 600"
              :placeholder="profile ? profile.placeholder : isTech ? '请简述现有系统、对接需求或部署条件' : isGeo ? '请填写品牌名称、目标市场和客户常问的问题' : '请简要描述您的业务需求或场景'"></textarea>
          </label>
        </div>
        <button class="btn btn-primary contact-submit" :disabled="status === 'sending'">
          {{ status === "sending" ? "正在提交…" : submitLabel }}
        </button>
        <p class="contact-note">提交即表示您同意我们按照隐私政策处理您的信息，我们将仅在业务范围内使用您的联系方式。</p>
        <p v-if="status === 'sent' || status === 'error'" class="contact-status" :class="'is-' + status" role="status">
          {{ status === "sent" ? sentText : "提交失败，请检查信息后重试。" }}
        </p>
      </form>

      <!-- 联系信息 + 预约价值 -->
      <aside class="contact-aside">
        <div class="contact-info reveal">
          <h3>联系信息</h3>
          <div v-for="item in contactInfo" :key="item.label" class="contact-row">
            <span class="contact-ico"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path v-for="d in item.icon" :key="d" :d="d" />
              </svg></span>
            <div>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
        </div>
        <div class="contact-why reveal">
          <h3>{{ profile ? profile.preparation : isTech ? "交流前需要准备什么？" : isGeo ? "诊断前需要准备什么？" : isSolution ?
            "咨询前需要准备什么？" : "演示前需要准备什么？" }}</h3>
          <ol>
            <li v-for="(text, i) in materials" :key="text"><span>0{{ i + 1 }}</span>{{ text }}</li>
          </ol>
          <div class="audit-process">
            <strong>{{ profile ? profile.process : isTech ? '技术交流流程' : isGeo ? '诊断流程' : isSolution ? '咨询流程' : '预约流程'
              }}</strong>
            <ol>
              <li v-for="(step, i) in steps" :key="step"><span>0{{ i + 1
              }}</span>{{ step }}</li>
            </ol>
          </div>
        </div>
      </aside>
    </div>
  </section>
  <section id="audit-contact">
    <div class="audit-help reveal">
      <div class="sec-tag">CONTACT US</div>
      <h2>与顾问沟通</h2>
      <div class="heading-rule" aria-hidden="true"></div>
      <p>提交表单后，顾问将与您联系，确认需求并安排后续服务。</p>
      <p>服务时间 · {{contactInfo.find(item => item.label === '服务时间').value}}</p>
      <RouterLink class="btn btn-primary" :to="bookLink">返回表单 ↑</RouterLink>
    </div>
    <SiteFooter />
  </section>
</template>

<script setup>
import { ref } from "vue";
import { partner, career } from "./contactTopics";
import { useRoute } from "vue-router";
import { catalog, combinations } from "../../data/combinations";
import { plans } from "../../data/plans";
import PageBanner from "../../layout/PageBanner.vue";
import SiteFooter from "../../layout/SiteFooter.vue";

const industries = ["制造业", "消费零售", "医疗健康", "教育培训", "本地生活", "商务服务", "政企 / 央国企", "其他"];
const solutionNames = new Map([
  ["global", "中国制造全球出海"],
  ["operator", "通信运营商 AI 经营"],
  ["public", "政企可信传播"],
]);
const route = useRoute();
// 表单接口前缀由 .env.development / .env.production 的 VITE_API_BASE 提供
const API_BASE = import.meta.env.VITE_API_BASE || "/api";
const profile = [partner, career].find(item => item.topic === route.query.topic);
const isTech = route.query.topic === "technology";
const interests = profile ? profile.options : isTech ? [
  "企业智能体建设", "企业知识库建设", "系统集成与接口对接", "私有化部署", "AI 成本与安全治理",
] : [
  ...plans.map(plan => plan.name),
  "全域获客云",
  ...catalog.map(product => product.name),
  ...combinations.map(combo => combo.title + "组合"),
  "可信内容工场",
  "数智经营云",
  ...solutionNames.values(),
  "其他",
];

const contactInfo = [
  {
    label: "公司地址",
    value: "广东省",
    icon: ["M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  },
  { label: "咨询热线", value: "欢迎通过预约表单联系", icon: ["M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"] },
  { label: "商务邮箱", value: "欢迎通过预约表单联系", icon: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M22 6l-10 7L2 6"] },
  { label: "服务时间", value: "周一至周五 9:00 - 18:00", icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"] },
];


const industry = ref(new Map([
  ["manufacturing", "制造业"], ["retail", "消费零售"], ["healthcare", "医疗健康"],
  ["education", "教育培训"], ["local", "本地生活"], ["business", "商务服务"]
]).get(route.query.sector) ?? "");
const isGeo = route.query.topic === "geo";
const isSolution = route.query.topic === "solutions";
const isQuote = route.query.intent === "quote";
const general = !profile && !isTech && !isGeo && !isSolution && !isQuote;
const submitLabel = (profile?.submit ?? (isGeo ? "提交诊断申请" : isSolution ? "提交咨询" : "提交预约")) + " →";
// 长文案放在脚本里，避免模板行过长被折行截断
const formTag = profile ? profile.tag : isTech ? "TECHNICAL CONSULTATION" : isGeo ? "GEO AUDIT" : isSolution ? "INDUSTRY SOLUTIONS" : "BOOK A DEMO";
const sentText = profile ? profile.sent : isGeo ? "已收到您的诊断申请，我们将与您确认具体需求。" : isSolution ? "已收到您的咨询，顾问将与您联系。" : "已收到您的预约申请，顾问将在 24 小时内与您联系。";
const materials = profile ? profile.materials : isTech ? ["现有业务系统与接入方式", "知识与数据管理要求", "部署环境及预期目标"] : isGeo
  ? ["品牌名称与官网或产品资料", "目标市场和主要服务语言", "客户在选购时常问的问题"]
  : isSolution ? ["行业与主要业务", "当前流程与系统环境", "希望解决的问题与预期目标"]
    : ["公司所属行业和主要业务", "希望了解的产品或方案", "演示中希望解决的具体问题"];
const steps = profile ? profile.steps : isTech ? ["提交技术需求", "确认系统环境", "约定交流时间", "讨论实施路径"] : isGeo
  ? ["提交品牌信息", "分析 AI 搜索表现", "获取诊断报告", "顾问解读"]
  : isSolution ? ["提交行业需求", "梳理业务流程", "沟通实施建议", "确认服务范围"]
    : isQuote ? ["提交业务需求", "确认业务范围", "沟通报价内容", "确定服务方案"]
      : ["提交预约信息", "确认业务需求", "约定演示时间", "产品演示与答疑"];
const bookLink = { path: route.path, query: route.query, hash: "#book" };
const solution = solutionNames.get(route.query.solution);
const requested = interests.includes(route.query.interest) ? route.query.interest : "";
const interest = ref(isGeo ? "全栈 GEO 智擎" : plans.find(plan => plan.id === route.query.plan)?.name ?? solution ?? requested);
const sector = new Map([["b2b", "B2B 企业"], ["export", "出海品牌"], ["local", "本地生活"], ["ecommerce", "跨境电商"], ["professional", "专业服务"], ["enterprise", "大型企业"]]).get(route.query.industry);
const market = new Map([["domestic", "国内市场"], ["global", "海外市场"]]).get(route.query.market);
const project = route.query.project;
const initialMessage = isGeo ? [sector, market].filter(Boolean).join(" / ")
  : typeof project === "string" && project.length <= 60 ? "想咨询与「" + project + "」类似的项目。" : "";
const status = ref("");

async function submit(event) {
  if (status.value === "sending") return;
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const message = [
    profile && data.company && "公司名称：" + data.company,
    profile && data.email && "电子邮箱：" + data.email,
    isTech && "预约技术交流",
    isGeo && "申请 GEO 诊断",
    isSolution && "咨询行业解决方案",
    data.industry && `所属行业：${data.industry}`,
    data.interest && (profile?.direction || "关注产品") + "：" + data.interest,
    data.message && (profile?.message || "需求描述") + "：" + data.message,
  ].filter(Boolean).join("\n");
  status.value = "sending";
  try {
    const response = await fetch(API_BASE + "/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: data.name, phone: data.phone, topic: profile?.topic || "consult", message }),
    });
    if (response.status !== 201) throw new Error();
    form.reset();
    industry.value = "";
    interest.value = "";
    status.value = "sent";
  } catch {
    status.value = "error";
  }
}
</script>

<style scoped>
#audit-intro,
#book.audit-book,
#audit-contact {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-block: calc(var(--header-height) + 2dvh) 2dvh;
}

.audit-help .btn {
  margin-top: 28px
}

#book.audit-book {
  background: #f3f7ff
}

.audit-book .contact-grid {
  align-items: stretch
}

.audit-book .contact-aside {
  grid-template-rows: 1fr auto;
  gap: 16px
}

.audit-book .contact-why {
  grid-row: 1;
  display: grid;
  align-content: center;
  padding: clamp(20px, 3vh, 36px);
  background: linear-gradient(135deg, #0a2049, #174fab);
}

.audit-book .contact-why h3 {
  font-size: clamp(20px, 1.6vw, 26px)
}

.audit-book .contact-why>ol {
  gap: 0
}

.audit-book .contact-why>ol li {
  font-size: 16px;
  color: white;
  padding-block: clamp(7px, 1.2vh, 14px);
  border-top: 1px solid #ffffff30;
}

.audit-book .contact-info {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  padding: clamp(20px, 3vh, 36px);
  background: white;
  color: #142b52;
  box-shadow: 0 12px 36px #15366a0d;
}

.audit-book .contact-info h3 {
  grid-column: 1/-1;
  margin: 0
}

.audit-book .contact-row {
  padding: 0;
  gap: 10px
}

.audit-book .contact-ico {
  background: #eff5ff;
  color: #2563da
}

.audit-book .contact-row small {
  color: #576e90
}

.audit-book .contact-row strong {
  font-size: 13px
}

.audit-book .contact-submit {
  width: fit-content;
  padding: 13px 28px;
  justify-content: center
}

#audit-contact {
  padding: 0;
  background: linear-gradient(155deg, #fff, #d7eaff)
}

.audit-help {
  flex: 1 0 auto;
  text-align: center;
  display: grid;
  place-content: center;
  justify-items: center;
  padding: calc(var(--header-height) + 20px) 5% 22px
}

.audit-help p {
  color: #405577;
  line-height: 1.8
}

#audit-contact :deep(.footer) {
  padding-block: 3dvh
}

#audit-contact :deep(.footer-bottom) {
  margin-top: 16px;
  padding-top: 12px
}

@media (min-width: 1001px) {
  .audit-book .contact-card {
    padding: clamp(18px, 2.4vh, 32px) 30px
  }

  .audit-book .form-grid {
    gap: clamp(8px, 1.3vh, 16px) 18px
  }

  .audit-book .form-grid :is(input, select, textarea) {
    margin-top: 4px;
    padding: 8px 12px;
    line-height: 1.4
  }

  .audit-book .contact-lead {
    margin-bottom: 12px
  }

  .audit-book .contact-submit {
    margin-top: 16px;
    padding: 12px 28px
  }

  .audit-book .contact-note {
    margin-top: 8px
  }
}

@media (min-width: 1001px) and (max-height: 760px) {
  #book.audit-book {
    padding-block: calc(var(--header-height) + 8px) 8px
  }

  #site-content #book.audit-book h2 {
    font-size: 34px;
    margin-block: 4px
  }

  .audit-book .form-grid {
    row-gap: 6px
  }

  .audit-book .contact-card {
    padding-block: 14px
  }
}

.audit-process {
  margin-top: 14px;
  padding-top: 18px;
  border-top: 1px solid #ffffff30
}

.audit-process strong {
  font-size: 18px
}

.audit-book .audit-process ol {
  margin-top: 12px;
  grid-template-columns: 1fr 1fr;
  gap: 10px
}

.audit-book .audit-process li {
  gap: 6px;
  color: #e2edff;
  font-size: 14px
}

@media (max-width: 560px) {

  .audit-book .contact-info,
  .audit-book .audit-process ol {
    grid-template-columns: 1fr
  }
}

.contact-section {
  background: #fff;
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 26px;
  align-items: start;
}

.contact-card {
  padding: clamp(22px, 3vw, 38px);
  border: 1px solid #e1e9f6;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 18px 48px -24px #14306b3d;
}

.contact-card .sec-title {
  margin: 8px 0 8px;
}

.contact-lead {
  margin: 0 0 22px;
  color: #5d6f8b;
  font-size: 14px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.form-grid label {
  display: block;
  color: #10244a;
  font-size: 13px;
  font-weight: 600;
}

.form-grid em {
  color: #e0454a;
  font-style: normal;
}

.form-grid input,
.form-grid select,
.form-grid textarea {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 12px 14px;
  border: 1px solid #e3e9f3;
  border-radius: 8px;
  background: #f6f8fc;
  color: #142545;
  font: inherit;
  font-weight: 400;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-grid textarea {
  resize: vertical;
}

.form-grid :is(input, select, textarea):focus {
  outline: none;
  border-color: #2f7bf6;
  background: #fff;
  box-shadow: 0 0 0 3px #2f7bf61f;
}

.form-full {
  grid-column: 1 / -1;
}

.contact-submit {
  width: 100%;
  margin-top: 22px;
  padding: 15px 20px;
  border: 0;
  background: linear-gradient(96deg, #2263ee, #1fb4e0);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}

.contact-submit:disabled {
  opacity: 0.65;
  cursor: default;
}

.contact-note {
  margin: 14px 0 0;
  color: #8b9bb2;
  font-size: 12px;
  line-height: 1.7;
}

.contact-status {
  margin: 12px 0 0;
  font-size: 13px;
  font-weight: 600;
}

.contact-status.is-sent {
  color: #167a4a;
}

.contact-status.is-error {
  color: #c22a3a;
}

.contact-aside {
  display: grid;
  gap: 18px;
}

.contact-info {
  padding: 28px;
  border-radius: 18px;
  background: linear-gradient(150deg, #1b3fb8, #2563eb 55%, #2a7bf2);
  color: #fff;
  box-shadow: 0 18px 42px -22px #1b3fb880;
}

.contact-aside h3 {
  margin: 0 0 22px;
  font-size: 20px;
}

.contact-row {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 10px 0;
}

.contact-ico {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid #ffffff42;
  border-radius: 9px;
  background: #ffffff14;
  color: #fff;
}

.contact-ico svg {
  width: 17px;
  height: 17px;
}

.contact-row small {
  display: block;
  color: #cfe0ff;
  font-size: 12px;
}

.contact-row strong {
  display: block;
  margin-top: 3px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}

.contact-why {
  padding: 26px 28px;
  border-radius: 18px;
  background: #0b1a3c;
  color: #fff;
}

.contact-why h3 {
  margin-bottom: 16px;
  font-size: 18px;
}

.contact-why ol {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.contact-why li {
  display: flex;
  gap: 12px;
  align-items: baseline;
  color: #c7d6ee;
  font-size: 13.5px;
  line-height: 1.6;
}

.contact-why li span {
  color: #2fe0f2;
  font: 700 12px/1.6 var(--font-en);
  letter-spacing: 0.06em;
}

@media (max-width: 1000px) {

  #audit-intro,
  #book.audit-book,
  #audit-contact {
    min-height: auto;
    padding-block: 36px;
  }

  #audit-intro {
    padding-top: calc(var(--header-height) + 36px);
  }

  .contact-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 560px) {
  .form-grid :is(input, select, textarea) {
    font-size: 16px;
  }

  .form-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
