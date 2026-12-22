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

const catalogue = document.querySelector('[data-catalogue]');
const filterButtons = document.querySelectorAll('[data-filter]');
const productSearch = document.querySelector('[data-product-search]');
const noProductsMessage = document.querySelector('[data-no-products]');

if (catalogue && filterButtons.length && productSearch) {
    const products = Array.from(catalogue.querySelectorAll('.product-card'));
    let activeFilter = 'all';

    const updateProducts = () => {
        const query = productSearch.value.trim().toLowerCase();
        const category = activeFilter.startsWith('.') ? activeFilter.slice(1) : '';
        let visibleCount = 0;

        products.forEach((product) => {
            const matchesCategory = !category || product.classList.contains(category);
            const matchesSearch = !query || product.textContent.toLowerCase().includes(query);
            const isVisible = matchesCategory && matchesSearch;

            product.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        if (noProductsMessage) {
            noProductsMessage.hidden = visibleCount !== 0;
        }
    };

    filterButtons.forEach((button) => {
        const isDefault = button.dataset.filter === 'all';
        button.classList.toggle('mixitup-control-active', isDefault);
        button.setAttribute('aria-pressed', String(isDefault));

        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter;

            filterButtons.forEach((filterButton) => {
                const isSelected = filterButton === button;
                filterButton.classList.toggle('mixitup-control-active', isSelected);
                filterButton.setAttribute('aria-pressed', String(isSelected));
            });

            updateProducts();
        });
    });

    productSearch.addEventListener('input', updateProducts);
    updateProducts();
}

const cartStorageKey = 'bean-boutique-cart-items';
const cartCountElements = document.querySelectorAll('.cart-count');
let cartItems = loadCartItems();

function loadCartItems() {
    try {
        const savedItems = JSON.parse(localStorage.getItem(cartStorageKey) || '[]');
        if (!Array.isArray(savedItems)) return [];

        return savedItems
            .filter((item) => (
                item &&
                typeof item.id === 'string' &&
                typeof item.name === 'string' &&
                Number.isFinite(item.price) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            ))
            .map((item) => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: typeof item.image === 'string'
                    ? item.image.replace(/^images\//, 'assets/images/')
                    : ''
            }));
    } catch (error) {
        return [];
    }
}

function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
}

function updateBasketCount() {
    const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    cartCountElements.forEach((element) => {
        element.textContent = String(itemCount);
        element.setAttribute('aria-live', 'polite');
    });
}

function saveCart() {
    try {
        localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
    } catch (error) {
        // The cart still works for the current page if storage is unavailable.
    }

    updateBasketCount();
    renderCartPage();
}

function createCartItemElement(item) {
    const article = document.createElement('article');
    article.className = 'cart-item';

    const image = document.createElement('img');
    image.className = 'cart-item-image';
    image.src = item.image;
    image.alt = '';

    const info = document.createElement('div');
    info.className = 'cart-item-info';

    const title = document.createElement('h3');
    title.textContent = item.name;

    const unitPrice = document.createElement('p');
    unitPrice.className = 'cart-item-unit';
    unitPrice.textContent = `${formatCurrency(item.price)} each`;

    const controls = document.createElement('div');
    controls.className = 'cart-item-controls';

    const quantityControl = document.createElement('div');
    quantityControl.className = 'quantity-control';
    quantityControl.setAttribute('role', 'group');
    quantityControl.setAttribute('aria-label', `Quantity for ${item.name}`);

    const decreaseButton = document.createElement('button');
    decreaseButton.className = 'quantity-button';
    decreaseButton.type = 'button';
    decreaseButton.dataset.cartAction = 'decrease';
    decreaseButton.dataset.cartId = item.id;
    decreaseButton.setAttribute('aria-label', `Decrease ${item.name} quantity`);
    decreaseButton.textContent = '−';

    const quantityValue = document.createElement('span');
    quantityValue.className = 'quantity-value';
    quantityValue.textContent = String(item.quantity);

    const increaseButton = document.createElement('button');
    increaseButton.className = 'quantity-button';
    increaseButton.type = 'button';
    increaseButton.dataset.cartAction = 'increase';
    increaseButton.dataset.cartId = item.id;
    increaseButton.setAttribute('aria-label', `Increase ${item.name} quantity`);
    increaseButton.textContent = '+';

    const removeButton = document.createElement('button');
    removeButton.className = 'cart-remove';
    removeButton.type = 'button';
    removeButton.dataset.cartAction = 'remove';
    removeButton.dataset.cartId = item.id;
    removeButton.setAttribute('aria-label', `Remove ${item.name} from basket`);
    removeButton.textContent = 'Remove';

    quantityControl.append(decreaseButton, quantityValue, increaseButton);
    controls.append(quantityControl, removeButton);
    info.append(title, unitPrice, controls);

    const total = document.createElement('p');
    total.className = 'cart-item-total';
    total.textContent = formatCurrency(item.price * item.quantity);

    article.append(image, info, total);
    return article;
}

