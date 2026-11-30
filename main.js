(function () {
  var header = document.querySelector("[data-header]");
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var dropdown = document.querySelector("[data-dropdown]");
  var dropdownToggle = document.querySelector("[data-dropdown-toggle]");

  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("nav-lock", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function setDropdown(open) {
    dropdown.classList.toggle("is-open", open);
    dropdownToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", function () {
    var open = !header.classList.contains("menu-open");
    setMenu(open);
    if (!open) setDropdown(false);
  });

  dropdownToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    setDropdown(!dropdown.classList.contains("is-open"));
  });

  document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) setDropdown(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    setDropdown(false);
    setMenu(false);
    menuToggle.focus();
  });

  dropdown.addEventListener("focusout", function (event) {
    if (!dropdown.contains(event.relatedTarget)) setDropdown(false);
  });

  var typed = document.querySelector("[data-typewriter]");
  if (!typed) return;

  var text = typed.getAttribute("data-text") || "";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    typed.textContent = text;
    return;
  }

  var index = 0;
  window.setTimeout(function tick() {
    index += 1;
    typed.textContent = text.slice(0, index);
    if (index < text.length) window.setTimeout(tick, 42);
  }, 280);
})();
