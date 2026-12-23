import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";

// Animation effects are progressive enhancement and are disposed on unmount.
export function useSiteMotion() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const cleanup = [],
      observers = [];
    let frame = 0;
    const lenis = new Lenis({
      lerp: 0.18,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      prevent: (node) =>
        node.closest?.(".mobile-menu,.mega-menu,dialog,textarea"),
    });
    const raf = (t) => {
      lenis.raf(t);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    const context = gsap.context(() => {
      gsap.from(".site-header", {
        yPercent: -110,
        opacity: 0,
        duration: 1.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(
        ".hero-heading,.hero-message,.appliance-eyebrow,#appliance-title,.appliance-summary,.appliance-actions",
        { y: 18, duration: 0.8, stagger: 0.1, clearProps: "transform" },
      );
      const letters = [...document.querySelectorAll(".hero-title-letter")];
      if (letters.length && window.scrollY < 100) {
        const timeline = gsap.timeline({
          onComplete: () => {
            document
              .querySelector(".hero-ground-reveal")
              ?.setAttribute("data-reveal", "complete");
          },
        });
        letters.forEach((letter, i) => {
          timeline.fromTo(
            letter,
            { y: -480, opacity: 0, filter: "blur(7px)" },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 1,
              ease: "bounce.out",
              clearProps: "transform,opacity,filter",
            },
            0.18 + i * 0.14 + (i >= 4 ? 0.12 : 0),
          );
        });

      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            gsap.from(entry.target, {
              y: innerWidth < 901 ? 20 : 32,
              duration: 1.15,
              ease: "power3.out",
              clearProps: "transform",
            });
          });
        },
        { threshold: 0.12 },
      );
      document
        .querySelectorAll(
          "main section h2,.intro-editorial-photo,.intro-benefit-strip,.service-card,.office-stat,.pricing-card,.reviews-carousel,#quote-form,.appliance-intro figure,.appliance-process-steps li,.appliance-item,.appliance-value-contact,.site-footer-main",
        )
        .forEach((el) => io.observe(el));
      observers.push(io);
    });
    const banner = document.querySelector(".haul-banner"),
      truck = banner?.querySelector(".haul-truck"),
      road = banner?.querySelector(".haul-road");
    const update = () => {
      if (!truck || !road) return;
      const rect = banner.getBoundingClientRect(),
        progress = Math.max(
          0,
          Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)),
        );
      truck.style.transform = `translate3d(${(road.clientWidth + truck.offsetWidth) * (0.5 - progress) - truck.offsetWidth / 2}px,0,0)`;
      banner.style.setProperty("--road-offset", `${progress * 210}px`);
    };
    if (truck) {
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
      cleanup.push(() => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
        truck.style.transform = "";
      });
    }
    const stopMotion = () => {
      if (motion.matches) {
        context.revert();
        lenis.destroy();
        cancelAnimationFrame(frame);
      }
    };
    motion.addEventListener("change", stopMotion);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      context.revert();
      observers.forEach((o) => o.disconnect());
      cleanup.forEach((fn) => fn());
      motion.removeEventListener("change", stopMotion);
    };
  }, []);
}
