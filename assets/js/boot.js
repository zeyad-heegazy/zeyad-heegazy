/* boot.js — runs in <head> before first paint.
   Marks JS as available and restores the saved language direction
   so Arabic visitors don't see the page flip from LTR to RTL. */
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('portfolio-lang');
    if (saved === 'ar' || saved === 'en') {
      root.lang = saved;
      root.dir = saved === 'ar' ? 'rtl' : 'ltr';
    }
  } catch (e) { /* storage blocked — ignore */ }
})();
