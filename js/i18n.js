'use strict';

// T(key, first, second): the string for `key`, with %1$s and %2$s filled in.
function T(key, first, second) {
  return window.STRINGS[key]
    .replace('%1$s', function () { return first; })
    .replace('%2$s', function () { return second; });
}

// Fills the fixed text of index.html: data-i18n sets the text, data-i18n-label the accessible name.
(function () {
  document.documentElement.lang = window.STRINGS_LANG || 'en';
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
    el.textContent = T(el.dataset.i18n);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-label]'), function (el) {
    el.setAttribute('aria-label', T(el.dataset.i18nLabel));
  });
})();
