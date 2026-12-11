(function () {
  var base = 'https://cezar.lightsourcedev.com';
  var langs = (navigator.languages || [navigator.language || '']).join(',').toLowerCase();
  var locale = /(^|,)pt/.test(langs) ? 'pt' : 'en';
  var path = location.pathname.toLowerCase();
  var resume = /resume|curriculo|\/cv\/|\.pdf$/.test(path);
  location.replace(base + '/' + locale + '/' + (resume ? 'curriculo/' : ''));
})();
