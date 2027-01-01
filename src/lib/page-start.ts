declare global {
  interface Window {
    startPage?: () => void;
  }
}

export function prepareDocument() {
  const root = document.documentElement;

  root.dataset.scrollbar = "waiting";
  window.setTimeout(() => {
    if (root.dataset.scrollbar === "waiting") delete root.dataset.scrollbar;
  }, 6000);

  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isCalm || !("IntersectionObserver" in window)) return;
  root.dataset.motion = "";

  const reveals = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        (target as HTMLElement).dataset.revealed = "";
        reveals.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -2% 0px", threshold: 0.1 },
  );

  function revealOnScroll() {
    reveals.disconnect();
    document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((element) => reveals.observe(element));
  }

  function enterHeroOnceLoaded() {
    const hero = document.querySelector<HTMLElement>(".hero:not([data-ready])");
    if (!hero) return;
    const enter = () => {
      hero.dataset.ready = "";
    };
    const images = Array.from(hero.querySelectorAll("img"), (image) => image.decode().catch(() => {}));
    Promise.all(images).then(enter);
    window.setTimeout(enter, 3000);
  }

  window.startPage = () => {
    revealOnScroll();
    enterHeroOnceLoaded();
  };
  document.addEventListener("DOMContentLoaded", window.startPage);
}
