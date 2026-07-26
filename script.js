(function(){
    var burger = document.getElementById('burgerBtn');
    var menu = document.getElementById('mobileMenu');
    if(!burger || !menu) return;
    function closeMenu(){
      menu.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
    }
    function toggleMenu(){
      var isOpen = menu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    burger.addEventListener('click', toggleMenu);
    menu.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click', closeMenu);
    });
    window.addEventListener('resize', function(){
      if(window.innerWidth > 900){ closeMenu(); }
    });
  })();
