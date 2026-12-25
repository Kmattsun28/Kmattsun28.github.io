// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee", // + 'ee' for trasparency.
  });

  // Keyboard support: Enter/Space opens the zoom, Escape (built in) closes it,
  // and focus returns to the image afterwards.
  document.querySelectorAll("img[data-zoomable]").forEach(function (img) {
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        medium_zoom.open({ target: img });
      }
    });
    img.addEventListener("medium-zoom:closed", function () {
      img.focus();
    });
  });
});
