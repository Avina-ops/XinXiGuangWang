<template>
  <PageBanner
    id="audit-intro"
    :label="content.label"
    :title="content.title"
    :intro="content.intro"
  >
    <template v-if="content.showGeneralBanner" #headline
      >携手同行<br />探索增长新可能</template
    >
    <div class="banner-actions">
      <RouterLink class="btn btn-primary btn-lg" :to="bookLink"
        >{{ content.action }}
      </RouterLink>
      <RouterLink
        v-if="content.showGeneralBanner"
        class="btn btn-outline-light btn-lg"
        to="/contact.html?topic=partner#book"
        >咨询合作
      </RouterLink>
    </div>
  </PageBanner>

  <section id="book" class="section section-white contact-section audit-book">
    <div class="container contact-grid split-layout">
      <!-- 预约表单 -->
      <form class="contact-card reveal" @submit.prevent="submit">
        <div class="sec-tag">{{ formTag }}</div>
        <h2 class="sec-title">{{ content.formTitle }}</h2>
        <div class="heading-rule" aria-hidden="true"></div>
        <p class="contact-lead">{{ content.lead }}</p>
        <div class="form-grid">
          <label
            >您的姓名 <em>*</em>
            <input
              name="name"
              required
              maxlength="50"
              autocomplete="name"
              placeholder="请输入姓名"
            />
          </label>
          <label v-if="!isCareer"
            >公司名称 <em>*</em>
            <input
              name="company"
              required
              maxlength="100"
              autocomplete="organization"
              placeholder="请输入公司名称"
            />
          </label>
          <label
            >联系电话 <em>*</em>
            <input
              name="phone"
              type="tel"
              required
              pattern="[+]?[0-9]{7,15}"
              autocomplete="tel"
              placeholder="请输入联系电话"
            />
          </label>
          <label
            >电子邮箱
            <input
              name="email"
              type="email"
              maxlength="100"
              autocomplete="email"
              placeholder="请输入邮箱"
            />
          </label>
          <label v-if="!isCareer"
            >所属行业
            <select v-model="industry" name="industry">
              <option value="">请选择行业</option>
              <option v-for="item in industries" :key="item" :value="item">
                {{ item }}
              </option>
            </select>
          </label>
          <template v-if="isGeo">
            <label
              >品牌名称<input
                name="brand"
                maxlength="60"
                placeholder="请输入品牌名称"
            /></label>
            <label
              >企业官网<input
                name="website"
                maxlength="120"
                placeholder="请输入官网地址"
            /></label>
            <label
              >目标市场<input
                name="targetMarket"
                :value="market"
                maxlength="50"
                placeholder="国家或地区"
            /></label>
            <label class="form-full"
              >核心产品或服务<input
                name="offering"
                maxlength="80"
                placeholder="希望了解哪款产品或服务的表现"
            /></label>
          </template>
          <label v-else
            >{{ content.direction }}
            <select v-model="interest" name="interest">
              <option value="">请选择</option>
              <option v-for="item in interests" :key="item" :value="item">
                {{ item }}
              </option>
            </select>
          </label>
          <label class="form-full"
            >{{ content.message || "需求描述" }}
            <textarea
              :value="initialMessage"
              name="message"
              rows="2"
              :maxlength="inquiryTopic ? 300 : 600"
              :placeholder="content.placeholder"
            ></textarea>
          </label>
        </div>
        <button
          class="btn btn-primary contact-submit"
          :disabled="status === 'sending'"
        >
          {{ status === "sending" ? "正在提交…" : submitLabel }}
        </button>
        <p class="contact-note">
          提交即表示您同意我们按照隐私政策处理您的信息，我们将仅在业务范围内使用您的联系方式。
        </p>
        <p v-if="excess > 0" class="contact-status is-error" role="alert">
          填写内容超出提交上限，请精简 {{ excess }} 个字符后重试。
        </p>
        <p
          v-if="status === 'sent' || status === 'error'"
          class="contact-status"
          :class="'is-' + status"
          role="status"
        >
          {{ status === "sent" ? sentText : "提交失败，请检查信息后重试。" }}
        </p>
      </form>

      <!-- 联系信息 + 预约价值 -->
      <aside class="contact-aside">
        <div class="contact-info reveal">
          <h3>联系信息</h3>
          <div
            v-for="item in contactInfo"
            :key="item.label"
            class="contact-row"
          >
            <span class="contact-ico"
              ><svg
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                viewBox="0 0 24 24"
              >
                <path v-for="d in item.icon" :key="d" :d="d" /></svg
            ></span>
            <div>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
        </div>
        <div class="contact-why reveal">
          <h3>{{ content.preparation }}</h3>
          <ol>
            <li v-for="(text, i) in materials" :key="text">
              <span>0{{ i + 1 }}</span
              >{{ text }}
            </li>
          </ol>
          <div class="audit-process">
            <strong>{{ content.process }}</strong>
            <ol>
              <li v-for="(step, i) in steps" :key="step">
                <span>0{{ i + 1 }}</span
                >{{ step }}
              </li>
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
      <p>
        服务时间 ·
        {{ contactInfo.find((item) => item.label === "服务时间").value }}
      </p>
      <RouterLink class="btn btn-primary" :to="bookLink">返回表单 ↑</RouterLink>
    </div>
    <SiteFooter />
  </section>
