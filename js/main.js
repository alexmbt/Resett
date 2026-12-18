document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Keep mobile nav flush under the header, whatever its actual height is
  var header = document.querySelector('.site-header');
  function setHeaderHeight() {
    if (header) document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);

  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setHeaderHeight();
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Leistungen tabs
  var tabbar = document.querySelector('.tabbar');
  if (tabbar) {
    var tabs = tabbar.querySelectorAll('.tab');
    function activateTab(tab) {
      if (!tab || (tab.classList.contains('tab-soon') && !tab.getAttribute('aria-controls'))) return;
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var targetId = tab.getAttribute('aria-controls');
      document.querySelectorAll('.tab-panel').forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activateTab(tab); });
    });
    // Open the right tab if the page was linked with #panel-... or #tab-...
    if (window.location.hash) {
      var hash = window.location.hash.replace('#', '');
      var wanted = document.getElementById('tab-' + hash.replace('panel-', '')) ||
                   document.querySelector('[aria-controls="' + hash + '"]');
      if (wanted) activateTab(wanted);
    }
  }

  // Contact page: remind about manually attaching selected photos
  var fotoInput = document.getElementById('fotos');
  var fotoLabel = document.getElementById('fotos-selected');
  if (fotoInput && fotoLabel) {
    fotoInput.addEventListener('change', function () {
      if (fotoInput.files.length > 0) {
        var names = Array.prototype.map.call(fotoInput.files, function (f) { return f.name; }).join(', ');
        fotoLabel.textContent = 'Ausgewählt: ' + names + ' — bitte gleich im E-Mail-Programm anhängen.';
        fotoLabel.hidden = false;
      } else {
        fotoLabel.hidden = true;
      }
    });
  }
});
