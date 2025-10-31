var Header = {};
(function ($) {
  "use strict";

  $(function () {
    /* Scroll header handling */
    function fixHeader() {
      const heroHeight = $(".js-header").outerHeight() || window.innerHeight;
      const scroll = $(window).scrollTop();

      $(".js-header").toggleClass("fixed", scroll >= heroHeight);
    }

    fixHeader();

    $(window).on("scroll", function () {
      fixHeader();
    });
    /* Scroll header handling */

    /* Menu SP handling */
    $(".js-toggle-menu").on("click", function () {
      $("body").toggleClass("isOpen");
    });

    $("body").on("click", function (e) {
      if ($(e.target).is(".js-header-sp")) {
        $("body").toggleClass("isOpen");
      }
    });

    /* Show/hidden sub-menu */

    // Create span
    $(".js-header-sp .menu-item-has-children").prepend(
      '<span class="header-sp-arrow js-header-sp-arrow"><i class="fa-solid fa-chevron-down"></i></span>'
    );

    $(".js-header-sp .js-header-sp-arrow").click(function () {
      var $this = $(this);
      var $listChild = $this.parent().find("> ul");
      if ($this.hasClass("show-menu")) {
        $listChild.slideUp();
      } else {
        $listChild.slideDown();
      }
      $this.toggleClass("show-menu");
    });

    $(window)
      .on("resize", function () {
        let $header = $(".js-header-sp");
        let paddingTopBottomWrapper = 32;
        let height =
          $header.find(".wrapper").outerHeight(true) -
          $header.find(".head").outerHeight(true) -
          $header.find(".contact").outerHeight(true) -
          paddingTopBottomWrapper;

        $(".header-sp-wrapper").css("maxHeight", height);
      })
      .trigger("resize");

    // Open Modal Demo
    $(".menu-demo").on("click", function (e) {
      e.preventDefault();
      $("#modalRequestDemo").modal("show");
    });
  });
})(jQuery);
