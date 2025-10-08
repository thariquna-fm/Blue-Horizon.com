
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) =>{
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
}); 

const scrollRevealOption = {
    origin: "bottom",
    distance: "50px",
    duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
  afterReveal: (el) => {
    el.classList.add("float-animation");
  }
});

// header (hero section)

ScrollReveal().reveal(".header__image img", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".header__content p", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".header__content h1", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".header__btns", {
    ...scrollRevealOption,
    delay: 1500,
});

// about

ScrollReveal().reveal(".about__image img", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".about__content h4", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".about__content p", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".about__btn", {
    ...scrollRevealOption,
    delay: 1500,
});

// Visi & Misi

ScrollReveal().reveal(".section_header", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".section_subheader", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".vision-mission__grid", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".vision-mission__grid p ", {
    ...scrollRevealOption,
    delay: 1500,
});
ScrollReveal().reveal(".vision-mission__grid ul ", {
    ...scrollRevealOption,
    delay: 2000,
});

// Destinasi popoler

ScrollReveal().reveal(".destination__container h2", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".destination__container p", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".destination__card", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".destination__card h4 ", {
    ...scrollRevealOption,
    delay: 1500,
});
ScrollReveal().reveal(".destination__card p ", {
    ...scrollRevealOption,
    delay: 2000,
});
ScrollReveal().reveal(".destination__rating ", {
    ...scrollRevealOption,
    delay: 2500,
});
ScrollReveal().reveal(".destination__rating span ", {
    ...scrollRevealOption,
    delay: 3000,
});

// layanan

ScrollReveal().reveal(".layanankami__container h2", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".layanankami__container p", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".layanan__card", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".layanan__card__bg span ", {
    ...scrollRevealOption,
    delay: 1500,
});
ScrollReveal().reveal(".layanan__card__bg h4 ", {
    ...scrollRevealOption,
    delay: 2000,
});

// banner

ScrollReveal().reveal(".banner__container", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".banner__card h4 ", {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".banner__card p ", {
    ...scrollRevealOption,
    delay: 1500,
});

// clients

ScrollReveal().reveal(".client__container h2", {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal("#pclient", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".swiper", {
    ...scrollRevealOption,
    delay: 1000,
});

// our team
ScrollReveal().reveal(".ourteam__container h2", {
    ...scrollRevealOption,
    origin: "right",
});

const swiper = new Swiper(".swiper", {
  loop: true,
  spaceBetween: 20,   // jarak antar card
  slidesPerView: 1,
  centeredSlides: false,
  
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    480: {
      slidesPerView: 2,   // hp landscape kecil
      spaceBetween: 15,
    },
    768: {
      slidesPerView: 2,   // tablet
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,   // desktop → 3 card
      spaceBetween: 20,
    },
    1400: {
      slidesPerView: 3,   // layar besar → 4 card
      spaceBetween: 20,
    },
  },
});

const teamSwiper = new Swiper(".team-swiper", {
  loop: true,
  spaceBetween: 20,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  slidesPerView: 1,
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});
