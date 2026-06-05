document.addEventListener('DOMContentLoaded', function () {

  var burger     = document.getElementById('burger');
  var mobileMenu = document.getElementById('mobileMenu');
  if(burger && mobileMenu) {
      burger.addEventListener('click', function () {
        mobileMenu.classList.toggle('open');
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { mobileMenu.classList.remove('open'); });
      });
  }

  var header = document.getElementById('header');
  if(header) {
      window.addEventListener('scroll', function () {
        header.style.boxShadow = window.scrollY > 8
          ? '0 2px 14px rgba(0,0,0,0.13)'
          : '0 1px 6px rgba(0,0,0,0.07)';
      }, { passive: true });
  }
  function makeSlider(trackId, prevId, nextId) {
    var track = document.getElementById(trackId);
    var prev  = document.getElementById(prevId);
    var next  = document.getElementById(nextId);
    if (!track || !prev || !next) return;

    var idx = 0;

    function cardW() {
      var c = track.firstElementChild;
      if (!c) return 260;
      return c.getBoundingClientRect().width + 20; 
    }
    
    function maxIdx() {
      var vw = track.parentElement.getBoundingClientRect().width;
      var totalWidth = track.scrollWidth;
      
      if(totalWidth <= vw) return 0;
      
      var visible = Math.max(1, Math.floor(vw / cardW()));
      return Math.max(0, track.children.length - visible);
    }
    
    function updateState() {
        track.style.transform = 'translateX(-' + (idx * cardW()) + 'px)';
        
        if(idx === 0) { prev.classList.remove('active'); } else { prev.classList.add('active'); }
        if(idx >= maxIdx()) { next.classList.remove('active'); } else { next.classList.add('active'); }
    }

    next.addEventListener('click', function () { idx = Math.min(idx + 1, maxIdx()); updateState(); });
    prev.addEventListener('click', function () { idx = Math.max(idx - 1, 0); updateState(); });
    
    window.addEventListener('resize', function(){
        idx = 0; 
        updateState();
    });
    
    setTimeout(updateState, 100); 
  }

  makeSlider('reviewsTrack', 'revPrev', 'revNext');
  makeSlider('certsTrack',   'certPrev', 'certNext');

  /* -- CTA FORM -- */
  var ctaBtn = document.getElementById('ctaSubmit');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', function () {
      var name  = document.getElementById('ctaName');
      var phone = document.getElementById('ctaPhone');
      var ok    = true;
      [name, phone].forEach(function (f) {
        if (!f.value.trim()) {
          f.style.borderBottomColor = '#d04040';
          ok = false;
        } else {
          f.style.borderBottomColor = '#cca15e';
        }
      });
      if (ok) {
        ctaBtn.textContent = 'ЗАЯВКА ОТПРАВЛЕНА!';
        ctaBtn.style.cssText = 'background:var(--gold);color:#fff;border-color:var(--gold);cursor:default;';
        name.value = '';
        phone.value = '';
      }
    });
  }

  var targets = document.querySelectorAll(
    '.svc-row, .project-item, .news-card, .article-card, .client-logo, .doc-card'
  );
  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.05 + 's';
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(function (el) { io.observe(el); });

});
