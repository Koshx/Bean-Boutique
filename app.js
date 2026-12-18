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

const productGalleries = document.querySelectorAll('[data-gallery]');
const lightbox = document.querySelector('#product-lightbox');

if (productGalleries.length && lightbox) {
    const lightboxImage = document.querySelector('#lightbox-image');
    const lightboxCaption = document.querySelector('#lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    let activeImages = [];
    let activeIndex = 0;
    let activeProductName = 'Product';

    const updateLightbox = () => {
        const image = activeImages[activeIndex];
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = `${activeProductName} — ${activeIndex + 1} of ${activeImages.length}`;
    };

    const openLightbox = (gallery, index) => {
        activeImages = Array.from(gallery.querySelectorAll('.product-gallery-slide img'));
        activeIndex = index;
        const productTitle = gallery.closest('.product-card')?.querySelector('.product-body h3');
        activeProductName = productTitle ? productTitle.textContent.trim() : 'Product';
        updateLightbox();
        if (!lightbox.open) {
            lightbox.showModal();
        }
        document.body.classList.add('lightbox-open');
    };

    const moveLightbox = (step) => {
        activeIndex = (activeIndex + step + activeImages.length) % activeImages.length;
        updateLightbox();
    };

    lightboxClose.addEventListener('click', () => lightbox.close());
    lightboxPrev.addEventListener('click', () => moveLightbox(-1));
    lightboxNext.addEventListener('click', () => moveLightbox(1));

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

    lightbox.addEventListener('close', () => {
        document.body.classList.remove('lightbox-open');
    });

    lightbox.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            moveLightbox(-1);
        }
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            moveLightbox(1);
        }
    });

    productGalleries.forEach((gallery) => {
        const track = gallery.querySelector('.product-gallery-track');
        const slides = Array.from(gallery.querySelectorAll('.product-gallery-slide'));
        if (!track || !slides.length) return;

        let currentIndex = 0;
        const dots = document.createElement('div');
        dots.className = 'gallery-dots';
        dots.setAttribute('aria-label', 'Choose product image');

        const goToSlide = (index) => {
            currentIndex = (index + slides.length) % slides.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            Array.from(dots.children).forEach((dot, dotIndex) => {
                if (dotIndex === currentIndex) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });
            slides.forEach((slide, slideIndex) => {
                slide.tabIndex = slideIndex === currentIndex ? 0 : -1;
            });
        };

        slides.forEach((slide, slideIndex) => {
            slide.addEventListener('click', () => openLightbox(gallery, slideIndex));
            const dot = document.createElement('button');
            dot.className = 'gallery-dot';
            dot.type = 'button';
            dot.setAttribute('aria-label', `Show image ${slideIndex + 1}`);
            dot.addEventListener('click', () => goToSlide(slideIndex));
            dots.appendChild(dot);
        });

        if (slides.length > 1) {
            const previousButton = document.createElement('button');
            previousButton.className = 'gallery-nav gallery-prev';
            previousButton.type = 'button';
            previousButton.setAttribute('aria-label', 'Previous image');
            previousButton.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">arrow_back_ios_new</span>';
            previousButton.addEventListener('click', () => goToSlide(currentIndex - 1));

            const nextButton = document.createElement('button');
            nextButton.className = 'gallery-nav gallery-next';
            nextButton.type = 'button';
            nextButton.setAttribute('aria-label', 'Next image');
            nextButton.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward_ios</span>';
            nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));

            gallery.append(previousButton, nextButton, dots);
            goToSlide(0);
        }
    });
}