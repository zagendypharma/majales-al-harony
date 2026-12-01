(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');

  function syncToggle() {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0B1210' : '#F6F1E6');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var design = root.getAttribute('data-design') || '2';
      var dark = root.getAttribute('data-theme') === 'dark';
      try {
        if (design === '2' && dark) {
          localStorage.setItem('harouni-design', '1');
          localStorage.setItem('harouni-theme', 'light');
          location.reload();
          return;
        }
        if (design === '1' && !dark) {
          localStorage.setItem('harouni-design', '2');
          localStorage.setItem('harouni-theme', 'dark');
          location.reload();
          return;
        }
      } catch (e) {}
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('harouni-theme', next); } catch (e) {}
      syncToggle();
    });
  }
  syncToggle();

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
      menuBtn.querySelector('.icon-open').style.display = open ? 'none' : '';
      menuBtn.querySelector('.icon-close').style.display = open ? 'block' : 'none';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.querySelector('.icon-open').style.display = '';
        menuBtn.querySelector('.icon-close').style.display = 'none';
      }
    });
  }
})();

(function () {
  var wrap = document.getElementById('designSwitch');
  if (!wrap) return;
  var btn = document.getElementById('designBtn');
  var menu = document.getElementById('designMenu');
  var cur = document.documentElement.getAttribute('data-design') || '2';
  menu.querySelectorAll('button').forEach(function (b) {
    if (b.getAttribute('data-design') === cur) b.setAttribute('aria-current', 'true');
    b.addEventListener('click', function () {
      try { var nd = b.getAttribute('data-design'); localStorage.setItem('harouni-design', nd); localStorage.setItem('harouni-theme', nd === '2' ? 'dark' : 'light'); } catch (e) {}
      location.reload();
    });
  });
  function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
