/*
 * RVKS premium header interactions
 * Guarantees dropdown behavior across theme/Bootstrap conflicts.
 */
(function ($) {
  "use strict";

  function closeAll($scope) {
    $scope.find(".nav-item.dropdown.show").removeClass("show");
    $scope.find(".dropdown-menu.show").removeClass("show");
    $scope.find(".nav-item.dropdown > .dropdown-toggle").attr("aria-expanded", "false");
  }

  $(function () {
    var $nav = $(".rvk-premium-navbar");
    if (!$nav.length) return;

    $nav.on("click", ".nav-item.dropdown > .dropdown-toggle", function (event) {
      var $toggle = $(this);
      var $item = $toggle.closest(".nav-item.dropdown");
      var $menu = $item.children(".dropdown-menu");
      var isOpen = $item.hasClass("show");

      event.preventDefault();
      event.stopPropagation();

      closeAll($nav);
      if (!isOpen) {
        $item.addClass("show");
        $menu.addClass("show");
        $toggle.attr("aria-expanded", "true");
      }
    });

    $nav.on("mouseenter", ".navbar-nav > .nav-item.dropdown", function () {
      if (window.matchMedia("(min-width: 980px)").matches) {
        var $item = $(this);
        closeAll($nav);
        $item.addClass("show");
        $item.children(".dropdown-menu").addClass("show");
        $item.children(".dropdown-toggle").attr("aria-expanded", "true");
      }
    });

    $nav.on("mouseleave", ".navbar-nav > .nav-item.dropdown", function () {
      if (window.matchMedia("(min-width: 980px)").matches) {
        var $item = $(this);
        $item.removeClass("show");
        $item.children(".dropdown-menu").removeClass("show");
        $item.children(".dropdown-toggle").attr("aria-expanded", "false");
      }
    });

    $(document).on("click", function (event) {
      if ($(event.target).closest(".rvk-premium-navbar .nav-item.dropdown").length === 0) {
        closeAll($nav);
      }
    });
  });
})(jQuery);
