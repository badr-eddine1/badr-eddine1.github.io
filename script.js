(function(){
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var langBtn = document.getElementById('lang-toggle');
  var menuBtn = document.getElementById('menu-toggle');
  var mobileLinks = document.getElementById('mobile-links');
  var progressBar = document.getElementById('scroll-progress');
  var backToTop = document.getElementById('back-to-top');

  function getStored(key){
    try { return localStorage.getItem(key); } catch(e){ return null; }
  }
  function setStored(key, val){
    try { localStorage.setItem(key, val); } catch(e){}
  }

  // THEME
  // (initial theme is already applied by the small inline script in <head>
  // to avoid a flash of the wrong theme; here we just wire up the button.)
  themeBtn.addEventListener('click', function(){
    var current = root.getAttribute('data-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var effectiveDark = current ? current === 'dark' : prefersDark;
    var next = effectiveDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    setStored('badr-portfolio-theme', next);
  });

  // LANGUAGE
  function applyLang(lang){
    if(lang === 'en'){
      root.setAttribute('data-lang', 'en');
      langBtn.textContent = 'FR';
    } else {
      root.removeAttribute('data-lang');
      langBtn.textContent = 'EN';
    }
  }
  applyLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'fr');
  langBtn.addEventListener('click', function(){
    var isEn = root.getAttribute('data-lang') === 'en';
    var next = isEn ? 'fr' : 'en';
    applyLang(next);
    setStored('badr-portfolio-lang', next);
  });

  // MOBILE MENU
  if(menuBtn && mobileLinks){
    menuBtn.addEventListener('click', function(){
      var isOpen = mobileLinks.classList.toggle('open');
      menuBtn.classList.toggle('open', isOpen);
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    mobileLinks.addEventListener('click', function(e){
      if(e.target.tagName === 'A'){
        mobileLinks.classList.remove('open');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // SCROLL PROGRESS BAR
  if(progressBar){
    var ticking = false;
    function updateProgress(){
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
      if(backToTop){ backToTop.classList.toggle('visible', scrollTop > 480); }
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if(!ticking){ window.requestAnimationFrame(updateProgress); ticking = true; }
    }, { passive: true });
    updateProgress();
  }

  if(backToTop){
    backToTop.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // SCROLL-REVEAL ANIMATIONS
  var revealSelectors = [
    '#about-text-section .about-text',
    '#about-text-section .diagram',
    '.tl-item',
    '.proj-card',
    '.skill-cat',
    '.edu-item',
    '.cert-list',
    '.contact-box'
  ];
  var revealEls = document.querySelectorAll(revealSelectors.join(','));
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(!prefersReducedMotion && 'IntersectionObserver' in window && revealEls.length){
    revealEls.forEach(function(el){ el.classList.add('reveal'); });
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function(el){ observer.observe(el); });
  }
})();
