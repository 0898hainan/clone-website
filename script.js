const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".dots span"));
let current = 0;

function showSlide(index) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  current = index;
  slides[current].classList.add("active");
  dots[current].classList.add("active");
}

if (slides.length > 1) {
  setInterval(() => {
    showSlide((current + 1) % slides.length);
  }, 4200);
}
