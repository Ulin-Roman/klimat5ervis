(function ($) {
  'use strict';
  if (!$ || !$.fn.slick) return;

  $(function () {
    $('.additional-goods--watched .additional-goods__slider').each(function () {
      var $slider = $(this);
      if (!$slider.hasClass('slick-initialized')) return;
      var root = this;
      var prior = new WeakMap();
      function syncFocus() {
        root.querySelectorAll('.slick-slide').forEach(function (slide) {
          var hidden = slide.getAttribute('aria-hidden') === 'true';
          if (hidden && !slide.hasAttribute('inert')) slide.setAttribute('inert', '');
          if (!hidden && slide.hasAttribute('inert')) slide.removeAttribute('inert');
          slide.querySelectorAll('a[href],button,input,select,textarea,[tabindex]').forEach(function (el) {
            if (hidden && el.tabIndex >= 0) {
              if (!prior.has(el)) prior.set(el, el.getAttribute('tabindex'));
              el.setAttribute('tabindex', '-1');
            } else if (!hidden && prior.has(el)) {
              var value = prior.get(el); prior.delete(el);
              if (el.getAttribute('tabindex') === '-1') {
                if (value === null) el.removeAttribute('tabindex');
                else el.setAttribute('tabindex', value);
              }
            }
          });
        });
      }
      $slider.on('init.ksAudit reInit.ksAudit afterChange.ksAudit breakpoint.ksAudit setPosition.ksAudit', syncFocus);
      if (window.MutationObserver) new MutationObserver(syncFocus).observe(root, {subtree:true,childList:true,attributes:true,attributeFilter:['aria-hidden','tabindex']});
      syncFocus();
      if ($slider.closest('.ks-recently-viewed').length) {
        var mq = window.matchMedia('(max-width: 768px)');
        var settings = $.extend({}, $slider.slick('getSlick').originalSettings, {slidesToShow: 6, responsive: [
          {breakpoint: 1200, settings: {slidesToShow: 4}},
          {breakpoint: 993, settings: {slidesToShow: 3}}
        ]});
        var mobileMode = null;
        function switchLayout() {
          var mobile = mq.matches;
          if (mobileMode === mobile) return;
          mobileMode = mobile;
          if (mobile) {
            if ($slider.hasClass('slick-initialized')) {
              var slider = $slider.slick('getSlick');
              window.clearTimeout(slider.windowDelay);
              $slider.slick('unslick');
            }
            root.classList.add('ks-viewed-mobile-grid');
            root.querySelectorAll('.additional-goods__item').forEach(function(item) {
              item.removeAttribute('inert'); item.removeAttribute('aria-hidden');
              item.querySelectorAll('a[href],button,input,select,textarea').forEach(function(el) {
                if (prior.has(el)) { prior.delete(el); }
                if (el.getAttribute('tabindex') === '-1') el.removeAttribute('tabindex');
              });
            });
          } else {
            root.classList.remove('ks-viewed-mobile-grid');
            if ($slider.hasClass('slick-initialized')) $slider.slick('slickSetOption', settings, true);
            else $slider.slick(settings);
            syncFocus();
          }
        }
        switchLayout();
        if (mq.addEventListener) mq.addEventListener('change', switchLayout);
        else if (mq.addListener) mq.addListener(switchLayout);
        return;
      }
      $slider.slick('slickSetOption', {
        slidesToShow: 5,
        responsive: [
          { breakpoint: 1440, settings: { slidesToShow: 4 } },
          { breakpoint: 1291, settings: { slidesToShow: 3 } },
          { breakpoint: 993, settings: { slidesToShow: 2 } },
          { breakpoint: 769, settings: { slidesToShow: 2 } },
          { breakpoint: 360, settings: { slidesToShow: 1 } }
        ]
      }, true);
    });
  });
})(window.jQuery);
