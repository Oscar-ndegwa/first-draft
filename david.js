const navLinks = document.querySelectorAll(".nav-menu .nav-link");
  const menuOpenButton = document.querySelector("#menu-open-button");
 const menuCloseButton = document.querySelector("#menu-close-button");

 menuOpenButton.addEventListener("click", () => {
    //toogle menu visibilty
    document.body.classList.toggle("show-mobile-menu"); 
   });
 //close menu clicking of close btns
menuCloseButton.addEventListener("click", () => menuOpenButton.click());


//close menu on clicking of navbtns
navLinks.forEach(link => {
   link.addEventListener("click", () => menuOpenButton.click());
});

//swipeer initialization
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
spaceBetween: 25,
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  //responsive breakpoints
  breakpoints: {
   0: {
      slidesPerView: 1
   },
   768: {
      slidesPerView: 2
   },
   1024: {
      slidesPerView: 3
   }
  }
});
/* document.addEventListener('DOMContentLoaded', () => {
    const content = document.querySelector('.hero-content');
    
    // Initial state
    content.style.opacity = '0';
    content.style.transform = 'translateY(20px)';
    content.style.transition = 'all 1.5s ease-out';

    // Fade in after half a second
    setTimeout(() => {
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 500);
}); */