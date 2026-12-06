import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateNightlife(root: HTMLElement) {
  const context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((element, index) => {
      gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        delay: (index % 4) * 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      });
    });
    gsap.to(".experience-image", {
      yPercent: 9,
      ease: "none",
      scrollTrigger: { trigger: ".experience-section", start: "top bottom", end: "bottom top", scrub: true },
    });
  }, root);
  return () => context.revert();
}
