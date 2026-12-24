/* Small screens: one slim header row with a menu button.
   The menu (and the language buttons) open in a panel under the header.
   The header slides away when scrolling down and comes back when scrolling up.
   Without JavaScript, the menu stays visible as a scrollable row (see styles.css). */
(function () {
  var header = document.querySelector(".site-header");
  var nav = header && header.querySelector(".nav");
  if (!header || !nav) return;
  var row = header.querySelector(".header-row");
  var actions = header.querySelector(".header-actions");
  var langs = header.querySelector(".langs");
  var LABEL = { fr: ["Menu", "Fermer le menu"], en: ["Menu", "Close menu"], ja: ["メニュー", "メニューを閉じる"] };
  function lang() { var l = (document.documentElement.lang || "fr").slice(0, 2); return LABEL[l] ? l : "fr"; }

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "menu-panel");
  btn.innerHTML = '<span class="menu-bars" aria-hidden="true"></span><span class="menu-txt"></span>';
  var txt = btn.querySelector(".menu-txt");

  var panel = document.createElement("div");
  panel.id = "menu-panel";
  panel.className = "menu-panel";
  panel.hidden = true;

  header.classList.add("has-menu");
  actions.appendChild(btn);
  row.appendChild(panel);

  // Below this width the full menu no longer fits on one line (wider in Japanese: longer labels).
  function isMobile() {
    return window.matchMedia(document.documentElement.lang === "ja" ? "(max-width: 1140px)" : "(max-width: 1180px)").matches;
  }
  function label() {
    var open = btn.getAttribute("aria-expanded") === "true";
    txt.textContent = LABEL[lang()][0];
    btn.setAttribute("aria-label", LABEL[lang()][open ? 1 : 0]);
  }
  function place() {
    var mobile = isMobile();
    header.classList.toggle("is-mobile", mobile);
    if (mobile && nav.parentNode !== panel) {
      panel.appendChild(nav);
      if (langs) panel.appendChild(langs);
    } else if (!mobile && nav.parentNode === panel) {
      close();
      row.insertBefore(nav, actions);
      if (langs) actions.insertBefore(langs, actions.firstChild);
    }
    label();
  }
  function open() {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    header.classList.remove("is-hidden");
    label();
  }
  function close() {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    label();
  }

  btn.addEventListener("click", function () {
    if (panel.hidden) { open(); var first = panel.querySelector("a, button"); if (first) first.focus(); }
    else close();
  });
  panel.addEventListener("click", function (e) {
    if (e.target.closest("a")) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) { close(); btn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (!panel.hidden && !header.contains(e.target)) close();
  });
  // Language change (script.js sets <html lang>): update labels and breakpoint.
  new MutationObserver(place).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  window.addEventListener("resize", place);
  place();

  // Hide on scroll down, show on scroll up (mobile only, menu closed).
  var lastY = window.scrollY, ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY, dy = y - lastY;
      if (!isMobile() || !panel.hidden || y < 80) header.classList.remove("is-hidden");
      else if (dy > 6) header.classList.add("is-hidden");
      else if (dy < -6) header.classList.remove("is-hidden");
      if (Math.abs(dy) > 6 || y < 80) lastY = y;
      ticking = false;
    });
  }, { passive: true });
  header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
})();
