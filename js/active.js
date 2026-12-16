(function ($) {
    'use strict';

    var browserWindow = $(window);

    // :: 1.0 Preloader — hide as soon as the DOM is ready.
    // Do NOT wait for window "load" (every image/video). Gallery pages
    // have hundreds of MB of assets; waiting made the spinner hang forever.
    function hidePreloader() {
        var $preloader = $('.preloader');
        if (!$preloader.length) {
            return;
        }
        $preloader.fadeOut('fast', function () {
            $(this).remove();
        });
    }
    $(hidePreloader);
    setTimeout(hidePreloader, 1200);

    // :: 2.0 Nav Active Code
    // Keep Racing Speed available in pages that still carry the older static menu.
    $('.classynav .dropdown a[href="apps.html"]').each(function () {
        var item = $(this).closest('li');
        if (this.textContent.trim() === 'Apps Online' && !item.siblings().find('a[href="racing-speed.html"]').length) {
            item.after('<li><a href="racing-speed.html">Racing Speed</a></li>');
        }
    });
    // Keep the Algorithms submenu consistent on pages with older navigation.
    $('.classynav .dropdown a[href="racing-speed.html"]').each(function () {
        var item = $(this).closest('li');
        item.parent().addClass('algorithms-dropdown');
        if (!item.siblings().find('a[href="chronicles.html"]').length) {
            item.after('<li><a href="chronicles.html">Chronicles Games</a></li>');
        }
    });
    if ($.fn.classyNav) {
        $('#oneMusicNav').classyNav();
    }

    // Each category destination is also a link inside its dropdown. The
    // heading opens the list, including on wide touch screens and keyboards.
    var categories = $('#oneMusicNav .classynav > ul > li.cn-dropdown-item');
    var mobileNav = window.matchMedia('(max-width: 991px)');
    function setCategory(item, open) {
        item.toggleClass('menu-expanded', open).removeClass('menu-dismissed');
        item.children('a').attr('aria-expanded', String(open));
    }
    function closeCategories() {
        setCategory(categories, false);
    }
    categories.each(function () {
        var item = $(this);
        var label = item.children('a').attr({role: 'button', 'aria-expanded': 'false'});
        var trigger = item.children('.dd-trigger');
        trigger.on('click', function () {
            label.attr('aria-expanded', String(item.hasClass('active')));
        });
        label.on('click', function (event) {
            event.preventDefault();
            if (mobileNav.matches) {
                trigger.trigger('click');
                return;
            }
            var open = !item.hasClass('menu-expanded');
            closeCategories();
            setCategory(item, open);
            item.toggleClass('menu-dismissed', !open);
        }).on('keydown', function (event) {
            if (event.key === ' ') {
                event.preventDefault();
                if (!event.repeat) label.trigger('click');
            }
        });
        item.on('keydown', function (event) {
            if (event.key !== 'Escape') return;
            if (mobileNav.matches) {
                if (item.hasClass('active')) trigger.trigger('click');
            } else {
                setCategory(item, false);
                item.addClass('menu-dismissed');
            }
            label[0].focus();
        }).on('mouseenter', function () {
            if (mobileNav.matches) return;
            setCategory(categories.not(item), false);
            item.removeClass('menu-dismissed');
            label.attr('aria-expanded', 'true');
        }).on('mouseleave', function () {
            if (!mobileNav.matches) setCategory(item, false);
        }).on('focusout', function (event) {
            if (!mobileNav.matches && !this.contains(event.relatedTarget)) setCategory(item, false);
        });
    });
    $(document).on('click', function (event) {
        if (!mobileNav.matches && !$(event.target).closest('.cn-dropdown-item').length) closeCategories();
    });
    mobileNav.addEventListener('change', function () {
        closeCategories();
        categories.removeClass('active').children('.dropdown').stop(true, true).css('display', '');
    });

    // :: 3.0 Sliders Active Code
    if ($.fn.owlCarousel) {
        var welcomeSlide = $('.hero-slides');
        var testimonials = $('.testimonials-slide');
        var albumSlides = $('.albums-slideshow');

        welcomeSlide.owlCarousel({
            items: 1,
            margin: 0,
            loop: true,
            nav: false,
            dots: false,
            autoplay: true,
            autoplayTimeout: 7000,
            smartSpeed: 1000,
            animateIn: 'fadeIn',
            animateOut: 'fadeOut'
        });

        welcomeSlide.on('translate.owl.carousel', function () {
            var slideLayer = $("[data-animation]");
            slideLayer.each(function () {
                var anim_name = $(this).data('animation');
                $(this).removeClass('animated ' + anim_name).css('opacity', '0');
            });
        });

        welcomeSlide.on('translated.owl.carousel', function () {
            var slideLayer = welcomeSlide.find('.owl-item.active').find("[data-animation]");
            slideLayer.each(function () {
                var anim_name = $(this).data('animation');
                $(this).addClass('animated ' + anim_name).css('opacity', '1');
            });
        });

        $("[data-delay]").each(function () {
            var anim_del = $(this).data('delay');
            $(this).css('animation-delay', anim_del);
        });

        $("[data-duration]").each(function () {
            var anim_dur = $(this).data('duration');
            $(this).css('animation-duration', anim_dur);
        });

        testimonials.owlCarousel({
            items: 1,
            margin: 0,
            loop: true,
            dots: false,
            autoplay: true
        });

        albumSlides.owlCarousel({
            items: 5,
            margin: 30,
            loop: true,
            nav: true,
            navText: ['<i class="fa fa-angle-double-left"></i>', '<i class="fa fa-angle-double-right"></i>'],
            dots: false,
            autoplay: true,
            autoplayTimeout: 5000,
            smartSpeed: 750,
            responsive: {
                0: {
                    items: 1
                },
                480: {
                    items: 2
                },
                768: {
                    items: 3
                },
                992: {
                    items: 4
                },
                1200: {
                    items: 5
                }
            }
        });

        // These carousels have no reason to keep timers and transitions alive offscreen.
        var idleCarousels = testimonials.add(albumSlides);
        if (idleCarousels.length && window.IntersectionObserver) {
            var carouselVisibility = new Map();
            var carouselPageActive = true;
            var carouselReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
            function syncIdleCarousels() {
                var allowMotion = carouselPageActive && !document.hidden && !carouselReduced.matches &&
                    !document.documentElement.classList.contains('motion-off');
                idleCarousels.each(function () {
                    $(this).trigger(allowMotion && carouselVisibility.get(this) ? 'play.owl.autoplay' : 'stop.owl.autoplay');
                });
            }
            var carouselObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) { carouselVisibility.set(entry.target, entry.isIntersecting); });
                syncIdleCarousels();
            });
            idleCarousels.each(function () { $(this).trigger('stop.owl.autoplay'); carouselObserver.observe(this); });
            document.addEventListener('visibilitychange', syncIdleCarousels);
            carouselReduced.addEventListener('change', syncIdleCarousels);
            new MutationObserver(syncIdleCarousels).observe(document.documentElement, {attributes:true, attributeFilter:['class']});
            window.addEventListener('pagehide', function () { carouselPageActive = false; syncIdleCarousels(); });
            window.addEventListener('pageshow', function () { carouselPageActive = true; syncIdleCarousels(); });
        }
    }

    // :: 4.0 Masonary Gallery Active Code
    // Must wait until images have dimensions — otherwise Isotope stacks items wrong.
    if ($.fn.imagesLoaded) {
        var galleryReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        $('.oneMusic-albums').imagesLoaded(function () {
            // filter items on button click
            $('.catagory-menu').on('click', 'a', function () {
                var filterValue = $(this).attr('data-filter');
                var reduceMotion = galleryReducedMotion.matches ||
                    document.documentElement.classList.contains('motion-off');
                // Isotope must hide items immediately when motion styles suppress its transitions.
                $grid.isotope({
                    filter: filterValue,
                    transitionDuration: reduceMotion ? 0 : '0.4s'
                });
            });
            // init Isotope
            var $grid = $('.oneMusic-albums').isotope({
                itemSelector: '.single-album-item',
                percentPosition: true,
                masonry: {
                    columnWidth: '.single-album-item'
                }
            });
        });
    }

    // :: 5.0 Video Active Code
    if ($.fn.magnificPopup) {
        $('.video--play--btn').magnificPopup({
            disableOn: 0,
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: true,
            fixedContentPos: false
        });
    }

    // :: 6.0 ScrollUp Active Code
    if ($.fn.scrollUp) {
        browserWindow.scrollUp({
            scrollSpeed: 1500,
            scrollText: '<i class="fa fa-angle-up"></i>'
        });
    }

    // :: 7.0 CounterUp Active Code
    if ($.fn.counterUp) {
        $('.counter').counterUp({
            delay: 10,
            time: 2000
        });
    }

    // :: 8.0 Sticky Active Code
    if ($.fn.sticky) {
        $(".oneMusic-main-menu").sticky({
            topSpacing: 0
        });
    }

    // :: 9.0 Progress Bar Active Code
    if ($.fn.circleProgress) {
        $('#circle').circleProgress({
            size: 160,
            emptyFill: "rgba(0, 0, 0, .0)",
            fill: '#000000',
            thickness: '3',
            reverse: true
        });
        $('#circle2').circleProgress({
            size: 160,
            emptyFill: "rgba(0, 0, 0, .0)",
            fill: '#000000',
            thickness: '3',
            reverse: true
        });
        $('#circle3').circleProgress({
            size: 160,
            emptyFill: "rgba(0, 0, 0, .0)",
            fill: '#000000',
            thickness: '3',
            reverse: true
        });
        $('#circle4').circleProgress({
            size: 160,
            emptyFill: "rgba(0, 0, 0, .0)",
            fill: '#000000',
            thickness: '3',
            reverse: true
        });
    }

    // :: 10.0 audioPlayer Active Code
    if ($.fn.audioPlayer) {
        $('audio').audioPlayer();
    }

    // :: 11.0 Tooltip Active Code
    if ($.fn.tooltip) {
        $('[data-toggle="tooltip"]').tooltip()
    }

    // :: 12.0 prevent default a click
    $('a[href="#"]').on('click', function ($) {
        $.preventDefault();
    });

    // :: 13.0 wow Active Code
    if (browserWindow.width() > 767) {
        new WOW().init();
    }
    
    // :: 14.0 Gallery Menu Active Code
    $('.catagory-menu a').on('click', function () {
        $('.catagory-menu a').removeClass('active');
        $(this).addClass('active');
    })

})(jQuery);
