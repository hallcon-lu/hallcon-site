/* Additions for the static version of hall-con.com */
(function () {
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/static\.js.*$/, '') : '/wp-content/themes/hallcon/static/';

  /* ---- language switcher: tap to open on touch screens ---- */
  document.querySelectorAll('.wpml-ls-item-toggle').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      a.parentNode.classList.toggle('hc-open');
    });
  });

  /* ---- maps (Leaflet + OpenStreetMap) ---- */
  var maps = document.querySelectorAll('.hc-map[data-map]');
  if (maps.length) {
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = base + 'leaflet/leaflet.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = base + 'leaflet/leaflet.js';
    js.onload = function () {
      var icon = L.icon({ iconUrl: base + '../assets/images/marker-map.png', iconSize: [30, 49], iconAnchor: [15, 49], popupAnchor: [0, -45] });
      maps.forEach(function (el) {
        var d = JSON.parse(el.getAttribute('data-map'));
        var map = L.map(el, { scrollWheelZoom: false }).setView([d.lat, d.lng], d.zoom);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
        }).addTo(map);
        (d.markers || []).forEach(function (m) {
          var mk = L.marker([m.lat, m.lng], { icon: icon }).addTo(map);
          if (m.label) mk.bindPopup(m.label);
        });
      });
    };
    document.body.appendChild(js);
  }

  /* ---- contact form: send through Web3Forms without leaving the page ---- */
  document.querySelectorAll('form.hc-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type=submit]');
      var ok = form.querySelector('.hc-form-ok');
      var err = form.querySelector('.hc-form-err');
      ok.hidden = true; err.hidden = true;
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = btn.getAttribute('data-sending') || label;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.success) { form.reset(); ok.hidden = false; }
          else { err.hidden = false; }
        })
        .catch(function () { err.hidden = false; })
        .finally(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
