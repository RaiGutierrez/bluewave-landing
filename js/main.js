gsap.registerPlugin(ScrollTrigger);

// ================= HERO =================
gsap.from(".hero h1", {
  y: 60,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});

gsap.from(".hero p", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.3,
  ease: "power4.out"
});

gsap.from(".hero button", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 0.6,
  ease: "back.out(1.7)"
});

// ================= FEATURES =================
gsap.from(".features .card", {
  scrollTrigger: {
    trigger: ".features",
    start: "top 80%",
  },
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});

// ================= ABOUT =================
gsap.from(".about h2, .about p", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 80%",
  },
  y: 40,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});
// ================= MOUSE PARALLAX =================
const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");

hero.addEventListener("mousemove", (e) => {
  const { width, height } = hero.getBoundingClientRect();
  const x = e.clientX - width / 2;
  const y = e.clientY - height / 2;

  gsap.to(heroContent, {
    rotationY: x / 25,
    rotationX: -y / 25,
    transformPerspective: 1200,
    transformOrigin: "center",
    duration: 0.6,
    ease: "power3.out"
  });
});

hero.addEventListener("mouseleave", () => {
  gsap.to(heroContent, {
    rotationY: 0,
    rotationX: 0,
    duration: 0.8,
    ease: "power3.out"
  });
});
