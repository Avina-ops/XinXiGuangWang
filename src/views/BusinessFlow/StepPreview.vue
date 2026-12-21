<template>
  <div class="screen">
    <div class="window">
      <div class="bar">{{ step.screen }}</div>
      <div class="scene" :hidden="current !== 0">
        <div>海外采购商通过 AI 搜索低温工业水泵。</div>
        <div class="query">⌕　低温环境下，哪种工业水泵适合连续运行？</div>
        <div class="paper">
          <b>工业水泵 · 低温系列</b>
          <br />
          先核对最低工作温度，再确认流量和安装条件。
        </div>
        <div class="tag">来源 01　企业英文独立站 ↗</div>
      </div>
      <div class="scene" :hidden="current !== 1">
        <b>工业水泵　LP-50</b>
        <div class="row">
          <span>标准工作温度</span>
          <strong>−20°C 至 60°C</strong>
        </div>
        <div class="row">
          <span>产品资料</span>
          <strong>规格书 · PDF</strong>
        </div>
        <div class="query">↓　查看规格书　　　　联系销售 →</div>
      </div>
      <div class="scene" :hidden="current !== 2">
        <b>请求报价 · LP-50</b>
        <div class="paper">
          计划采购 50 台，设备需要在零下 25°C
          运行。能否满足要求？请提供报价和交期。
        </div>
        <div class="row">
          <span>关联资料</span>
          <strong>LP-50 产品规格书</strong>
        </div>
        <div class="tag">已收到采购商的联系邮箱</div>
      </div>
      <div class="scene" :hidden="current !== 3">
        <b>工作温度相差 5°C</b>
        <div class="row">
          <span>标准下限</span>
          <strong>−20°C</strong>
        </div>
        <div class="row">
          <span>客户要求</span>
          <strong>−25°C</strong>
        </div>
        <div class="meter"></div>
        <div class="warn">超出标准范围 · 需要工程师确认</div>
      </div>
      <div class="scene" :hidden="current !== 4">
        <b>回复采购商</b>
        <div class="paper">
          标准型号最低支持 −20°C。针对您提出的 −25°C
          工况，我们将核实低温配置后再确认报价与交期。
        </div>
        <div class="row">
          <span>引用依据</span>
          <strong>产品手册 § 3 · 工作温度</strong>
        </div>
      </div>
      <div class="scene" :hidden="current !== 5">
        <b>50 台低温定制水泵</b>
        <div class="row">
          <span>低温配置</span>
          <strong>✓ 工程师已核实</strong>
        </div>
        <div class="row">
          <span>报价与交期</span>
          <strong>✓ 销售已确认</strong>
        </div>
        <div class="tag">✓　已向采购商发送方案</div>
      </div>
      <div class="scene" :hidden="current !== 6">
        <b>海外设备厂 · 低温泵采购</b>
        <div class="row">
          <span>需求数量</span>
          <strong>50 台</strong>
        </div>
        <div class="row">
          <span>商机来源</span>
          <strong>AI 搜索 → 英文站</strong>
        </div>
        <div class="row">
          <span>当前阶段</span>
          <strong>报价跟进</strong>
        </div>
        <div class="tag">下一步　跟进采购商反馈</div>
      </div>
      <div class="scene" :hidden="current !== 7">
        <b>+1 条有效商机</b>
        <div class="row">
          <span>获客渠道</span>
          <strong>AI 搜索</strong>
        </div>
        <div class="row">
          <span>独立站访问 → 下载 → 询盘</span>
          <strong>1 → 1 → 1</strong>
        </div>
        <div class="row">
          <span>商机状态</span>
          <strong>报价跟进 · 尚未成交</strong>
        </div>
        <div class="tag">✓　已关联原始询盘和销售记录</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  current: Number,
  step: Object,
});
</script>
