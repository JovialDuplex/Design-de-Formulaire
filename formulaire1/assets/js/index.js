const swiper = new Swiper('#mySwiper', {
    slidesPerView: 1,
    loop: true,
    speed: 10000,
    autoplay: {
        delay: 0,
        disableOnInteraction: true,
    },
    pagination: {
        el: '.swiper-pagination',
    }
});

const tl = gsap.timeline();

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

const loginbt = document.querySelector('#login-bt');
const registerbt = document.querySelector('#register-bt');

loginbt.addEventListener('click', () => {
    registerForm.classList.remove("active");
    loginForm.classList.add("active");
});
registerbt.addEventListener('click', () => {
    registerForm.classList.add("active");
    loginForm.classList.remove("active");
});
