<template>
  <section id="contact" class="page-closing">
    <slot />
    <SiteFooter />
  </section>
</template>

<script setup>
import SiteFooter from "./SiteFooter.vue";
</script>

<style scoped>
/* 末屏：CTA 与页脚合并占满同一屏 */
.page-closing,
#contact.page-closing {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 0;
}

.page-closing :deep(.channel-contact) {
  flex: 1 0 auto;
  display: grid;
  align-content: center;
  min-height: 0;
  padding: calc(var(--header-height) + clamp(18px, 3.4dvh, 44px)) 0 clamp(20px, 4dvh, 48px);
}

.page-closing :deep(.footer) {
  padding-block: clamp(18px, 2.9dvh, 40px);
}

.page-closing :deep(.footer-bottom) {
  margin-top: clamp(12px, 1.9dvh, 24px);
  padding-top: clamp(10px, 1.4dvh, 16px);
}

@media (min-width: 1001px) {
  #contact.page-closing {
    min-height: 100dvh;
  }
}

/* 较矮的桌面视口：收紧 CTA 与页脚，保证两部分始终落在同一屏内 */
@media (min-width: 1001px) and (max-height: 820px) {
  #contact.page-closing :deep(.channel-contact) {
    padding: calc(var(--header-height) + 8px) 0 10px;
  }

  #contact.page-closing :deep(.cta-btns) {
    margin-top: 16px;
  }

  #contact.page-closing :deep(.cta-btns .btn) {
    padding: 11px 24px;
  }

  #contact.page-closing :deep(.footer) {
    padding-block: 12px;
  }

  #contact.page-closing :deep(.footer-top) {
    gap: 12px 20px;
  }

  #contact.page-closing :deep(.footer-brand img) {
    height: 40px;
  }

  #contact.page-closing :deep(.footer-col-title) {
    margin-bottom: 2px;
    font-size: 14px;
    line-height: 1.4;
  }

  #contact.page-closing :deep(.footer-col a),
  #contact.page-closing :deep(.footer-brand-desc),
  #contact.page-closing :deep(.footer-slogan) {
    padding: 2px 0;
    font-size: 13px;
    line-height: 1.5;
  }

  #contact.page-closing :deep(.footer-bottom) {
    margin-top: 8px;
    padding-top: 8px;
    font-size: 12px;
  }
}

@media (min-width: 1001px) and (max-height: 620px) {
  #contact.page-closing :deep(.channel-contact) {
    padding: calc(var(--header-height) + 4px) 0 6px;
  }

  #contact.page-closing :deep(.cta-btns) {
    margin-top: 12px;
  }

  #contact.page-closing :deep(.footer) {
    padding-block: 8px;
  }

  #contact.page-closing :deep(.footer-col a),
  #contact.page-closing :deep(.footer-brand-desc),
  #contact.page-closing :deep(.footer-slogan) {
    padding: 1px 0;
    line-height: 1.45;
  }

  #contact.page-closing :deep(.footer-bottom) {
    margin-top: 6px;
    padding-top: 6px;
  }
}
</style>
