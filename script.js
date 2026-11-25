const $ = (selector) => document.querySelector(selector);
const toast = $('#toast');
let toastTimer;
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'), 3200);
}

// Mobile navigation
const menuToggle = $('.menu-toggle');
const mainNav = $('#mainNav');
const navBackdrop = $('.nav-backdrop');
function setNavigationOpen(isOpen) {
  mainNav.classList.toggle('open', isOpen);
  navBackdrop.classList.toggle('open', isOpen);
  document.body.classList.toggle('nav-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}
menuToggle.addEventListener('click',()=>setNavigationOpen(!mainNav.classList.contains('open')));
$('.nav-close').addEventListener('click',()=>setNavigationOpen(false));
navBackdrop.addEventListener('click',()=>setNavigationOpen(false));
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setNavigationOpen(false)));
document.addEventListener('keydown',event=>{
  if(event.key === 'Escape' && mainNav.classList.contains('open')) setNavigationOpen(false);
});

// Favorite buttons
document.querySelectorAll('.favorite').forEach(button=>{
  button.addEventListener('click',()=>{
    button.classList.toggle('is-favorite');
    button.textContent = button.classList.contains('is-favorite') ? '♥' : '♡';
    showToast(button.classList.contains('is-favorite') ? 'أُضيف الفندق إلى قائمتك المفضلة.' : 'تمت إزالة الفندق من المفضلة.');
  });
});

// Destination controls gently shift focus between cards on smaller screens.
const destGrid = $('#destinationGrid');
const nextDest = $('#nextDest');
const prevDest = $('#prevDest');
nextDest?.addEventListener('click',()=>destGrid.scrollBy({left:-destGrid.clientWidth,behavior:'smooth'}));
prevDest?.addEventListener('click',()=>destGrid.scrollBy({left:destGrid.clientWidth,behavior:'smooth'}));

$('#newsletterForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const email = event.currentTarget.querySelector('input').value.trim();
  if(email) showToast('شكراً لاشتراكك! سنرسل إليك أحدث العروض قريباً.');
  event.currentTarget.reset();
});

// Add a blurred backdrop to the whole navbar after leaving the hero.
const siteHeader = $('.site-header');
const heroSection = $('.hero');
function updateHeaderOnScroll(){
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();