</template>

<script setup>
import { ref } from "vue";
import { getContactContent } from "./contactTopics";
import { useRoute } from "vue-router";
import { catalog } from "../../data/products";
import { combinations } from "../../data/combinations";
import { plans } from "../../data/plans";
import PageBanner from "../../layout/PageBanner.vue";
import SiteFooter from "../../layout/SiteFooter.vue";

const industries = [
  "制造业",
  "工业制造",
  "消费零售",
  "医疗健康",
  "教育培训",
  "本地生活",
  "商务服务",
  "政企 / 央国企",
  "其他",
];
const solutionNames = new Map([
  ["global", "中国制造全球出海"],
  ["operator", "通信运营商 AI 经营"],
  ["public", "政企可信传播"],
]);
const route = useRoute();
// 表单接口前缀由 .env.development / .env.production 的 VITE_API_BASE 提供
const API_BASE = import.meta.env.VITE_API_BASE || "/api";
const content = getContactContent(route.query);
const { inquiryTopic, formTag, sentText, materials, steps } = content;
const isCareer = inquiryTopic === "career";
const isTech = route.query.topic === "technology";
const interests = content.options ?? [
  ...plans.map((plan) => plan.name),
  "全域获客云",
  ...catalog.map((product) => product.name),
  ...combinations.map((combo) => combo.title + "组合"),
  "可信内容工场",
  "数智经营云",
  ...solutionNames.values(),
  "其他",
];

const contactInfo = [
  {
    label: "公司地址",
    value: "广东省",
    icon: [
      "M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z",
      "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    ],
  },
  {
    label: "咨询热线",
    value: "欢迎通过预约表单联系",
    icon: [
      "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
    ],
  },
  {
    label: "商务邮箱",
    value: "欢迎通过预约表单联系",
    icon: [
      "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
      "M22 6l-10 7L2 6",
    ],
  },
  {
    label: "服务时间",
    value: "周一至周五 9:00 - 18:00",
    icon: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M12 6v6l4 2"],
  },
];

const industry = ref(
  new Map([
    ["manufacturing", "工业制造"],
    ["retail", "消费零售"],
    ["healthcare", "医疗健康"],
    ["education", "教育培训"],
    ["local", "本地生活"],
    ["business", "商务服务"],
    ["other", "其他"],
  ]).get(route.query.sector) ?? "",
);
const isGeo = route.query.topic === "geo";
const isGeoPlan = route.query.topic === "geo-plan";
const isSolution = route.query.topic === "solutions";
const submitLabel = content.submit + " →";
const bookLink = { path: route.path, query: route.query, hash: "#book" };
const solution = solutionNames.get(route.query.solution);
const requested = interests.includes(route.query.interest)
  ? route.query.interest
  : "";
const interest = ref(
  isGeo || isGeoPlan
    ? "全栈 GEO 智擎"
    : (plans.find((plan) => plan.id === route.query.plan)?.name ??
        (isTech ? requested : (solution ?? requested))),
);
const sector = new Map([
  ["b2b", "B2B 企业"],
  ["export", "出海品牌"],
  ["local", "本地生活"],
  ["ecommerce", "跨境电商"],
  ["professional", "专业服务"],
  ["enterprise", "大型企业"],
]).get(route.query.industry);
const market = new Map([
  ["domestic", "国内市场"],
  ["global", "海外市场"],
]).get(route.query.market);
const project = route.query.project;
const initialMessage = isGeo
  ? ""
  : [
      isTech && solution && "希望交流的方案：" + solution,
      typeof project === "string" &&
        project.length <= 60 &&
        "想咨询与「" + project + "」类似的项目。",
    ]
      .filter(Boolean)
      .join("\n");
const status = ref("");
const excess = ref(0);
const geoDemo = requested === "全栈 GEO 智擎" && route.query.intent === "demo";
const includeContact =
  inquiryTopic ||
  isGeo ||
  isGeoPlan ||
  geoDemo ||
  isSolution ||
  isTech ||
  route.query.intent === "demo";

async function submit(event) {
  if (status.value === "sending") return;
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const message = [
    includeContact && data.company && "公司名称：" + data.company,
    includeContact && data.email && "电子邮箱：" + data.email,
    isTech && "预约技术交流",
    !geoDemo && route.query.intent === "demo" && "预约产品演示",
    isGeo && "申请 GEO 诊断",
    isGeoPlan && "咨询 GEO 营销方案",
    geoDemo && "预约 GEO 平台演示",
    isGeo && sector && "业务场景：" + sector,
    data.brand && "品牌名称：" + data.brand,
    data.website && "企业官网：" + data.website,
    data.targetMarket && "目标市场：" + data.targetMarket,
    data.offering && "核心产品或服务：" + data.offering,
    isSolution && "咨询行业解决方案",
    data.industry && `所属行业：${data.industry}`,
    data.interest &&
      (inquiryTopic ? content.direction : "关注产品") + "：" + data.interest,
    data.message && (content.message || "需求描述") + "：" + data.message,
  ]
    .filter(Boolean)
    .join("\n");
  excess.value = message.length - 600;
  if (excess.value > 0) {
    status.value = "";
    return;
  }
  status.value = "sending";
  try {
    const response = await fetch(API_BASE + "/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        phone: data.phone,
        topic: isGeo ? "geo" : inquiryTopic || "consult",
        message,
      }),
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
  margin-top: 28px;
}

#book.audit-book {
  background: #f3f7ff;
}

