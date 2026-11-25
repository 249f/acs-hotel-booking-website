const cities = [
  {
    name: 'بورتسودان',
    region: 'شرق السودان · عروس البحر الأحمر',
    description: 'إقامة ساحلية ومشاهد البحر الأحمر.',
    photos: [
      { src: 'https://media-cdn.tripadvisor.com/media/photo-s/06/de/91/ff/sanganeb-national-park.jpg', alt: 'الشعاب المرجانية في البحر الأحمر', label: 'البحر الأحمر' },
      { src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80', alt: 'أمواج البحر على الساحل', label: 'الساحل' },
      { src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80', alt: 'شاطئ رملي هادئ', label: 'الشاطئ' }
    ],
    hotels: [
      { name: 'فندق مارينا', rating: '4.9', price: '185,000', amenities: 'مسبح · واي فاي', image: 'https://www.marinahotelportsudan.com/assets/IMG_5262-DEBpNDGn.webp', alt: 'فندق مارينا في بورتسودان', status: 'متاح للحجز', detailUrl: 'hotel.html' },
      { name: 'فندق البصيري', rating: '4.8', price: '230,000', amenities: 'إطلالة بحرية · سبا', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxmj0J_4be1SRTQJZgoxFYhSkZGit0DqPxfh0BlEYykg&s=10', alt: 'فندق البصيري في بورتسودان', status: 'متاح للحجز', detailUrl: 'hotel.html' }
    ]
  },
  {
    name: 'الخرطوم',
    region: 'العاصمة · ملتقى النيلين',
    description: 'خيارات إقامة وسط العاصمة وأحيائها الحيوية.',
    photos: [
      { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvupAXX70YB_cQwaTD5ubrMM_I59YXbkuWWTl5ZmtdTg&s=10', alt: 'مشهد من مدينة الخرطوم', label: 'الخرطوم' },
      { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnv-AvQyiN0hSW-bDoFujaDemfmjAQLgCLYsbOjbBkCw&s=10', alt: 'أفق مدينة عند الغروب', label: 'أفق المدينة' },
      { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxhi4z6oMH0e8p_tLULDPRvU1a3KbsyiCuldhQbSYnyA&s=10', alt: 'أضواء المدينة ليلاً', label: 'المدينة ليلاً' }
    ],
    hotels: [
      { name: 'فندق السلام', rating: '4.9', price: '165,000', amenities: 'حديقة · مطعم', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIs4050lanxJI1-fLRVrwRH6Ypj4z0ZUQt-4SStXV8Dg&s=10', alt: 'فندق السلام في الخرطوم', status: 'متاح للحجز', detailUrl: 'hotel.html' },
      { name: 'فندق القراند هوتيل', rating: '4.9', price: '180,000', amenities: 'مطعم · واي فاي', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/b8/b7/42/capti_r.jpg?w=800&h=800&s=1', alt: 'فندق القراند هوتيل في الخرطوم', status: 'متاح للحجز', detailUrl: 'hotel.html' },
      { name: 'فندق كورنثيا', rating: '4.8', price: '200,000', amenities: 'إطلالة على النيل · مسبح', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeQ4E85FE7eZvIzFxZZhTi1Rp1kkobZTTqCUPT3fHFRA&s=10', alt: 'فندق كورنثيا في الخرطوم', status: 'متاح للحجز', detailUrl: 'hotel.html' }
    ]
  },
  {
    name: 'أمدرمان',
    region: 'وسط السودان · مدينة التاريخ والثقافة',
    description: 'اكتشف أمدرمان وأسواقها ومعالمها التاريخية.',
    photos: [
      { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH_BmMPxLpEB6u7BzkL-ycsLypckv6BSIw4DaU5bPMMg&s=10', alt: 'مشهد لمدينة سودانية', label: 'أمدرمان' },
      { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3APN7Txt7gYTPoT8HqJdCVdI-APRxTxRteLrR_0Du-g&s=10', alt: 'مبانٍ وأسواق المدينة', label: 'المدينة القديمة' },
      { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFBqNltVGbUQIKTSm3OtZKZPrS92oS7tQZJKMiHnphCw&s=10', alt: 'أضواء المدينة عند المساء', label: 'أمسيات أمدرمان' }
    ],
    hotels: []
  }
];

const citySections = document.querySelector('#citySections');
const hotelSearch = document.querySelector('#hotelSearch');
const emptyState = document.querySelector('#emptyState');
const hotelCount = document.querySelector('#hotelCount');
let activeCity = 'الخرطوم';

function renderHotel(hotel) {
  return `
    <article class="hotel-card">
      <div class="hotel-image">
        <img src="${hotel.image}" alt="${hotel.alt}" loading="lazy">
        <span class="hotel-tag">${hotel.status}</span>
      </div>
      <div class="hotel-details">
        <div class="hotel-details-top">
          <div><span class="hotel-location">${hotel.city}</span><h4>${hotel.name}</h4></div>
          <span class="rating" aria-label="التقييم ${hotel.rating} من 5">★ ${hotel.rating}</span>
        </div>
        <div class="hotel-meta"><span>${hotel.amenities}</span><strong>${hotel.price} SDG <small>/ ليلة</small></strong></div>
        <a class="hotel-link" href="${hotel.detailUrl}">التفاصيل والحجز <b aria-hidden="true">←</b></a>
      </div>
    </article>
  `;
}

function renderCity(city, hotels) {
  const photos = city.photos.map((photo) => `
    <div class="city-photo"><img src="${photo.src}" alt="${photo.alt}" loading="lazy"><span>${photo.label}</span></div>
  `).join('');
  return `
    <section class="city-section" aria-labelledby="city-${city.name}">
      <div class="city-heading">
        <div><span class="eyebrow muted">${city.region}</span><h3 id="city-${city.name}">${city.name}</h3></div>
        <p>${city.description}</p>
        <span>${new Intl.NumberFormat('ar').format(hotels.length)} فنادق</span>
      </div>
      <div class="city-photo-strip" aria-label="صور من ${city.name}">${photos}</div>
      <div class="city-hotels-heading" style = "margin-top: 5rem; margin-bottom: 1rem;">
        <div><span class="eyebrow muted">خيارات الإقامة</span><h4>فنادق ${city.name}</h4></div>
        <span>${new Intl.NumberFormat('ar').format(hotels.length)} فنادق متاحة</span>
      </div>
      ${hotels.length ? `<div class="hotel-grid">${hotels.map(renderHotel).join('')}</div>` : '<div class="empty-state city-empty"><span class="empty-icon" aria-hidden="true">⌂</span><h3>لا توجد فنادق مضافة في هذه المدينة حالياً</h3><p>نعمل على إضافة خيارات إقامة جديدة قريباً.</p></div>'}
    </section>
  `;
}

function renderDirectory() {
  const query = hotelSearch.value.trim().toLocaleLowerCase('ar');
  const matchingCities = cities
    .filter((city) => activeCity === 'all' || city.name === activeCity)
    .map((city) => {
      const cityMatchesQuery = city.name.toLocaleLowerCase('ar').includes(query);
      const hotels = city.hotels
        .map((hotel) => ({ ...hotel, city: city.name }))
        .filter((hotel) => !query || cityMatchesQuery || hotel.name.toLocaleLowerCase('ar').includes(query) || hotel.amenities.toLocaleLowerCase('ar').includes(query));
      return { city, hotels };
    })
    .filter(({ city, hotels }) => !query || city.name.toLocaleLowerCase('ar').includes(query) || hotels.length > 0);

  const resultCount = matchingCities.reduce((count, item) => count + item.hotels.length, 0);
  if (activeCity === 'all') {
    const allHotels = matchingCities.flatMap(({ hotels }) => hotels);
    citySections.innerHTML = allHotels.length ? `<div class="hotel-grid">${allHotels.map(renderHotel).join('')}</div>` : '';
  } else {
    citySections.innerHTML = matchingCities.map(({ city, hotels }) => renderCity(city, hotels)).join('');
  }
  emptyState.hidden = matchingCities.length > 0;
  hotelCount.textContent = `${new Intl.NumberFormat('ar').format(resultCount)} فنادق متاحة`;
  citySections.querySelectorAll('img').forEach((image) => {
    image.addEventListener('error', () => {
      if (!image.dataset.fallbackApplied) {
        image.dataset.fallbackApplied = 'true';
        image.src = 'assets/hero-resort1.png';
      }
    });
  });
}

document.querySelectorAll('.city-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeCity = tab.dataset.city;
    document.querySelectorAll('.city-tab').forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    renderDirectory();
  });
});

hotelSearch.addEventListener('input', renderDirectory);
document.querySelector('#clearFilters').addEventListener('click', () => {
  activeCity = 'الخرطوم';
  hotelSearch.value = '';
  document.querySelectorAll('.city-tab').forEach((tab) => {
    const isActive = tab.dataset.city === 'الخرطوم';
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-pressed', String(isActive));
  });
  renderDirectory();
  hotelSearch.focus();
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    hotelSearch.focus();
  }
});

const siteHeader = document.querySelector('.site-header');
function updateHeaderOnScroll() {
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#mainNav');
const navBackdrop = document.querySelector('.nav-backdrop');
function setNavigationOpen(isOpen) {
  mainNav.classList.toggle('open', isOpen);
  navBackdrop.classList.toggle('open', isOpen);
  document.body.classList.toggle('nav-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}
menuToggle.addEventListener('click', () => setNavigationOpen(!mainNav.classList.contains('open')));
document.querySelector('.nav-close').addEventListener('click', () => setNavigationOpen(false));
navBackdrop.addEventListener('click', () => setNavigationOpen(false));
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  setNavigationOpen(false);
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNav.classList.contains('open')) setNavigationOpen(false);
});

renderDirectory();