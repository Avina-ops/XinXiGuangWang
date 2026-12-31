<script setup>
import { Cpu, Files, Grid, Connection } from "@element-plus/icons-vue";
</script>
<template>
  <div class="art" aria-hidden="true">
    <svg viewBox="0 0 600 440">
      <defs>
        <linearGradient id="edge"><stop stop-color="#1a51c9"/><stop offset=".5" stop-color="#499eff"/><stop offset="1" stop-color="#163eb0"/></linearGradient>
        <linearGradient id="glass" x2=".8" y2="1"><stop stop-color="white"/><stop offset=".55" stop-color="#93caff"/><stop offset="1" stop-color="#3970ff"/></linearGradient>
        <linearGradient id="lid" x2="1" y2=".7"><stop stop-color="#78ecff"/><stop offset=".52" stop-color="#2887ff"/><stop offset="1" stop-color="#4744e6"/></linearGradient>
        <path id="plate" d="M282 95 Q300 86 318 95L472 172Q490 181 472 190L318 267Q300 276 282 267L128 190Q110 181 128 172Z"/>
      </defs>
      <g fill="none" stroke="#fff" stroke-width="2">
        <ellipse v-for="r in [220,260,293]" :key="r" cx="300" cy="245" :rx="r" :ry="r*.5" :opacity="220/r*.7"/>
        <path class="pulse" d="M92 125V194L510 334V288M503 130V193L90 340V285" stroke="#458bff" stroke-dasharray="6 12"/>
      </g>
      <g v-for="y in [88,46,0]" :key="y" :transform="'translate(0 '+y+')'">
        <path d="M120 181V201Q120 207 130 212L282 288Q300 297 318 288L470 212Q480 207 480 201V181Z" fill="url(#edge)"/>
        <use href="#plate" :fill="y?'url(#glass)':'url(#lid)'" stroke="white" stroke-width="2"/>
        <use href="#plate" transform="translate(30 18) scale(.9)" fill="none" stroke="#fff" opacity=".6"/>
        <path d="M154 213L264 268M336 268L446 213" stroke="#94faff" stroke-width="6" stroke-dasharray="3 6"/>
      </g>
      <text x="300" y="190" fill="white" text-anchor="middle" font-size="33" font-weight="700">Agentic OS</text>
    </svg>
    <span v-for="(icon,i) in [Cpu,Files,Connection,Grid]" :key="i"><component :is="icon"/></span>
  </div>
</template>
<style scoped>
.art{position:relative;width:100%;filter:drop-shadow(0 20px 18px #2363ce30)}
.art>svg{display:block;width:100%;height:auto}
span{display:grid;place-items:center;position:absolute;left:10%;top:13%;width:13%;aspect-ratio:1;border-radius:28%;background:linear-gradient(145deg,white,#c4eaff);color:#2174ed;border:2px solid white;box-shadow:0 6px #9bc4ff,0 16px 24px #3272ee36;transform:rotate(-10deg)}
span svg{width:55%;height:auto}
span:nth-of-type(even){left:77%;transform:rotate(12deg);color:#6557f5}
span:nth-of-type(n+3){top:63%;color:#168ec6}
@media(prefers-reduced-motion:no-preference){.pulse{animation:flow 3s linear infinite}@keyframes flow{to{stroke-dashoffset:-90}}}
</style>
