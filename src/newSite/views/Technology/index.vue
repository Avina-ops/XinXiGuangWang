<script setup>
import PageBanner from "../../layout/PageBanner.vue";
import PageContact from "../../layout/PageContact.vue";
import FeatureGrid from "../../layout/FeatureGrid.vue";
import TechnologySection from "../Home/Technology/TechnologySection.vue";

const strengths = [
  ["安全隔离", "按租户、角色与数据范围控制访问，保留操作记录。"],
  ["模型路由", "根据任务类型、响应时间和预算分配模型。"],
  ["弹性调度", "对批量内容生成和实时问答分别安排任务队列。"],
  ["持续评测", "记录检索、生成与人工审核结果，跟踪版本变化。"],
];
</script>

<template>
  <PageBanner title="技术架构" label="TECHNOLOGY ARCHITECTURE" intro="以六层分布式架构连接企业知识、模型服务和业务应用，支撑生产级智能体工程。" />
  <TechnologySection standalone />
  <FeatureGrid dark title="稳定可靠的技术底座" label="TECHNICAL STRENGTH" :items="strengths" />
  <PageContact title="技术驱动，增长可靠" />
</template>
