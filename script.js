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
menuToggle.addEventListener('click',()=>{
  const isOpen = $('.main-nav').classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{
  $('.main-nav').classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));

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

$('#newsletterForm').addEventListener('submit',event=>{
  event.preventDefault();
  const email = event.currentTarget.querySelector('input').value.trim();
  if(email) showToast('شكراً لاشتراكك! سنرسل إليك أحدث العروض قريباً.');
  event.currentTarget.reset();
});

// Add a blurred backdrop to the whole navbar after leaving the hero.
const siteHeader = $('.site-header');
const heroSection = $('.hero');
function updateHeaderOnScroll(){
  siteHeader.classList.toggle('scrolled', window.scrollY >= heroSection.offsetHeight);
}
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();
