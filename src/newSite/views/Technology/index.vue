<script setup>
import { ref } from "vue";
import { useRoute } from "vue-router";
import { Connection, Files, Cpu, SetUp, Coin, Grid, Lock, Monitor, DocumentChecked,
  Wallet, Refresh, FolderOpened, Cloudy, OfficeBuilding, ScaleToOriginal, Service,
  CircleCheckFilled, Link, ChatDotRound, User, Finished } from "@element-plus/icons-vue";
import { layers } from "../../data/architecture";
import SiteFooter from "../../layout/SiteFooter.vue";
import PlatformArt from "./PlatformArt.vue";

const route = useRoute();
const consultation = "/contact.html?topic=technology#book";
const layer = ref(0);
const layerIcons = [Grid, SetUp, Cpu, Coin, Connection, Monitor];
const tab = ref(0);
const capabilities = [
  ["上下文工程", "减少反复沟通，让 AI 理解业务需求", "结合历史对话、客户资料与当前任务，保留关键背景和业务要求，减少重复输入与信息遗漏。", ChatDotRound, ["历史沟通", "客户资料", "业务规则"], "已关联"],
  ["知识增强", "让每一次回答都有据可查", "通过检索增强生成技术（RAG），从授权知识库中查找相关资料，在回答中标注出处，方便员工核对原文。", Files, ["规格书", "产品手册", "技术说明"], "引用来源 3"],
  ["技能复用", "一次配置，多个业务场景灵活复用", "把资料核验、数据分析等常用操作封装成标准技能，供不同团队按需调用，减少重复开发和维护工作。", Grid, ["市场策划", "内容审核", "客户服务"], "技能已调用"],
  ["智能体协同", "复杂任务，多位 AI 助手分工完成", "根据业务目标拆解任务，安排不同智能体的执行顺序，共享必要信息并汇总结果，减少跨环节的人工交接。", Connection, ["调研", "分析", "撰写", "复核"], "4/4 已完成"],
  ["系统互联", "连接现有业务系统，减少重复录入", "通过标准 API 接口与开放协议，在授权范围内连接企业系统，支持跨系统查询、数据同步和业务操作。", Link, ["CRM", "ERP", "OA"], "同步完成"],
  ["人机协同", "常规任务自动执行，关键决策由人把关", "在内容发布和重要业务操作前设置人工确认节点，审核人员可修改内容或退回任务，降低误操作风险。", User, ["待审核", "修改", "确认执行"], "审核通过"]
];
const governance = [
  ["security", Lock, "精细管理数据访问权限", "按部门、岗位与业务角色设置访问范围，保护企业资料和客户信息。", "管理员", "仅查看", "#2476ec"],
  ["observability", Monitor, "快速定位任务异常", "追踪模型调用和任务执行过程，定位出错环节及发生时间。", "运行监测", "异常定位", "#009d99"],
  ["quality", DocumentChecked, "持续把控 AI 输出质量", "结合质量评测与人工复核，识别回答偏差和任务执行问题。", "评测结果", "已复核", "#8054dc"],
  ["cost", Wallet, "掌握每一笔 AI 使用成本", "按模型、应用和任务统计用量与费用，为预算分配提供依据。", "本月用量", "费用分布", "#e88727"],
  ["devops", Refresh, "智能体版本有序管理", "统一管理测试、发布与版本更新，降低应用调整带来的运行风险。", "V1.0", "V1.1 已发布", "#5363d8"],
  ["data", FolderOpened, "企业知识及时更新", "记录资料来源、版本与更新状态，减少过时信息对业务判断的影响。", "知识库", "最新版本", "#18996b"]
];
const deployments = [
  [Cloudy, "云端订阅", "快速启用，减少运维投入", "直接使用云端标准应用，省去服务器采购和环境搭建，适合希望快速启动业务的团队。", "#247bfa"],
  [Lock, "专属云部署", "独立运行环境，灵活配置资源", "在虚拟私有云（VPC）中配置网络、计算资源和访问权限，适合有环境隔离及系统集成需求的企业。", "#7855ec"],
  [OfficeBuilding, "私有化部署", "自主掌握数据与运行环境", "依托企业现有基础设施部署应用，适合对内网接入、数据存放和自主运维有明确要求的机构。", "#0799ae"]
];
const support = [
  [ScaleToOriginal, "弹性扩展", "根据业务高峰与应用负载调整计算资源。"],
  [Refresh, "任务恢复", "支持恢复异常中断的任务，减少重复操作。"],
  [Service, "持续运维", "结合版本更新与运行反馈，提供技术支持。"]
];
</script>

