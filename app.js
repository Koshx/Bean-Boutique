const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');
const sliderContainer = document.querySelector('.slider-container');

if (sliderContainer && typeof Swiper !== 'undefined') {
    new Swiper(sliderContainer, {
        effect: 'fade',
        speed: 1300,
        autoplay: { delay: 4000 },
        navigation: {
            prevEl: '#slider-prev',
            nextEl: '#slider-next'
        }
    });
}

if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener('click', () => {
        const isOpen = navbarToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active', isOpen);
        navbarToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navbarMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
            navbarToggle.setAttribute('aria-expanded', 'false');
        });
    });
}