.audit-book .contact-grid {
  align-items: stretch;
}

.audit-book .contact-aside {
  grid-template-rows: 1fr auto;
  gap: 16px;
}

.audit-book .contact-why {
  grid-row: 1;
  display: grid;
  align-content: center;
  padding: clamp(20px, 3vh, 36px);
  background: linear-gradient(135deg, #0a2049, #174fab);
}

.audit-book .contact-why h3 {
  font-size: clamp(20px, 1.6vw, 26px);
}

.audit-book .contact-why > ol {
  gap: 0;
}

.audit-book .contact-why > ol li {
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
  margin: 0;
}

.audit-book .contact-row {
  padding: 0;
  gap: 10px;
}

.audit-book .contact-ico {
  background: #eff5ff;
  color: #2563da;
}

.audit-book .contact-row small {
  color: #576e90;
}

.audit-book .contact-row strong {
  font-size: 13px;
}

.audit-book .contact-submit {
  width: fit-content;
  padding: 13px 28px;
  justify-content: center;
}

#audit-contact {
  padding: 0;
  background: linear-gradient(155deg, #fff, #d7eaff);
}

.audit-help {
  flex: 1 0 auto;
  text-align: center;
  display: grid;
  place-content: center;
  justify-items: center;
  padding: calc(var(--header-height) + 20px) 5% 22px;
}

.audit-help p {
  color: #405577;
  line-height: 1.8;
}

#audit-contact :deep(.footer) {
  padding-block: 3dvh;
}

#audit-contact :deep(.footer-bottom) {
  margin-top: 16px;
  padding-top: 12px;
}

@media (min-width: 1001px) {
  .audit-book .contact-card {
    padding: clamp(18px, 2.4vh, 32px) 30px;
  }

  .audit-book .form-grid {
    gap: clamp(8px, 1.3vh, 16px) 18px;
  }

  .audit-book .form-grid :is(input, select, textarea) {
    margin-top: 4px;
    padding: 8px 12px;
    line-height: 1.4;
  }

  .audit-book .contact-lead {
    margin-bottom: 12px;
  }

  .audit-book .contact-submit {
    margin-top: 16px;
    padding: 12px 28px;
  }

  .audit-book .contact-note {
    margin-top: 8px;
  }
}

@media (min-width: 1001px) and (max-height: 760px) {
  #book.audit-book {
    padding-block: calc(var(--header-height) + 8px) 8px;
  }

  #site-content #book.audit-book h2 {
    margin-block: 4px;
  }

  .audit-book .form-grid {
    row-gap: 6px;
  }

  .audit-book .contact-card {
    padding-block: 14px;
  }
}

.audit-process {
  margin-top: 14px;
  padding-top: 18px;
  border-top: 1px solid #ffffff30;
}

.audit-process strong {
  font-size: 18px;
}

.audit-book .audit-process ol {
  margin-top: 12px;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.audit-book .audit-process li {
  gap: 6px;
  color: #e2edff;
  font-size: 14px;
}

@media (max-width: 560px) {
  .audit-book .contact-info,
  .audit-book .audit-process ol {
    grid-template-columns: 1fr;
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
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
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
