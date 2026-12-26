<template>
    <div class="industries">
        <article v-for="suite in suites" :key="suite.id" class="industry reveal" :class="'reveal-delay-' + suite.order">
            <div class="scene">
                <img :src="suite.image" loading="lazy" alt="" />
                <span lang="en">{{ suite.en }}</span>
            </div>
            <h3>{{ suite.name }}</h3>
            <p class="audience">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
                    aria-hidden="true">
                    <circle cx="9" cy="7.5" r="3.5" />
                    <path
                        d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 4.5a3.2 3.2 0 0 1 0 6.2M18 14.5c2.7.6 4 2.2 4 5" />
                </svg>
                <span>{{ suite.audience }}</span>
            </p>
            <RouterLink :to="suite.to">
                {{ suite.action }}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
                    <path d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
            </RouterLink>
        </article>
    </div>
</template>

<script setup>
const suites = [
    {
        id: "global",
        order: 0,
        en: "GLOBAL GO-TO-MARKET",
        name: "让一次展会，成为全年的增长起点",
        audience: "通过多语言官网、海外 GEO 营销与客户线索管理，连接展前推广、现场获客和展后跟进，让海外商机持续积累。",
        action: "查看制造业出海方案",
        to: "/solutions.html#global",
        image: "/website/industry.webp",
    },
    {
        id: "operator",
        order: 1,
        en: "TELECOM TOKEN FINOPS",
        name: "让每一份 AI 算力投入，都算得清",
        audience: "统一管理不同模型、应用和客户的 AI 用量，帮助运营商核算项目成本、制定服务报价与开展业务结算。",
        action: "查看运营商方案",
        to: "/solutions.html#operator",
        image: "/website/business.webp",
    },
    {
        id: "public",
        order: 2,
        en: "TRUSTED COMMUNICATIONS",
        name: "让每一次对外表达，都有据可循",
        audience: "依托权威知识库、内容审核与引用溯源机制，让政策解读、业务宣传和公众服务更加准确、规范、可追溯。",
        action: "查看政企传播方案",
        to: "/solutions.html#public",
        image: "/website/acquisition.webp",
    },
];
</script>

<style scoped>
.industries {
    container-type: inline-size;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: clamp(24px, 2.2vw, 54px);
    row-gap: clamp(14px, 1.8dvh, 24px);
}

.industry {
    display: grid;
    grid-row: span 4;
    grid-template-rows: subgrid;
    position: relative;
    min-width: 0;

    color: #f0f6ff;
    background: transparent;
}

.scene {
    position: relative;
    overflow: hidden;
    border-radius: 18px;
    background: #102540;
    height: clamp(108px, min(12cqi, 17dvh), 240px);
}

.scene img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.scene span {
    position: absolute;
    inset: auto 0 0;
    padding: 52px 6% 18px;
    background: linear-gradient(transparent, #03142fd9);
    color: white;
    font: 600 clamp(12px, 1.1cqi, 15px)/1.5 var(--font-en);
    letter-spacing: .13em;
}

h3 {
    margin: .22em 0 0;
    font-size: clamp(17px, 1.7cqi, 32px);
    font-weight: 600;
    letter-spacing: -.02em;
    line-height: 1.4;
    text-wrap: balance;
}

p {
    margin: 0;
    font-size: var(--copy-size, 16px);
    line-height: 1.75
}

.audience {
    display: flex;
    gap: .6em;
    color: #b5c7e2;
}

.audience svg {
    flex: none;
    color: #5ddaff;
    margin-top: .24em
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%)
}

a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: .4em;
    padding: 1em 0 .4em;
    border-top: 1px solid #ffffff2e;
    color: #5ddaff;
    font-weight: 600;
    font-size: var(--copy-size, 16px);
}

a::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 18px
}

a:focus-visible::after {
    outline: 2px solid currentColor;
    outline-offset: 6px
}

.industry:is(:hover, :focus-within) a {
    border-color: currentColor
}

@media (prefers-reduced-motion:no-preference) {
    .scene img {
        transition: transform .45s ease
    }

    a svg {
        transition: transform .28s ease
    }

    .industry:is(:hover, :focus-within) img {
        transform: scale(1.045)
    }

    .industry:is(:hover, :focus-within) a svg {
        transform: translateX(-6px)
    }
}

@media (min-width: 1001px) and (max-height: 820px) {
    .industries {
        row-gap: 10px
    }

    .scene {
        height: clamp(96px, 14dvh, 124px)
    }
}

@media (max-width: 1000px) {
    .industries {
        grid-template-columns: 1fr;
        row-gap: 40px
    }

    .industry {
        grid-row: auto;
        grid-template-rows: auto;
        gap: 14px
    }

    h3 {
        font-size: clamp(18px, 5.45cqi, 30px)
    }

    .scene {
        height: clamp(150px, 42cqi, 240px)
    }
}
</style>
