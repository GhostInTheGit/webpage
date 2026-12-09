/*
 * theme-init.js: runs before the page is painted (classic script in <head>).
 * 1. Applies the saved theme (and a collapsed sidebar), so nothing flashes on load.
 * 2. Hides the app until translations are applied (class removed by main.js);
 *    a 3-second safety timer shows the page even if a script fails.
 * It is the only file besides storage.js that touches localStorage.
 */
(function () {
  var root = document.documentElement;
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
    if (localStorage.getItem('sidebar') === 'collapsed') root.classList.add('sidebar-collapsed');
  } catch (e) { /* storage blocked: follow the system theme */ }
  root.classList.add('js', 'i18n-pending');
  setTimeout(function () { root.classList.remove('i18n-pending'); }, 3000);
})();
