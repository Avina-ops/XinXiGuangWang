// Split headings and collections so each child has its own viewport trigger.
const headings = ":is(.sec-head, .featured-intro, .identity-intro, .os-intro, .intro, .mechanism-intro, .industry-heading, .consult.reveal, .directory-head, .geo-brand, .audit-help, .sample-report header > div)";
const collections = ":is(.partner-grid, .mechanism-list, .challenge-list, .strength-grid, .reasons, .groups, .timeline, .layer-stack, .benefits, .suite-links, .product-list, .report-grid, .geo-flow)";
const split = [headings, collections, ".sec-head > div:has(> h2)", "form.contact-card", ".layer-view", ".news-column", ".comparison", ".combo-grid", ".pain-list", ".capabilities"].join(",");
const targets = [
  ".reveal", ".rm-item", ".catalog-head", ".contact-card", ".heading-rule",
  headings + " > *", ".sec-head > div:has(> h2) > *", collections + " > *",
  ".sample-report > p", "#solutions-hero .banner-actions", ".news-column-head", ".news-row", ".comparison tr", ".combo-grid tr",
  "form.contact-card > :is(.sec-tag, h2, .contact-lead, .form-grid)", ".pain-list h3", ".pain-list li", ".capabilities h3", ".capabilities dl > div",
  ".hero-content > *", ".hero-actions", ".hero-stat", ".geo-hero-content > *",
  ".page-banner > .container > *", ".cta-en", ".cta-title", ".cta-sub", ".cta-btns",
].join(",");

export function observeEntrances(root) {
  if (!window.IntersectionObserver || !root.animate) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const active = new Map();
  const cancel = () => {
    for (const animation of active.values()) animation.cancel();
    active.clear();
  };
  function showFocused(event) {
    for (const [target, animation] of active) {
      if (target.contains(event.target)) animation.cancel();
    }
  }
  root.addEventListener("focusin", showFocused);
  reduced.addEventListener("change", cancel);

  // 同一列表按视觉行排序，滚动分批触发时延续上一行的节奏。
  const rowLike = "li, tr, .capability-row, .news-row, .accordion-row, .contact-row, .capabilities dl > div";
  let rowClocks = new WeakMap();
  const listFor = target => target.closest(".product-accordion, .news-columns, table") || target.parentElement;
  function rowDelays(entries) {
    const delays = new Map();
    const now = performance.now();
    const rows = entries.filter(({ target }) =>
      target.matches(rowLike) && !target.matches(".partner-grid > *, .company-stats > *") &&
      !target.closest("[data-enter-instant]")
    ).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    const positions = new Map();
    for (const { target, boundingClientRect } of rows) {
      const list = listFor(target);
      const top = boundingClientRect.top;
      const previous = positions.get(list);
      if (!previous || top - previous.top > 4) {
        const start = Math.max(now + 530, rowClocks.get(list) || 0);
        positions.set(list, { top, start });
        rowClocks.set(list, start + 180);
      }
      delays.set(target, positions.get(list).start - now);
    }
    return delays;
  }

  function reset(target) {
    active.get(target)?.cancel();
    active.delete(target);
    if (target.matches(rowLike)) rowClocks.delete(listFor(target));
  }

  // 离开视口后再留出超过动画位移的缓冲，避免入场位移本身触发重播。
  const exits = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) continue;
      exits.unobserve(target);
      reset(target);
      if (root.contains(target)) viewport.observe(target);
    }
  }, { rootMargin: "32px" });

  const threshold = 0.12;
  const viewport = new IntersectionObserver(entries => {
    const groups = new Map();
    const visible = entries.filter(({ target, intersectionRatio }) => {
      if (intersectionRatio < threshold) return false;
      viewport.unobserve(target);
      if (!root.contains(target)) return false;
      exits.observe(target);
      return !reduced.matches && !target.matches(":focus-within");
    });
    const delays = rowDelays(visible);
    for (const { target } of visible) {
      // 即时入场容器（如切换分组后重建的列表）跳过排队与淡入，内容立即可见
      if (target.closest("[data-enter-instant]")) continue;

      const parent = target.parentElement;
      const index = groups.get(parent) || 0;
      groups.set(parent, index + 1);
      const rule = target.matches(".heading-rule");
      const title = target.matches("h1, h2, .catalog-heading");
      const label = target.matches(".brand-line, .sec-tag, .cta-en, .page-banner-tag, .geo-kicker");
      const subtitle = target.matches(".heading-rule + p, .page-banner-desc, .cta-sub, .sample-report > p");
      const heroVisual = target.matches(".tech-orbit");
      const delay = heroVisual ? 100
        : target.closest("section")?.matches(".brand-hero") && target.matches(".banner-actions, .hero-actions") ? 620
        : label ? 0 : title ? 140 : rule ? 310 : subtitle ? 450
        : 530 + Math.min(index, 7) * 155;
      const row = delays.has(target);
      // Independent translate preserves existing hover and layout transforms.
      const animation = target.animate(rule ? [
        { opacity: 0, scale: "0 1" },
        { opacity: 1, scale: "1 1" },
      ] : [
        { opacity: 0, translate: row ? "-18px -8px" : title || label || subtitle ? "0 12px" : "0 22px" },
        { opacity: 1, translate: "0 0" },
      ], {
        duration: heroVisual ? 700 : rule ? 800 : row ? 950 : 1100,
        delay: delays.get(target) ?? delay,
        easing: "cubic-bezier(.22,.61,.36,1)",
        fill: "backwards",
      });
      active.set(target, animation);
      animation.onfinish = animation.oncancel = () => {
        if (active.get(target) === animation) active.delete(target);
      };
    }
  }, { threshold });

  function visit(node, added) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const register = element => {
      if (!added) {
        viewport.unobserve(element);
        exits.unobserve(element);
        reset(element);
      } else {
        if (element.matches(split)) return;
        // An unsplit card animates as one unit, including its copy and icons.
        const ancestor = element.parentElement?.closest(targets);
        if (!ancestor || ancestor.matches(split)) viewport.observe(element);
      }
    };
    if (node.matches(targets)) register(node);
    node.querySelectorAll(targets).forEach(register);
  }

  // Lazy routes and filtered product lists mount after the app shell.
  const changes = new MutationObserver(records => {
    for (const record of records) {
      record.removedNodes.forEach(node => visit(node, false));
      record.addedNodes.forEach(node => visit(node, true));
    }
  });
  // 浏览器从前进/后退缓存恢复页面时，Vue 不会重新挂载。
  function restore(event) {
    if (!event.persisted) return;
    viewport.disconnect();
    exits.disconnect();
    cancel();
    rowClocks = new WeakMap();
    visit(root, true);
  }
  window.addEventListener("pageshow", restore);
  visit(root, true);
  changes.observe(root, { childList: true, subtree: true });
  return () => {
    changes.disconnect();
    viewport.disconnect();
    exits.disconnect();
    window.removeEventListener("pageshow", restore);
    root.removeEventListener("focusin", showFocused);
    reduced.removeEventListener("change", cancel);
    cancel();
  };
}
