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
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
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
