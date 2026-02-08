import {gsap} from "gsap";

const animateNumber = (
  el: HTMLElement | null,
  from: number,
  to: number
) => {
  if (!el) return;
  const counter = {value: from};

  gsap.to(counter, {
    value: to,
    duration: 0.8,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = Math.floor(counter.value)
        .toString()
        .padStart(4, '0');
    },
    onComplete: () => {
      const digits = el.children;
      gsap.fromTo(
        digits,
        {yPercent: 20},
        {
          yPercent: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
        }
      );
    },
  });
};

export { animateNumber };