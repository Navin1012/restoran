// Optimized and improved restaurant website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Performance optimization variables
    let scrollTimeout;
    let resizeTimeout;
    
    // Cache DOM elements
    const elements = {
        loader: document.querySelector('.loader'),
        header: document.querySelector('header'),
        headerClass: document.querySelector('.header'),
        hamburger: document.getElementById('hamburger'),
        hamburgerCross: document.getElementById('hamburger-cross'),
        mobileMenu: document.getElementById('mobile-menu'),
        searchBtn: document.getElementById('searchBtn'),
        searchBtnMobile: document.getElementById('searchBtnMobile'),
        searchCloseBtn: document.getElementById('search-close-btn'),
        searchContainer: document.getElementById('search-container'),
        shoppingBtn: document.getElementById('shoppingbutton'),
        shoppingBtnMobile: document.getElementById('shoppingbuttonMobile'),
        shoppingCart: document.querySelector('.shopping-cart'),
        cartClose: document.querySelectorAll('.shopping-cart-header > i'),
        backToTop: document.getElementById('back-to-top'),
        copyrightYear: document.getElementById('copyrightCurrentYear')
    };

    // Initialize AOS with optimized settings
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                offset: 140,
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                delay: 0,
                throttleDelay: 99,
                disable: window.innerWidth < 768
            });
        }
    }

    // Loader functionality
    function initLoader() {
        if (elements.loader) {
            // Use requestAnimationFrame for smoother animation
            setTimeout(() => {
                requestAnimationFrame(() => {
                    elements.loader.style.opacity = '0';
                    setTimeout(() => {
                        elements.loader.style.display = 'none';
                    }, 500);
                });
            }, 2000); // Reduced from 3000ms to 2000ms for better UX
        }
    }

    // Mobile menu functionality with improved performance
    function initMobileMenu() {
        if (!elements.hamburger || !elements.mobileMenu || !elements.hamburgerCross) return;

        let menuOpen = false;

        function openMenu() {
            menuOpen = true;
            elements.mobileMenu.style.transform = "translateX(0%)";
            document.body.style.overflow = 'hidden';
        }

        function closeMenu() {
            menuOpen = false;
            elements.mobileMenu.style.transform = "translateX(-100%)";
            document.body.style.overflow = '';
        }

        // Use passive event listeners for better scrolling performance
        elements.hamburger.addEventListener('click', openMenu, { passive: true });
        elements.hamburgerCross.addEventListener('click', closeMenu, { passive: true });

        // Improved outside click detection
        document.addEventListener('click', function(event) {
            if (!menuOpen) return;
            
            const isClickInsideMenu = elements.mobileMenu.contains(event.target);
            const isClickOnHamburger = elements.hamburger.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnHamburger) {
                closeMenu();
            }
        }, { passive: true });

        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && menuOpen) {
                closeMenu();
            }
        }, { passive: true });
    }

    // Search functionality with improved animations
    function initSearch() {
        if (!elements.searchContainer) return;

        let searchOpen = false;

        function openSearch(event) {
            if (event) event.preventDefault();
            searchOpen = true;
            elements.searchContainer.classList.remove("d-none");
            requestAnimationFrame(() => {
                elements.searchContainer.classList.add("show");
                // Focus on input after animation starts
                setTimeout(() => {
                    const searchInput = elements.searchContainer.querySelector('input');
                    if (searchInput) searchInput.focus();
                }, 100);
            });
        }

        function closeSearch() {
            searchOpen = false;
            elements.searchContainer.classList.remove("show");
            setTimeout(() => {
                elements.searchContainer.classList.add("d-none");
            }, 300);
        }

        // Event listeners with passive option
        if (elements.searchBtn) {
            elements.searchBtn.addEventListener('click', openSearch, { passive: false });
        }
        if (elements.searchBtnMobile) {
            elements.searchBtnMobile.addEventListener('click', openSearch, { passive: false });
        }
        if (elements.searchCloseBtn) {
            elements.searchCloseBtn.addEventListener('click', closeSearch, { passive: true });
        }

        // Close search on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && searchOpen) {
                closeSearch();
            }
        }, { passive: true });
    }

    // Header scroll behavior with throttling
    function initHeaderScroll() {
        if (!elements.header || !elements.headerClass) return;

        let scrolled = false;

        function checkScroll() {
            const scrollY = window.pageYOffset;
            
            if (scrollY > 10 && !scrolled) {
                elements.header.classList.add('scrolled');
                elements.headerClass.classList.remove('my-3');
                elements.headerClass.classList.add('my-2');
                scrolled = true;
            } else if (scrollY <= 10 && scrolled) {
                elements.header.classList.remove('scrolled');
                elements.headerClass.classList.add('my-3');
                elements.headerClass.classList.remove('my-2');
                scrolled = false;
            }
        }

        // Throttled scroll handler
        function handleScroll() {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(() => {
                    checkScroll();
                    scrollTimeout = null;
                }, 10);
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        checkScroll(); // Initial check
    }

    // Shopping cart functionality
    function initShoppingCart() {
        if (!elements.shoppingCart) return;

        let cartOpen = false;

        function openCart(event) {
            if (event) event.preventDefault();
            cartOpen = true;
            elements.shoppingCart.style.right = "0";
            document.body.style.overflow = 'hidden';
        }

        function closeCart(event) {
            if (event) event.preventDefault();
            cartOpen = false;
            elements.shoppingCart.style.right = "-100vw";
            document.body.style.overflow = '';
        }

        if (elements.shoppingBtn) {
            elements.shoppingBtn.addEventListener('click', openCart, { passive: false });
        }
        if (elements.shoppingBtnMobile) {
            elements.shoppingBtnMobile.addEventListener('click', openCart, { passive: false });
        }

        // Close cart events
        elements.cartClose.forEach(btn => {
            btn.addEventListener('click', closeCart, { passive: false });
        });

        // Close cart on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && cartOpen) {
                closeCart();
            }
        }, { passive: true });

        // Initialize cart counter functionality
        initCartCounter();
    }

    // Shopping cart counter functionality
    function initCartCounter() {
        const minusButtons = document.querySelectorAll('.shopping-cart-counter .fa-minus');
        const plusButtons = document.querySelectorAll('.shopping-cart-counter .fa-plus');

        function updateCartTotal() {
            let total = 0;
            document.querySelectorAll('.shopping-cart-item').forEach(item => {
                const quantity = parseInt(item.querySelector('.shopping-cart-counter span').textContent);
                const priceText = item.querySelector('.item-price p').textContent;
                const price = parseFloat(priceText.replace('$', '').trim());
                total += quantity * price;
            });
            
            const totalElement = document.querySelector('.footet-total-price');
            if (totalElement) {
                totalElement.textContent = '$ ' + total.toFixed(1);
            }
        }

        minusButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const span = this.nextElementSibling;
                let count = parseInt(span.textContent);
                if (count > 1) {
                    span.textContent = count - 1;
                    updateCartTotal();
                }
            });
        });

        plusButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const span = this.previousElementSibling;
                let count = parseInt(span.textContent);
                span.textContent = count + 1;
                updateCartTotal();
            });
        });
    }

    // Slider initialization with performance optimizations
    function initSliders() {
        if (typeof $ === 'undefined' || !$.fn.slick) {
            console.warn('Slick slider not loaded');
            return;
        }

        // Our Menu Slider
        $('#our-menus').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: true,
            speed: 300,
            asNavFor: '.slider-indicators-wrapper',
            draggable: false,
            swipe: false,
            adaptiveHeight: true,
            lazyLoad: 'ondemand'
        });

        // Navigation Slider for Our Menu
        $('.slider-indicators-wrapper').slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            asNavFor: '#our-menus',
            dots: false,
            arrows: true,
            focusOnSelect: true,
            draggable: false,
            swipe: false,
            prevArrow: '<button class="slide-arrow prev-arrow" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>',
            nextArrow: '<button class="slide-arrow next-arrow" aria-label="Next"><i class="fas fa-chevron-right"></i></button>',
            responsive: [
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 5,
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 3,
                        arrows: true,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 2,
                        arrows: true,
                    }
                }
            ]
        });

        // Custom animation for Our Menu slider
        $('#our-menus').on('beforeChange', function(event, slick, currentSlide, nextSlide) {
            const $nextSlide = $(slick.$slides[nextSlide]);
            const $currentSlide = $(slick.$slides[currentSlide]);

            // Use CSS transforms for better performance
            $nextSlide.css({
                'transform': 'translateY(10%)',
                'opacity': 0,
            });

            requestAnimationFrame(() => {
                $nextSlide.css({
                    'transform': 'translateY(0)',
                    'opacity': 1,
                    'transition': 'transform 0.3s ease-in-out, opacity 0.3s ease-in-out'
                });
            });
        });

        // Testimonials Slider
        $('.testimonials .slider-content').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: false,
            speed: 300,
            asNavFor: '.testimonials .slider-nav',
            draggable: true,
            swipe: true,
            adaptiveHeight: true
        });

        // Navigation Slider for Testimonials
        $('.testimonials .slider-nav').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            asNavFor: '.testimonials .slider-content',
            dots: false,
            focusOnSelect: true,
            centerMode: true,
            centerPadding: '0px',
            draggable: true,
            swipe: true,
            arrows: false,
            infinite: true,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                    }
                }
            ]
        });

        // Our Chefs Slider
        $('.our-chefs .our-chef-slider-wrapper').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            focusOnSelect: true,
            centerMode: true,
            centerPadding: '0px',
            fade: false,
            speed: 300,
            draggable: false,
            swipe: false,
            prevArrow: '<button class="slide-arrow prev-arrow" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>',
            nextArrow: '<button class="slide-arrow next-arrow" aria-label="Next"><i class="fas fa-chevron-right"></i></button>',
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                    }
                }
            ]
        });

        // Initialize other sliders only if they exist
        initAdditionalSliders();
    }

    // Initialize additional sliders with existence checks
    function initAdditionalSliders() {
        // Story Slider
        if ($('.story-content').length) {
            $('.story-content').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                fade: false,
                speed: 300,
                asNavFor: '.story-indicators .row',
                draggable: true,
                swipe: true,
            });

            $('.story-indicators > .row').slick({
                slidesToShow: 6,
                slidesToScroll: 1,
                asNavFor: '.story-content',
                dots: false,
                focusOnSelect: true,
                centerPadding: '0px',
                draggable: true,
                swipe: true,
                arrows: false,
                infinite: true,
                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 2,
                        }
                    }
                ]
            });
        }

        // Partner Slider
        if ($('.partner-slider').length) {
            $('.partner-slider').slick({
                slidesToShow: 6,
                slidesToScroll: 1,
                arrows: false,
                autoplay: true,
                autoplaySpeed: 3000,
                speed: 300,
                draggable: true,
                swipe: true,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                            slidesToShow: 4,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3,
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 2,
                        }
                    }
                ]
            });
        }

        // Chef Choice Slider
        if ($('.chef-choise-slider').length) {
            $('.chef-choise-slider').slick({
                slidesToShow: 3,
                vertical: true,
                slidesToScroll: 1,
                arrows: false,
                fade: false,
                speed: 300,
                draggable: true,
                swipe: true,
                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 2,
                            vertical: false,
                        }
                    }
                ]
            });

            // Add click events for the chevron icons
            $('.chef-choise-icons .fa-chevron-up').on('click', function() {
                $('.chef-choise-slider').slick('slickPrev');
            });

            $('.chef-choise-icons .fa-chevron-down').on('click', function() {
                $('.chef-choise-slider').slick('slickNext');
            });
        }
    }

    // Back to top functionality
    function initBackToTop() {
        if (!elements.backToTop) return;

        function toggleBackToTop() {
            if (window.pageYOffset > 300) {
                elements.backToTop.classList.add('visible');
            } else {
                elements.backToTop.classList.remove('visible');
            }
        }

        function scrollToTop(event) {
            if (event) event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Throttled scroll handler
        function handleScroll() {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(() => {
                    toggleBackToTop();
                    scrollTimeout = null;
                }, 100);
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        elements.backToTop.addEventListener('click', scrollToTop, { passive: false });
        
        toggleBackToTop(); // Initial check
    }

    // Update copyright year
    function updateCopyright() {
        if (elements.copyrightYear) {
            elements.copyrightYear.textContent = new Date().getFullYear();
        }
    }

    // Performance optimizations
    function initPerformance() {
        // Use passive event listeners for touch events
        const passiveOptions = { passive: true };
        
        document.addEventListener('touchstart', function() {}, passiveOptions);
        document.addEventListener('touchmove', function() {}, passiveOptions);
        
        // Preload critical images
        preloadCriticalImages();
    }

    // Preload critical images
    function preloadCriticalImages() {
        const criticalImages = [
            './assets/images/banner-img.png',
            './assets/images/about-1.jpg',
            './assets/images/about-2.jpg'
        ];
        
        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // Handle resize events with throttling
    function initResizeHandler() {
        function handleResize() {
            if (!resizeTimeout) {
                resizeTimeout = setTimeout(() => {
                    // Reinitialize AOS on resize for mobile devices
                    if (typeof AOS !== 'undefined') {
                        AOS.refresh();
                    }
                    resizeTimeout = null;
                }, 250);
            }
        }

        window.addEventListener('resize', handleResize, { passive: true });
    }

    // Initialize all components
    function init() {
        initAOS();
        initLoader();
        initMobileMenu();
        initSearch();
        initHeaderScroll();
        initShoppingCart();
        initSliders();
        initBackToTop();
        updateCopyright();
        initPerformance();
        initResizeHandler();
        
        console.log('Restaurant website optimized and loaded successfully');
    }

    // Start initialization
    init();
});