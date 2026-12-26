(function (r) { r.classList.add('js'); try { var c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return; var x = g.getExtension('WEBGL_lose_context'); x && x.loseContext(); r.classList.add('gl'); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) r.classList.add('anima'); } catch (e) {} })(document.documentElement);
(function (d, r) {
  var CLAVE = 'abel-locale', PUNTO = 'abel-punto', l = null, GUION = {"en":"/inicio/pagina.en.js?v=b3ce1c4811","es":"/inicio/pagina.es.js?v=41d9c58701"};
  try { l = localStorage.getItem(CLAVE); } catch (e) {}
  if (l !== 'en' && l !== 'es') l = /^es\b/i.test(navigator.language || '') ? 'es' : 'en';
  r.lang = l; if (l !== 'en') r.classList.add('otro');
  var movio = false, punto = null; try { punto = sessionStorage.getItem(PUNTO); sessionStorage.removeItem(PUNTO); } catch (e) {}
  function guarda() {
    var ps = d.querySelectorAll('[data-parte]'), i, c, n = '', f = scrollY / Math.max(1, r.scrollHeight - innerHeight);
    for (i = 0; i < ps.length; i++) { c = ps[i].getBoundingClientRect(); if (c.top <= 1 && c.bottom > 1 && c.height > 0) { n = ps[i].dataset.parte; f = -c.top / c.height; } }
    return n + '|' + f;
  }
  function vuelve() {
    if (punto === null || movio) return; try { history.scrollRestoration = 'manual'; } catch (e) {}
    var q = punto.split('|'), el = q[0] && d.querySelector('[data-parte="' + q[0] + '"]'), c = el && el.getBoundingClientRect();
    scrollTo(0, c ? c.top + scrollY + q[1] * c.height : q[1] * Math.max(1, r.scrollHeight - innerHeight));
  }
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (k) { addEventListener(k, function () { movio = true; }, { passive: true }); });
  function arranca() {
    try {
      var t = d.getElementById('es');
      if (l === 'es' && t) {
        var a = d.createRange(); a.setStart(d.body, 0); a.setEndBefore(t); a.deleteContents(); d.body.insertBefore(t.content, t);
        if (t.dataset.titulo) d.title = t.dataset.titulo;
        var m = d.querySelector('meta[name="description"]'); if (m && t.dataset.descripcion) m.content = t.dataset.descripcion;
      }
    } catch (e) {}
    r.classList.remove('otro'); vuelve();
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.idioma'); if (!b) return;
      try { localStorage.setItem(CLAVE, b.dataset.a); sessionStorage.setItem(PUNTO, guarda()); } catch (x) {}
      location.reload();
    });
    var s = d.createElement('script'); s.src = GUION[l]; d.body.appendChild(s);
    addEventListener('load', function () {
      vuelve(); setTimeout(vuelve, 400); setTimeout(vuelve, 1500);
      window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', 'G-4MHXGWPL5S');
      var g = d.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=G-4MHXGWPL5S'; d.head.appendChild(g);
    });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arranca); else arranca();
})(document, document.documentElement);
