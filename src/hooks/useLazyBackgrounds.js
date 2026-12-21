import { onMounted, onUnmounted } from "vue";

// 大图背景延迟到临近视口时才加载，避免首屏一次性下载全部图片。
// 元素上用 data-lazy-bg 声明图片地址，data-lazy-bg-mobile 声明窄屏版本，
// data-lazy-var 指定写入的自定义属性，缺省写入 --lazy-bg。
// CSS 需用 var(--lazy-bg, none) 提供加载前的兜底。
const MOBILE_QUERY = "(max-width: 940px)";

export const useLazyBackgrounds = (root) => {
  let observer;

  // 窄屏优先使用单独导出的移动版，减少手机下载量。
  const pickSource = (element) => {
    const { lazyBg, lazyBgMobile } = element.dataset;
    if (lazyBgMobile && window.matchMedia(MOBILE_QUERY).matches) {
      return lazyBgMobile;
    }
    return lazyBg;
  };

  onMounted(() => {
    const targets = root.value?.querySelectorAll("[data-lazy-bg]") ?? [];
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target;
          const variable = element.dataset.lazyVar || "--lazy-bg";
          const source = pickSource(element);
          if (source) {
            element.style.setProperty(variable, `url("${source}")`);
          }
          observer.unobserve(element);
        }
      },
      { rootMargin: "100% 0px" },
    );
    targets.forEach((element) => observer.observe(element));
  });

  onUnmounted(() => observer?.disconnect());
};
