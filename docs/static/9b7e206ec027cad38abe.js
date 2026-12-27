$(document).ready(function () {
    'use strict';

    // show/hide mobile menu (mobile)
    $('.main-header__hamburger').on('click', function () {
        $('html').toggleClass('show-main-nav');
        $('.main-nav__item').removeClass('main-nav__item--open');
        $('.main-nav__dropdown').slideUp(300);
    });

    $('.drawer-backdrop, .main-header__menu-close').on('click', function () {
        $('html').removeClass('show-main-nav');
        $('.main-nav__item').removeClass('main-nav__item--open');
        $('.main-nav__dropdown').slideUp(300);
    });

    // main header menu - level 2 open/close (mobile)
    if (document.documentElement.clientWidth <= 1290) {
        $('.main-nav__caret').on('click', function (e) {
            e.preventDefault();

            let mainNavItem = $(this).closest('.main-nav__item');
            mainNavItem.find('.main-nav__dropdown').slideToggle(300);
            mainNavItem.toggleClass('main-nav__item--open');
        });

        $('.main-nav__caret-level-2').on('click', function (e) {
            e.preventDefault();

            let mainNavItem = $(this).closest('.main-nav__item-level-2');
            mainNavItem.find('.main-nav__dropdown-level-3').slideToggle(300);
            mainNavItem.toggleClass('main-nav__item-level-2--open');
        });
    }

    // shop-menu index >> shop menu accordion (mobile)
    if (document.documentElement.clientWidth <= 1290) {
        $('.shop-menu--index').removeClass('shop-menu--index').addClass('shop-menu--accordion');
    }

    // shop-menu - level 2 open/close
    $('.shop-menu--accordion .shop-menu__caret').on('click', function () {
        let shopMenuItem = $(this).closest('.shop-menu__item');

        shopMenuItem.find('.shop-menu__level-2').slideToggle(300);
        shopMenuItem.toggleClass('shop-menu__item--open');
    });

    // offer-slider
    $('.offer-slider').slick({
        dots: true,
        arrows: false,
        infinite: true,
        fade: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true,
        autoplay: true,
        autoplaySpeed: 3500,
        pauseOnFocus: false,
        pauseOnHover: false
    });

    // stock-slider
    $('.stock-slider__box').slick({
        dots: false,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        pauseOnFocus: false,
        pauseOnHover: false,
        prevArrow: '<button class="stock-slider__arrow stock-slider__arrow_prev" type="button"><span class="visually-hidden">Назад</span></button>',
        nextArrow: '<button class="stock-slider__arrow stock-slider__arrow_next" type="button"><span class="visually-hidden">Вперед</span></button>',
        responsive: [
            {
                breakpoint: 1291,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    });

    // The enhanced product gallery already owns a working thumbnail rail.
    // Keep the linked Slick instance for color variants and every legacy layout.
    var sides = $('.gallery-side');
    var galleries = $('.gallery');
    var side = sides[0];
    var host = side && side.parentElement;
    var singleRail = false;
    if (sides.length === 1 && galleries.length === 1 && host && galleries[0].parentElement === host &&
        host.matches('#main-content [data-ks-product-gallery][data-ks-thumb-rail-ready]') &&
        side.getAttribute('aria-hidden') === 'true' &&
        !document.querySelector('.group__color, .prod_color, .button_color')) {
        var rail = host.querySelector('.ks-pdp-thumb-rail');
        var style = window.getComputedStyle(side);
        singleRail = !!(rail && rail.clientWidth && rail.querySelector('[data-ks-gallery-thumb][aria-current="true"]') &&
            rail.children.length === galleries[0].querySelectorAll('[data-ks-gallery-slide]').length &&
            (style.display === 'none' || style.visibility === 'hidden'));
    }
    if (!singleRail) sides.slick({
        dots: false,
        vertical: true,
        verticalSwiping: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        asNavFor: '.gallery',
        pauseOnFocus: false,
        pauseOnHover: false,
        focusOnSelect: true,
        prevArrow: '<button class="gallery-side__arrow gallery-side__arrow_prev" type="button"><span class="visually-hidden">Назад</span></button>',
        nextArrow: '<button class="gallery-side__arrow gallery-side__arrow_next" type="button"><span class="visually-hidden">Вперед</span></button>',
        responsive: [
            {
                breakpoint: 768,
                settings: {

                }
            }
        ]
    });

    // gallery
    galleries.slick({
        dots: false,
        arrows: false,
        fade: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        asNavFor: singleRail ? null : '.gallery-side',
        pauseOnFocus: false,
        pauseOnHover: false,
        responsive: [
            {
                breakpoint: 769,
                settings: {
                    dots: true,
                }
            }
        ]
    });

    // additional-goods__slider
    $('.additional-goods__slider').slick({
        dots: false,
        slidesToShow: 4,
        slidesToScroll: 1,
        pauseOnFocus: false,
        pauseOnHover: false,
        prevArrow: '<button class="additional-goods__arrow additional-goods__arrow_prev" type="button"><span class="visually-hidden">Назад</span></button>',
        nextArrow: '<button class="additional-goods__arrow additional-goods__arrow_next" type="button"><span class="visually-hidden">Вперед</span></button>',
        responsive: [
            {
                breakpoint: 1291,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 993,
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 769,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

    // nice number
    $('input[type="number"]').not('[data-ks-pdp-quantity] input').niceNumber({
        autoSize: false,
        buttonDecrement: '–',
        buttonIncrement: "+",
        buttonPosition: 'right'
    });

    // quick view
    $('.product-item__modal-link').on('click', function (e) {
        e.preventDefault();
        $(this).closest('.product-item').find('.quick-view').arcticmodal();
    });

    // product-tabs
    $('.product-tabs').tabs({
        active: 0
    });

    // product — color switching
    $('.group__color').on('click', function () {
        //let selectedColorUrl = $(this).attr('data-img');

        //$('.gallery .slick-active img').attr('src', selectedColorUrl);


let previd = '#oop' + $(this).attr('data-id');

var listItem = $('div.gallery div.gallery__item img'+previd);

//alert('Index: !!!' + listItem + '!!! ' + $('div.gallery div.gallery__item img').index(listItem));

$('.gallery-side').slick('slickGoTo',  $('div.gallery div.gallery__item img').index(listItem));


    });

    // masked input
    $('input[type="tel"]').mask('+7 (999) 999-99-99');

}); // end ready
