(function () {
  "use strict";

  if (!document.body.classList.contains("rvk-compliance-page")) {
    return;
  }

  var cards = document.querySelectorAll(".rvk-tilt-card");
  if (!cards.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  cards.forEach(function (card) {
    card.addEventListener("mousemove", function (event) {
      var rect = card.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      var rotateY = x * 10;
      var rotateX = y * -10;

      card.style.transform =
        "perspective(700px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-4px)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
})();
