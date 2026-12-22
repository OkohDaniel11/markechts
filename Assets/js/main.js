const sun = document.querySelector(".sun");

if (sun && window.gsap) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    gsap.set(sun, { scale: 0.82, opacity: 0, rotate: -8 });

    const sunEntrance = gsap.timeline({ defaults: { ease: "power3.out" } })
      .to(sun, {
        scale: 1,
        opacity: 1,
        rotate: 0,
        duration: 1.15,
      })
      .to(sun, {
        y: -8,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }, "-=0.35");

    gsap.to(sun, {
      rotation: 360,
      duration: 55,
      repeat: -1,
      ease: "none",
    });

    sun.addEventListener("mouseenter", () => {
      sunEntrance.pause();
      gsap.to(sun, {
        scale: 1.08,
        boxShadow:
          "0 0 38px rgba(242, 184, 75, 0.56), 0 0 120px rgba(217, 156, 63, 0.34), inset -18px -22px 48px rgba(177, 125, 45, 0.16), inset 15px 12px 30px rgba(255, 240, 190, 0.22)",
        duration: 0.45,
        ease: "power2.out",
      });
    });

    sun.addEventListener("mouseleave", () => {
      gsap.to(sun, {
        x: 0,
        scale: 1,
        boxShadow:
          "0 0 28px rgba(242, 184, 75, 0.38), 0 0 85px rgba(217, 156, 63, 0.24), inset -18px -22px 48px rgba(177, 125, 45, 0.16), inset 15px 12px 30px rgba(255, 240, 190, 0.18)",
        duration: 0.55,
        ease: "power3.out",
        onComplete: () => sunEntrance.resume(),
      });
    });

    sun.addEventListener("mousemove", (event) => {
      const bounds = sun.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
      const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;

      gsap.to(sun, {
        x: x * 18,
        y: y * 18,
        duration: 0.35,
        ease: "power2.out",
      });
    });

    sun.addEventListener("focus", () => {
      gsap.to(sun, {
        scale: 1.06,
        boxShadow:
          "0 0 38px rgba(242, 184, 75, 0.56), 0 0 120px rgba(217, 156, 63, 0.34)",
        duration: 0.45,
      });
    });

    sun.addEventListener("blur", () => {
      gsap.to(sun, { scale: 1, duration: 0.45 });
    });
  }
}