<template>
  <div class="tech-page">
    <section id="tech-hero" class="tech-intro">
      <div class="wrap split">
        <div>
          <h1><span>Agentic OS</span>让 AI 深入企业核心业务</h1>
          <p>统一接入大模型、企业知识与业务系统，通过多智能体协同与灵活的流程编排，让 AI 参与企业日常工作，减少重复操作，提升业务执行效率。</p>
          <RouterLink class="action" to="#technology">了解平台架构</RouterLink>
          <RouterLink class="action outline" :to="consultation">预约技术交流</RouterLink>
        </div>
        <PlatformArt />
      </div>
    </section>
    <section id="technology" class="wrap">
      <h2>一套技术平台，支撑企业多元业务</h2>
      <p>六层架构统一管理模型、数据与应用资源，让获客、内容创作和客户经营共用技术能力，减少重复建设。</p>
      <div class="architecture">
        <aside>安全治理</aside>
        <div>
          <button v-for="(row,i) in layers" :key="row.en" :aria-pressed="layer===i" @mouseenter="layer=i" @focus="layer=i" @click="layer=i">
            <strong><component :is="layerIcons[i]"/>{{ row.title }}</strong>
            <span v-for="item in (i ? row.items : row.items.slice(0,3))" :key="item">{{ item }}</span>
          </button>
        </div>
        <aside>运行管理</aside>
      </div>
      <p class="explain" aria-live="polite">{{ layers[layer].role }}</p>
    </section>
    <section id="engineering" class="tint">
      <div class="wrap">
        <h2>六大核心技术，让 AI 更懂业务、更善执行</h2>
        <p>从理解需求、调用知识到完成任务，让 AI 遵循企业的业务规则和工作流程。</p>
        <div class="tabs" role="group" aria-label="核心技术">
          <button v-for="([label],i) in capabilities" :key="label" :aria-pressed="tab===i" @click="tab=i">{{ label }}</button>
        </div>
        <div class="demo split" :key="tab" aria-live="polite">
          <div><h3>{{ capabilities[tab][1] }}</h3><p>{{ capabilities[tab][2] }}</p></div>
          <div class="diagram" :class="'mode-'+tab" aria-label="运行结果示例">
            <div class="hub"><component :is="capabilities[tab][3]"/></div>
            <div class="nodes">
              <span v-for="(item,i) in capabilities[tab][4]" :key="item"><Files v-if="tab===1"/><Grid v-if="tab===2"/><CircleCheckFilled v-if="tab===3"/><Monitor v-if="tab===4"/>{{ item }}<sup v-if="tab===1">[{{ i+1 }}]</sup></span>
            </div>
            <small><CircleCheckFilled/>{{ capabilities[tab][5] }}</small>
          </div>
        </div>
      </div>
    </section>
    <section id="governance" class="wrap">
      <h2>数据更安全，运行可追溯，成本看得清</h2>
      <p>从访问权限到模型用量，统一管理 AI 应用的运行过程与资源投入。</p>
      <div class="cards">
        <article v-for="[key,icon,title,desc,a,b,color] in governance" :key="key" :class="[key,{highlight:route.query.governance===key}]" :style="{'--tone':color}">
          <div><h3>{{ title }}</h3><p>{{ desc }}</p></div>
          <div class="sample">
            <small><component :is="icon"/>{{ a }}</small>
            <svg v-if="key==='observability'" viewBox="0 0 260 58" aria-hidden="true">
              <path d="M0 46H40L51 32 69 42 95 38 117 43 144 9 158 40 190 31 206 40 260 36" stroke="currentColor" stroke-width="3" fill="none"/>
              <circle cx="144" cy="9" r="6" fill="#ff8051"/>
            </svg>
            <div v-else-if="key==='cost'" class="bars"><i v-for="h in [32,57,45,70,50,85,68,100]" :key="h" :style="{height:h+'%'}"/></div>
            <div v-else-if="key==='quality'" class="ring"><Finished/></div>
            <div v-else-if="key==='devops'" class="versions">● ─── ● ─── ●</div>
            <div v-else class="lines"><i/><i/></div>
            <b><CircleCheckFilled/>{{ b }}</b>
          </div>
        </article>
      </div>
    </section>
    <section class="tint" id="deployment">
      <div class="wrap">
        <h2>三种部署方式，适配不同企业需求</h2>
        <p>根据业务规模、数据管理要求与现有 IT 环境，选择合适的部署方案。</p>
        <div class="three">
          <article v-for="[icon,title,value,desc,color] in deployments" :key="title" :style="{'--tone':color}">
            <div class="platform"><component :is="icon"/></div>
            <h3>{{ title }}</h3><strong>{{ value }}</strong><p>{{ desc }}</p>
          </article>
        </div>
      </div>
    </section>
    <section class="wrap support">
      <h2>从上线到日常运维，保障业务稳定运行</h2>
      <div class="three">
        <div v-for="[icon,title,desc] in support" :key="title"><component :is="icon"/><h3>{{ title }}</h3><p>{{ desc }}</p></div>
      </div>
    </section>
    <section id="contact">
      <h2>选择适合您企业的 AI 技术方案</h2>
      <p>与技术团队交流智能体应用、企业知识库、系统对接和部署需求。</p>
      <RouterLink class="action" :to="consultation">预约技术交流</RouterLink>
      <RouterLink class="action outline" :to="{path:'/contact.html',query:{topic:'technology',interest:'私有化部署'},hash:'#book'}">咨询部署方案</RouterLink>
    </section>
  </div>
  <SiteFooter/>
</template>

<style scoped src="./technology.css"></style>
