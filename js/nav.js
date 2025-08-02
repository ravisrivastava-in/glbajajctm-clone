//BUTTON
  const carousel = document.querySelector('.recruiters-logos-carousel');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  let scrollAmount = 0;

  nextBtn.addEventListener('click', () => {
    scrollAmount += 200;
    carousel.style.transform = `translateX(-${scrollAmount}px)`;
    carousel.style.animation = 'none';
  });

  prevBtn.addEventListener('click', () => {
    scrollAmount -= 200;
    if (scrollAmount < 0) scrollAmount = 0;
    carousel.style.transform = `translateX(-${scrollAmount}px)`;
    carousel.style.animation = 'none';
  });

//PLACEMENT KEYFRAMES
document.addEventListener("DOMContentLoaded", () => {
  console.log("scroll-animations.js is loaded ✅");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-slide-in");
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.2,
  });

  const recruitersCard = document.querySelector(".recruiters-card");
  const placementCard = document.querySelector(".placement-card");

  if (recruitersCard) observer.observe(recruitersCard);
  if (placementCard) observer.observe(placementCard);
});

