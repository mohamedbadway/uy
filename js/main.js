// ===============================
// Hero Slider
// ===============================
const slides = document.querySelectorAll(".hero .slide");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

// Auto slide every 5 seconds
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);


// ===============================
// Counters Animation
// ===============================
const counters = [
  { id: "students-count", target: 1500 },
  { id: "teachers-count", target: 120 },
  { id: "courses-count", target: 45 },
  { id: "awards-count", target: 25 },
];

counters.forEach(counter => {
  const el = document.getElementById(counter.id);
  let count = 0;
  const increment = Math.ceil(counter.target / 100); // smooth increment
  const interval = setInterval(() => {
    count += increment;
    if (count >= counter.target) {
      count = counter.target;
      clearInterval(interval);
    }
    el.textContent = count;
  }, 20);
});


// ===============================
// Featured Cards Slider
// ===============================
const cardsSlider = document.querySelector(".cards-slider");
const slidePrevBtn = document.getElementById("slide-prev");
const slideNextBtn = document.getElementById("slide-next");

slidePrevBtn.addEventListener("click", () => {
  cardsSlider.scrollBy({ left: -300, behavior: "smooth" });
});

slideNextBtn.addEventListener("click", () => {
  cardsSlider.scrollBy({ left: 300, behavior: "smooth" });
});


// ===============================
// Scroll Animations (fade in)
// ===============================
const scrollElements = document.querySelectorAll(".about, .vision-mission, .faculties, .featured-cards, .gallery");

const elementInView = (el, dividend = 1) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
};

const displayScrollElement = (el) => {
  el.classList.add("in-view");
};

const hideScrollElement = (el) => {
  el.classList.remove("in-view");
};

const handleScrollAnimation = () => {
  scrollElements.forEach(el => {
    if (elementInView(el, 1.25)) {
      displayScrollElement(el);
    } else {
      hideScrollElement(el);
    }
  });
};

window.addEventListener("scroll", handleScrollAnimation);
handleScrollAnimation();


// ===============================
// Smooth Scroll for Anchor Links
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menu-toggle");
  const mainMenu = document.getElementById("main-menu");

  if (menuToggle && mainMenu) {

    const menuIcon = menuToggle.querySelector("i");

    menuToggle.addEventListener("click", function () {
      mainMenu.classList.toggle("active");

      // تغيير الأيقونة
      if (menuIcon) {
        if (mainMenu.classList.contains("active")) {
          menuIcon.classList.remove("fa-bars");
          menuIcon.classList.add("fa-times");
        } else {
          menuIcon.classList.remove("fa-times");
          menuIcon.classList.add("fa-bars");
        }
      }
    });

  }

});