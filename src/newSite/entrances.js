const targets = [
  ".reveal", ".sec-head", ".rm-item", ".catalog-head", ".contact-card",
  ".hero-content > *", ".geo-brand", ".hero-stat", ".geo-hero-content > *",
  ".page-banner > .container > *", ".cta-en", ".cta-title", ".cta-sub", ".cta-btns",
].join(",");

export function observeEntrances(root) {
  if (!window.IntersectionObserver || !root.animate) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const active = new Set();
  const cancel = () => {
    for (const animation of active) animation.cancel();
    active.clear();
  };
  reduced.addEventListener("change", cancel);

  // 列表类元素统一从左侧逐行进入，其余内容从下向上淡入
  const rowLike = "li, tr, .capability-row, .news-row, .accordion-row, .contact-card, .contact-row";

  // Wait until the entrance is visible during full-screen scroll snapping.
  const threshold = 0.12;
  const viewport = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < threshold) continue;
      viewport.unobserve(target);
      if (reduced.matches || !root.contains(target) || target.matches(":focus-within")) continue;

      const parent = target.parentElement;
      const index = groups.get(parent) || 0;
      groups.set(parent, index + 1);
      const order = target.getAttribute("class")?.match(/reveal-delay-(\d+)/)?.[1] ?? index;
      const row = target.matches(rowLike);
      // Independent translate preserves existing hover and layout transforms.
      const animation = target.animate([
        { opacity: 0, translate: row ? "-18px 0" : "0 22px" },
        { opacity: 1, translate: "0 0" },
      ], {
        duration: row ? 720 : 800,
        delay: Math.min(order, 4) * (row ? 90 : 100),
        easing: "cubic-bezier(.22,.61,.36,1)",
        fill: "backwards",
      });
      active.add(animation);
      animation.onfinish = animation.oncancel = () => active.delete(animation);
    }
  }, { threshold });

  function visit(node, added) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const register = element => {
      if (!added) viewport.unobserve(element);
      else if (!element.parentElement?.closest(targets)) viewport.observe(element);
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
  visit(root, true);
  changes.observe(root, { childList: true, subtree: true });
  return () => {
    changes.disconnect();
    viewport.disconnect();
    reduced.removeEventListener("change", cancel);
    cancel();
  };
}
