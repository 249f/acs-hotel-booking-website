const hotelData = {
  name: 'فندق مارينا',
  currency: 'SDG',
  rooms: [
    {
      id: 'classic',
      name: 'الغرفة الكلاسيكية',
      description: 'مساحة مريحة بإطلالة على المدينة، مناسبة لإقامة هادئة.',
      price: 185000,
      previousPrice: 210000,
      offer: 'عرض الإقامة',
      capacity: 2,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&q=80',
      perks: ['سرير مزدوج', 'واي فاي']
    },
    {
      id: 'sea-view',
      name: 'غرفة بإطلالة بحرية',
      description: 'استيقظ على أفق البحر الأحمر مع مساحة جلوس مريحة.',
      price: 265000,
      previousPrice: 300000,
      offer: 'خصم ١٢٪',
      capacity: 2,
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&q=80',
      perks: ['إطلالة بحرية', 'إفطار لشخصين']
    },
    {
      id: 'suite',
      name: 'جناح مارينا',
      description: 'جناح واسع مع غرفة معيشة منفصلة وخدمات إضافية.',
      price: 390000,
      previousPrice: null,
      offer: 'مساحة أوسع',
      capacity: 4,
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
      perks: ['سرير كبير', 'إفطار لشخصين']
    }
  ]
};

const roomList = document.querySelector('#roomList');
const bookingForm = document.querySelector('#bookingForm');
const checkInInput = document.querySelector('#checkIn');
const checkOutInput = document.querySelector('#checkOut');
const guestCount = document.querySelector('#guestCount');
const toast = document.querySelector('#toast');
let toastTimer;

const formatPrice = (amount) => `${new Intl.NumberFormat('en-US').format(amount)} ${hotelData.currency}`;

function renderRooms() {
  roomList.innerHTML = hotelData.rooms.map((room, index) => `
    <label class="room-option${index === 0 ? ' selected' : ''}" data-room-id="${room.id}">
      <img src="${room.image}" alt="${room.name}" loading="lazy">
      <div class="room-info">
        <div class="room-title-row"><h3>${room.name}</h3><span class="room-offer">${room.offer}</span></div>
        <p>${room.description}</p>
        <div class="room-perks">${room.perks.map((perk) => `<span>${perk}</span>`).join('')}</div>
      </div>
      <div class="room-price">
        ${room.previousPrice ? `<del>${formatPrice(room.previousPrice)}</del>` : ''}
        <strong>${formatPrice(room.price)}</strong><small>لليلة الواحدة</small>
      </div>
      <input class="room-radio" type="radio" name="roomChoice" value="${room.id}" aria-label="اختيار ${room.name}"${index === 0 ? ' checked' : ''}>
    </label>
  `).join('');
}

function toLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(dateString, days) {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return toLocalDateString(date);
}

function getNightCount() {
  const [startYear, startMonth, startDay] = checkInInput.value.split('-').map(Number);
  const [endYear, endMonth, endDay] = checkOutInput.value.split('-').map(Number);
  const start = new Date(startYear, startMonth - 1, startDay);
  const end = new Date(endYear, endMonth - 1, endDay);
  return Math.max(1, Math.round((end - start) / 86400000));
}

function updateBookingSummary() {
  const selectedId = bookingForm.querySelector('input[name="roomChoice"]:checked')?.value ?? hotelData.rooms[0].id;
  const selectedRoom = hotelData.rooms.find((room) => room.id === selectedId) ?? hotelData.rooms[0];
  const nights = getNightCount();
  document.querySelector('#selectedRoomName').textContent = selectedRoom.name;
  document.querySelector('#nightCount').textContent = new Intl.NumberFormat('ar').format(nights);
  document.querySelector('#nightlyPrice').textContent = formatPrice(selectedRoom.price);
  document.querySelector('#totalPrice').innerHTML = `${new Intl.NumberFormat('en-US').format(selectedRoom.price * nights)} <small>${hotelData.currency}</small>`;
  document.querySelectorAll('.room-option').forEach((option) => {
    option.classList.toggle('selected', option.dataset.roomId === selectedRoom.id);
  });
  guestCount.querySelectorAll('option').forEach((option) => {
    option.disabled = Number(option.value) > selectedRoom.capacity;
  });
  if (Number(guestCount.value) > selectedRoom.capacity) guestCount.value = String(selectedRoom.capacity);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

renderRooms();

const today = new Date();
const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
checkInInput.min = toLocalDateString(today);
checkInInput.value = toLocalDateString(tomorrow);
checkOutInput.min = addDays(checkInInput.value, 1);
checkOutInput.value = addDays(checkInInput.value, 2);
updateBookingSummary();

checkInInput.addEventListener('change', () => {
  checkOutInput.min = addDays(checkInInput.value, 1);
  if (!checkOutInput.value || checkOutInput.value <= checkInInput.value) {
    checkOutInput.value = checkOutInput.min;
  }
  updateBookingSummary();
});
checkOutInput.addEventListener('change', updateBookingSummary);
guestCount.addEventListener('change', updateBookingSummary);
roomList.addEventListener('change', updateBookingSummary);

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const formData = new FormData(bookingForm);
  const selectedRoom = hotelData.rooms.find((room) => room.id === formData.get('roomChoice')) ?? hotelData.rooms[0];
  showToast(`تم تجهيز طلب إقامتك في ${hotelData.name}. سيُرسل للفندق عند ربط خدمة الحجز.`);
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

const imageDialog = document.querySelector('#imageDialog');
const dialogImage = document.querySelector('#dialogImage');
document.querySelectorAll('.gallery-image').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    dialogImage.src = button.dataset.fullImage;
    dialogImage.alt = image.alt;
    imageDialog.showModal();
  });
});
imageDialog.querySelector('.dialog-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

document.querySelectorAll('img').forEach((image) => {
  image.addEventListener('error', () => {
    if (!image.dataset.fallbackApplied) {
      image.dataset.fallbackApplied = 'true';
      image.src = 'assets/hero-resort1.png';
    }
  });
});