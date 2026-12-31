<template>
  <div class="library">
    <div class="files">
      <h4>企业品牌知识库</h4>
      <div v-for="[name, status, color] in sources" :key="name" class="row">
        <FolderOpened aria-hidden="true" :style="{ color }" />
        {{ name }}<span :class="{ pending: status === '解析中' }">{{ status }}</span>
      </div>
    </div>
    <div class="verification">
      <h4>
        <CircleCheckFilled aria-hidden="true" />品牌事实核验
      </h4>
      <div>企业 CRM · 私有化部署</div>
      <p>AI 回答 <s>全版本支持</s></p>
      <p>官方资料 <b>仅企业版支持</b></p>
      <small>已核验 · 产品部署说明</small>
    </div>
  </div>
</template>

<script setup>
import { FolderOpened, CircleCheckFilled } from "@element-plus/icons-vue";

const sources = [
  ["产品资料", "已入库", "#347aff"],
  ["企业资质", "已入库", "#9062ed"],
  ["客户案例", "已入库", "#ec9828"],
  ["技术文档", "解析中", "#15acaa"]
];
</script>

<style scoped>
.library {
  container-type: inline-size;
  min-width: 0;
  background: linear-gradient(125deg, #eaf4ff, #f4f1ff);
  border-radius: 18px;
  padding: clamp(12px, 2vw, 28px);
  font-size: 14px;
}

.files,
.verification {
  background: white;
  border: 1px solid #dfebff;
  box-shadow: 0 12px 32px #264b9d16;
  border-radius: 14px;
  padding: 18px;
}

.files {
  width: 76%;
}

h4,
.row {
  display: flex;
  align-items: center;
  gap: 8px;
}

h4 {
  font-size: 16px;
  margin: 0 0 14px;
  color: #153465;
}

svg {
  width: 20px;
  height: 20px;
  color: #09aa8b;
}

.row {
  padding: 10px 0;
  border-top: 1px solid #eff3fa;
}

span,
small {
  color: #087c69;
  font-size: 12px;
}

span {
  margin-left: auto;
}

.pending,
b {
  color: #1966ea;
}

.verification {
  width: fit-content;
  margin: -54px 0 0 auto;
  position: relative;
  font-size: 13px;
}

p {
  margin: 8px 0;
  color: #586e89;
}

s,
b {
  margin-left: 8px;
}

s {
  color: #ce6242;
}

@container (min-width: 390px) {
  .row {
    padding-right: 30%;
  }

  .verification {
    margin-top: -114px;
  }
}

@container (max-width: 389px) {
  .files {
    width: auto;
  }

  .verification {
    margin-top: 10px;
    width: auto;
  }
}
</style>
