const progress = document.querySelector(".progress span");
const guideLinks = [...document.querySelectorAll(".guide__list a")];
const sections = guideLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const revealItems = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const updateReadingPosition = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress?.style.setProperty("--p", scrollable > 0 ? String(window.scrollY / scrollable) : "0");
};
updateReadingPosition();
window.addEventListener("scroll", updateReadingPosition, { passive: true });
window.addEventListener("resize", updateReadingPosition);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!current) return;
    guideLinks.forEach((link) => link.classList.toggle("is-active", link.hash === `#${current.target.id}`));
  }, { rootMargin: "-15% 0px -68% 0px", threshold: [0, 0.2, 0.5] });
  sections.forEach((section) => sectionObserver.observe(section));
}
