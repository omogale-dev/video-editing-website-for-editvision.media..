AOS.init({
  once: true,
  duration: 1600,
  easing: "ease-out-cubic"
});

gsap.registerPlugin(ScrollTrigger);

/* HERO WORDS */
gsap.to(".word", {
  opacity: 1,
  y: 0,
  stagger: 0.45,
  duration: 2,
  ease: "power3.out"
});

/* SCROLL HINT */
gsap.to(".scroll-hint", {
  opacity: 1,
  y: -10,
  delay: 2.8,
  duration: 2,
  ease: "power2.out"
});

/* WORD REVEAL */
const text = document.getElementById("wordReveal");
const words = text.innerText.split(" ");
text.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");

gsap.from(".w", {
  scrollTrigger: {
    trigger: ".explain",
    start: "top 75%"
  },
  opacity: 0,
  y: 22,
  stagger: 0.12,
  duration: 1.6,
  ease: "power2.out"
});

/* TABS */
gsap.to(".tab", {
  scrollTrigger: {
    trigger: ".explain",
    start: "top 70%"
  },
  opacity: 1,
  x: 0,
  stagger: 0.4,
  duration: 1.4,
  ease: "power2.out"
});

/* PROJECT TEXT */
gsap.from(".project span", {
  scrollTrigger: {
    trigger: ".projects",
    start: "top 75%"
  },
  opacity: 0,
  y: 20,
  stagger: 0.3,
  duration: 1.6,
  ease: "power2.out"
});
