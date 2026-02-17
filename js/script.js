const menuBtn = document.querySelector('.mobile-menu-btn'); 
const nav = document.querySelector('nav');
const icon = menuBtn.querySelector('img');

menuBtn.addEventListener('click',()=>{
  nav.classList.toggle('open');

  if(nav.classList.contains('open')) {
    icon.src = "assets/images/icon-menu-close.svg";
    menuBtn.setAttribute('aria-expand', 'true');
  } else {
    icon.src = "assets/images/icon-menu.svg";
    menuBtn.setAttribute('aria-expand', 'false');
  }
});