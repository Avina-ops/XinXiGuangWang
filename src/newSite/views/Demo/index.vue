<script setup>
import { ref } from "vue";
import PageBanner from "../../layout/PageBanner.vue";
import { demos, beijingDate } from "../../demoOptions";
import "./demo.css";

const selected = ref(demos[0]);
const date = ref("");
const period = ref("上午");
const status = ref("");
const firstDay = beijingDate(1);

async function book(event) {
  if (status.value === "pending") return;
  const data = Object.fromEntries(new FormData(event.currentTarget));
  status.value = "pending";
  try {
    const response = await fetch("/home/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, topic: "demo", product: selected.value.id }),
    });
    status.value = response.status === 201 ? "received" : response.status === 422 ? "invalid" : "failed";
  } catch { status.value = "failed"; }
}
</script>

<template>
  <PageBanner label="BOOK A DEMO" title="预约演示" intro="选择想了解的产品和方便的时间，提交后由顾问与您确认演示安排。" />
  <section class="section-light">
    <div class="container booking">
      <div>
        <div class="sec-tag">PRODUCT DEMO</div>
        <h2 class="sec-title">选择<span class="hl">演示内容</span></h2>
        <div class="demo-options">
          <button v-for="item in demos" :key="item.id" :aria-pressed="selected.id === item.id"
            :disabled="['pending', 'received'].includes(status)" @click="selected = item">
            <strong>{{ item.title }}</strong><span>{{ item.detail }}</span>
          </button>
        </div>
        <RouterLink class="link-arrow" to="/contact.html">商务合作与其他咨询 →</RouterLink>
      </div>
      <div v-if="status === 'received'" class="inquiry" role="status">
        <div class="sec-tag">REQUEST RECEIVED</div>
        <h2>已收到您的预约申请</h2>
        <p>{{ selected.title }} · {{ date }} {{ period }}（北京时间）</p>
        <p>具体演示时间待顾问与您确认。</p>
        <RouterLink class="link-arrow" to="/products.html">浏览产品中心 →</RouterLink>
      </div>
      <form v-else class="inquiry" @submit.prevent="book">
        <h2>预约{{ selected.title }}演示</h2>
        <label>姓名<input required name="name" autocomplete="name" maxlength="50" placeholder="您的称呼" /></label>
        <label>联系电话<input required name="phone" type="tel" autocomplete="tel" pattern="[+]?[0-9]{7,15}"
            placeholder="请输入联系电话" /></label>
        <label>公司名称（选填）<input name="company" autocomplete="organization" maxlength="100" /></label>
        <div class="booking-time">
          <label>意向日期<input required name="date" type="date" :min="firstDay" v-model="date" /></label>
          <label>时段（北京时间）<select v-model="period" name="period">
              <option>上午</option>
              <option>下午</option>
            </select></label>
        </div>
        <label>重点想了解的问题（选填）<textarea name="message" maxlength="600" rows="3"></textarea></label>
        <p>以上信息将用于联系您并确认演示安排。</p>
        <button class="btn btn-primary" :disabled="status === 'pending'">{{ status === 'pending' ? '正在提交…' : '提交预约申请 →'
          }}</button>
        <span v-if="status === 'invalid'" role="alert">请检查姓名、电话，并选择今天之后的日期。</span>
        <span v-if="status === 'failed'" role="alert">暂时无法提交，信息已保留，请稍后重试。</span>
      </form>
    </div>
  </section>
</template>
