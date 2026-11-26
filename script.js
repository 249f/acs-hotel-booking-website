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

const homeHotelGrid = $('#hotels .hotel-grid');
const homeEscapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[character]);

async function loadHomeHotels() {
  try {
    const client = new Appwrite.Client()
      .setEndpoint('https://fra.cloud.appwrite.io/v1')
      .setProject('6b074c38001d1dc73c54');
    const tablesDB = new Appwrite.TablesDB(client);
    const response = await tablesDB.listRows({
      databaseId: '6b074c920033972ccd2b',
      tableId: '6b074ca20031795e3be4',
      queries: [Appwrite.Query.limit(5)]
    });

    if (!response.rows.length) {
      homeHotelGrid.innerHTML = '<p class="hotel-loading">لا توجد فنادق مضافة حالياً.</p>';
      return;
    }

    homeHotelGrid.innerHTML = response.rows.map((hotel) => {
      const image = hotel.main_image || hotel.images?.[0] || 'assets/hero%20background.jfif';
      const reviews = new Intl.NumberFormat('ar').format(Number(hotel.number_of_reviews) || 0);
      return `
        <a class="hotel-card" href="hotel.html?id=${encodeURIComponent(hotel.$id)}#hotelId=${encodeURIComponent(hotel.$id)}">
          <div class="hotel-image">
            <img src="${homeEscapeHtml(image)}" alt="${homeEscapeHtml(hotel.name)}" loading="lazy">
            <span class="hotel-tag">${homeEscapeHtml(hotel.location)}</span>
          </div>
          <div class="hotel-details">
            <div><span class="hotel-location">${homeEscapeHtml(hotel.location)}</span><h3>${homeEscapeHtml(hotel.name)}</h3></div>
            <span class="rating">★ ${homeEscapeHtml(hotel.rating)}</span>
            <div class="hotel-meta"><span>${homeEscapeHtml(hotel.description)}</span><strong>${reviews} <small>تقييم</small></strong></div>
          </div>
        </a>
      `;
    }).join('');

    homeHotelGrid.querySelectorAll('img').forEach((image) => {
      image.addEventListener('error', () => {
        if (!image.dataset.fallbackApplied) {
          image.dataset.fallbackApplied = 'true';
          image.src = 'assets/hero%20background.jfif';
        }
      });
    });
  } catch (error) {
    console.error('Unable to load homepage hotels from Appwrite:', error);
    homeHotelGrid.innerHTML = '<p class="hotel-loading">تعذر تحميل الفنادق. تصفح <a href="Hotels.html">قائمة الفنادق</a>.</p>';
  }
}

async function loadFeaturedHotels() {
  const featuredHotels = $('#featuredHotels');
  const hotelIds = ['6b074f2f0039f19690b4', '6b0835220013d11d8298'];

  try {
    const client = new Appwrite.Client()
      .setEndpoint('https://fra.cloud.appwrite.io/v1')
      .setProject('6b074c38001d1dc73c54');
    const tablesDB = new Appwrite.TablesDB(client);
    const results = await Promise.allSettled(hotelIds.map((hotelId) => tablesDB.getRow({
      databaseId: '6b074c920033972ccd2b',
      tableId: '6b074ca20031795e3be4',
      rowId: hotelId
    })));
    const hotels = results.filter((result) => result.status === 'fulfilled').map((result) => result.value);

    if (!hotels.length) {
      featuredHotels.innerHTML = '<p class="hotel-loading">تعذر تحميل الفنادق المميزة.</p>';
      return;
    }

    featuredHotels.innerHTML = hotels.map((hotel) => {
      const image = hotel.main_image || hotel.images?.[0] || 'assets/hero%20background.jfif';
      const reviews = new Intl.NumberFormat('ar').format(Number(hotel.number_of_reviews) || 0);
      const hotelUrl = `hotel.html?id=${encodeURIComponent(hotel.$id)}#hotelId=${encodeURIComponent(hotel.$id)}`;
      return `
        <a class="offer-card" href="${hotelUrl}" aria-label="استكشف ${homeEscapeHtml(hotel.name)}">
          <img class="offer-photo" src="${homeEscapeHtml(image)}" alt="${homeEscapeHtml(hotel.name)}" loading="lazy">
          <div class="offer-info"><span>${homeEscapeHtml(hotel.location)}</span><h3>${homeEscapeHtml(hotel.name)}</h3><div class="price-row"><span>★ ${homeEscapeHtml(hotel.rating || '-')} <small>(${reviews} تقييم)</small></span><strong>استكشف الفندق <small aria-hidden="true">↙</small></strong></div></div>
        </a>
      `;
    }).join('');

    featuredHotels.querySelectorAll('img').forEach((image) => {
      image.addEventListener('error', () => {
        if (!image.dataset.fallbackApplied) {
          image.dataset.fallbackApplied = 'true';
          image.src = 'assets/hero%20background.jfif';
        }
      });
    });

    results.filter((result) => result.status === 'rejected').forEach((result) => {
      console.error('Unable to load a featured hotel from Appwrite:', result.reason);
    });
  } catch (error) {
    console.error('Unable to load featured hotels from Appwrite:', error);
    featuredHotels.innerHTML = '<p class="hotel-loading">تعذر تحميل الفنادق المميزة.</p>';
  }
}

loadHomeHotels();
loadFeaturedHotels();