function renderCartPage() {
    const cartPage = document.querySelector('[data-cart-page]');
    if (!cartPage) return;

    const emptyState = cartPage.querySelector('[data-cart-empty]');
    const cartContent = cartPage.querySelector('[data-cart-content]');
    const cartItemsContainer = cartPage.querySelector('[data-cart-items]');
    const subtotalElement = cartPage.querySelector('[data-cart-subtotal]');
    const hasItems = cartItems.length > 0;

    emptyState.hidden = hasItems;
    cartContent.hidden = !hasItems;

    if (!hasItems) {
        cartItemsContainer.replaceChildren();
        subtotalElement.textContent = formatCurrency(0);
        return;
    }

    cartItemsContainer.replaceChildren(...cartItems.map(createCartItemElement));
    const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    subtotalElement.textContent = formatCurrency(subtotal);
}

updateBasketCount();
renderCartPage();

document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add-to-cart]');

    if (addButton) {
        const productCard = addButton.closest('.product-card');
        if (!productCard) return;

        const name = productCard.querySelector('.product-body h3')?.textContent.trim();
        if (!name) return;

        const id = addButton.dataset.addToCart;
        const priceText = productCard.querySelector('.price')?.textContent || '0';
        const parsedPrice = Number.parseFloat(priceText.replace(/[^0-9.]/g, ''));
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0;
        const image = productCard.querySelector('.product-gallery-slide img, .product-img img')?.getAttribute('src') || '';
        const existingItem = cartItems.find((item) => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({ id, name, price, image, quantity: 1 });
        }

        saveCart();
        return;
    }

    const cartAction = event.target.closest('[data-cart-action]');
    if (!cartAction) return;

    const item = cartItems.find((cartItem) => cartItem.id === cartAction.dataset.cartId);
    if (!item) return;

    if (cartAction.dataset.cartAction === 'increase') {
        item.quantity += 1;
    } else if (cartAction.dataset.cartAction === 'decrease') {
        item.quantity -= 1;
        if (item.quantity <= 0) {
            cartItems = cartItems.filter((cartItem) => cartItem.id !== item.id);
        }
    } else if (cartAction.dataset.cartAction === 'remove') {
        cartItems = cartItems.filter((cartItem) => cartItem.id !== item.id);
    }

    saveCart();
});

const backToTopButton = document.createElement('button');
backToTopButton.className = 'back-to-top';
backToTopButton.type = 'button';
backToTopButton.setAttribute('aria-label', 'Back to top');
backToTopButton.innerHTML = '<span class="material-symbols-rounded" aria-hidden="true">arrow_upward</span>';
document.body.appendChild(backToTopButton);

const updateBackToTop = () => {
    const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
    const isPastHalfway = scrollableDistance > 0 && window.scrollY >= scrollableDistance / 2;
    backToTopButton.classList.toggle('is-visible', isPastHalfway);
};

backToTopButton.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth'
    });
});

window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('resize', updateBackToTop);
updateBackToTop();