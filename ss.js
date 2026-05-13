const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Добавьте это внутрь вашего DOMContentLoaded в ss.js
gsap.to(".hero-main-photo img", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        scrub: true
    },
    y: -100, // Фото будет медленно подниматься при скролле
    scale: 1.1 // Слегка увеличиваться
});

const animatedElements = document.querySelectorAll(
  ".intro-card, .stats div, .skill-card, .timeline-item, .evidence-card, .plan-box, .mini-instax, .instax-frame"
);

animatedElements.forEach((element) => {
  element.classList.add("fade-in");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold:0.15
  }
);

animatedElements.forEach((element) => {
  observer.observe(element);
});