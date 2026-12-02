// Меню на мобильных
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

// Закрыть меню при клике по ссылке
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// Плавное появление блоков при скролле
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Текущий год в подвале
document.getElementById('year').textContent = new Date().getFullYear();

// Фильтр работ в портфолио
const worksFilters = document.getElementById('works-filters');
const workTiles = document.querySelectorAll('#works-grid .work-tile');

if (worksFilters) {
  worksFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const filter = btn.dataset.filter;

    worksFilters.querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));

    workTiles.forEach((tile) => {
      const match = filter === 'all' || tile.dataset.category === filter;
      tile.classList.toggle('hidden', !match);
    });
  });
}

// Быстрый подбор услуги и длины для запроса стоимости в Viber
const serviceChips = document.getElementById('calc-service');
const lengthChips = document.getElementById('calc-length');
const calcPreview = document.getElementById('calc-preview');
const calcSubmit = document.getElementById('calc-submit');

let selectedService = 'Наращивание волос';
let selectedLength = 'до лопаток';

function updateCalcLink() {
  if (!calcPreview || !calcSubmit) return;

  calcPreview.innerHTML = `Запрос: <strong>${selectedService}</strong>, длина — <strong>${selectedLength}</strong>`;
  const text = `Здравствуйте, Ольга! Хочу узнать стоимость: услуга — ${selectedService}, текущая длина волос — ${selectedLength}.`;

  calcSubmit.href = `viber://chat?number=%2B375333995432&draft=${encodeURIComponent(text)}`;
}

function selectServiceChip(serviceName) {
  if (!serviceChips) return;
  selectedService = serviceName;
  serviceChips.querySelectorAll('.chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.value === serviceName);
  });
  updateCalcLink();
}

if (serviceChips) {
  serviceChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    selectServiceChip(btn.dataset.value);
  });
}

if (lengthChips) {
  lengthChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    selectedLength = btn.dataset.value;
    lengthChips.querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
    updateCalcLink();
  });
}

// Клик по кнопке «Узнать цену →» в карточке услуги автоматически выбирает её в форме ниже
document.querySelectorAll('.service-action[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    selectServiceChip(link.dataset.service);
  });
});

updateCalcLink();

// Просмотр фото работ в полноэкранном режиме (Lightbox)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.work-tile').forEach((tile) => {
  tile.addEventListener('click', () => {
    const img = tile.querySelector('img');
    const caption = tile.querySelector('figcaption');
    if (!img || !lightbox) return;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
