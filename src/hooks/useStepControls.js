import { useEvent } from "./useEvent";

export const useStepControls = (current, showStep) => {
  // 页面超出视口时，先让用户读完当前内容，再在边缘切换步骤。
  let distance = 0;
  let lastWheel = -Infinity;
  let switched = false;
  useEvent(
    window,
    "wheel",
    (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY))
        return;
      const down = event.deltaY > 0;
      const remaining =
        document.documentElement.scrollHeight - innerHeight - scrollY;
      const now = performance.now();
      if (now - lastWheel > 180) {
        distance = 0;
        switched = false;
      }
      lastWheel = now;
      if (down ? remaining > 2 : scrollY > 2) {
        switched = true;
        return;
      }
      if (switched) return;
      distance += event.deltaY * (event.deltaMode ? 40 : 1);
      if (Math.abs(distance) < 36) return;
      switched = true;
      showStep(current.value + Math.sign(distance));
    },
    { passive: true },
  );
  useEvent(window, "keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") showStep(current.value + 1);
    if (event.key === "ArrowLeft") showStep(current.value - 1);
  });
};
