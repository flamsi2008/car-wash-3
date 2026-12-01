'use strict';

/* =====================================================================
   ДАНІ СТУДІЇ. Змінюйте тексти, ціни й посилання тільки тут.
   Решту файлу чіпати не потрібно.
   ===================================================================== */
const STUDIO = {
  // true показує жовту смугу «демонстраційний сайт». Поставте false, коли дані справжні.
  demo: true,

  name: 'NOVA DETAIL',                 // назва студії (демо)
  eyebrow: 'Студія автодетейлінгу',
  city: 'Одеса',
  address: '[вкажіть адресу]',
  hours: [
    { days: 'Пн–Сб', time: '09:00–19:00' },
    { days: 'Нд', time: 'за домовленістю' },
  ],
  phone: '',                           // наприклад '+380XXXXXXXXX'; порожньо = рядок прихований
  telegram: '',                        // нік без @, наприклад 'my_studio'
  instagram: '',                       // нік без @, наприклад 'my_studio'
  mapUrl: '',                          // посилання на карту, необов'язково

  hero: {
    title: 'Авто, доведене до деталей',
    text: 'Детейлінг-мийка, полірування, кераміка та хімчистка салону. Вартість погоджуємо після огляду автомобіля.',
  },

  priceNote: 'Ціни орієнтовні, вказано «від». Точна вартість залежить від класу, розміру та стану автомобіля. Усі суми й терміни в цьому прикладі умовні.',
  galleryNote: 'Приклади робіт. Замініть фото на свої: покладіть файли в папку img і вкажіть шлях у полі src.',

  // Категорії прайсу. price — число в гривнях, time — рядок.
  categories: [
    {
      title: 'Детейлінг-мийка',
      text: 'Безпечне миття кузова, коліс і порогів без подряпин.',
      items: [
        { name: 'Детейлінг-мийка кузова', desc: 'Ручне миття, деконтамінація, сушіння.', time: 'від 1,5 год', price: 900 },
        { name: 'Мийка з очищенням коліс і арок', desc: 'Диски, шини, арки та пороги.', time: 'від 2 год', price: 1300 },
      ],
    },
    {
      title: 'Полірування кузова',
      text: 'Прибираємо дрібні подряпини та відновлюємо блиск фарби.',
      items: [
        { name: 'Одноетапне полірування', desc: 'Освіжає фарбу та знімає легкі дефекти.', time: 'від 6 год', price: 4500 },
        { name: 'Багатоетапне полірування', desc: 'Глибока корекція лакофарбового покриття.', time: 'від 2 днів', price: 9000 },
        { name: 'Полірування фар', desc: 'Повертає прозорість оптики.', time: 'від 1,5 год', price: 1200 },
      ],
    },
    {
      title: 'Кераміка та захисна плівка',
      text: 'Довготривалий захист кузова від бруду та сколів.',
      items: [
        { name: 'Керамічне покриття кузова', desc: 'Підготовка поверхні та нанесення покриття.', time: 'від 2 днів', price: 12000 },
        { name: 'Захисна плівка на зони ризику', desc: 'Капот, бампер, дзеркала, пороги.', time: 'від 1 дня', price: 15000 },
      ],
    },
    {
      title: 'Хімчистка салону',
      text: 'Глибоке очищення тканини, шкіри та пластику.',
      items: [
        { name: 'Хімчистка сидінь', desc: 'Тканина або шкіра, сушіння.', time: 'від 4 год', price: 2500 },
        { name: 'Комплексна хімчистка салону', desc: 'Сидіння, стеля, двері, підлога.', time: 'від 1 дня', price: 4800 },
      ],
    },
    {
      title: 'Комплекси',
      text: 'Кілька послуг за один візит, склад погоджуємо під ваше авто.',
      items: [
        { name: 'Комплекс «Освіжити»', desc: 'Детейлінг-мийка та хімчистка салону.', time: 'від 1 дня', price: 5500 },
        { name: 'Комплекс «Захист»', desc: 'Мийка, полірування та кераміка.', time: 'від 3 днів', price: 18000 },
      ],
    },
  ],

  // Галерея. src — шлях до фото (img/photo1.jpg) або посилання; category — для фільтра.
  // Якщо фото не завантажилось, показується порожня картка з підписом.
  gallery: [
    { src: 'https://images.unsplash.com/photo-1761312834150-4beefff097a7?fm=jpg&q=70&w=900&auto=format&fit=crop', full: 'https://images.unsplash.com/photo-1761312834150-4beefff097a7?fm=jpg&q=75&w=1600&auto=format&fit=crop', alt: 'Автомобіль у піні під час миття', category: 'Кузов' },
    { src: 'https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?fm=jpg&q=70&w=900&auto=format&fit=crop', full: 'https://images.unsplash.com/photo-1633014041037-f5446fb4ce99?fm=jpg&q=75&w=1600&auto=format&fit=crop', alt: 'Сірий автомобіль у піні', category: 'Кузов' },
    { src: 'https://images.unsplash.com/photo-1608506375591-b90e1f955e4b?fm=jpg&q=70&w=900&auto=format&fit=crop', full: 'https://images.unsplash.com/photo-1608506375591-b90e1f955e4b?fm=jpg&q=75&w=1600&auto=format&fit=crop', alt: 'Нанесення піни на спорткар', category: 'Кузов' },
    { src: 'https://images.unsplash.com/photo-1708805283017-c662be2c7a44?fm=jpg&q=70&w=900&auto=format&fit=crop', full: 'https://images.unsplash.com/photo-1708805283017-c662be2c7a44?fm=jpg&q=75&w=1600&auto=format&fit=crop', alt: 'Колесо автомобіля на мокрій поверхні', category: 'Деталі' },
    { src: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?fm=jpg&q=70&w=900&auto=format&fit=crop', full: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?fm=jpg&q=75&w=1600&auto=format&fit=crop', alt: 'Ополіскування купе водою', category: 'Деталі' },
    { src: 'https://images.unsplash.com/photo-1652454449601-e83b62eabe94?fm=jpg&q=70&w=900&auto=format&fit=crop', full: 'https://images.unsplash.com/photo-1652454449601-e83b62eabe94?fm=jpg&q=75&w=1600&auto=format&fit=crop', alt: 'Салон автомобіля', category: 'Салон' },
  ],
};

/* =====================================================================
   Код сторінки: нижче нічого змінювати не потрібно.
   ===================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const create = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const get = (path) => path.split('.').reduce((value, key) => value?.[key], STUDIO);
const formatPrice = (value) => `від ${Number(value).toLocaleString('uk-UA')} ₴`;

/* Іконки: чистий inline SVG */
const ICONS = {
  telegram: 'M21.9 4.6 18.7 19.7c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.4 1.8 12c-1-.3-1-1 .2-1.5L20.4 3.4c.9-.3 1.6.2 1.5 1.2z',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z',
  phone: 'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11 11 0 0 0 3.4.5 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.3.5 3.4a1 1 0 0 1-.3 1z',
};
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

/* Посилання для запису */
const links = {
  telegram: STUDIO.telegram ? `https://t.me/${encodeURIComponent(STUDIO.telegram)}?text=${encodeURIComponent('Доброго дня! Хочу записатися на детейлінг.')}` : '',
  instagram: STUDIO.instagram ? `https://instagram.com/${encodeURIComponent(STUDIO.instagram)}` : '',
  phone: STUDIO.phone ? `tel:${STUDIO.phone.replace(/[^\d+]/g, '')}` : '',
};
const bookLink = links.telegram || links.instagram;

/* Підстановка тексту з STUDIO */
function bindTexts() {
  document.querySelectorAll('[data-bind]').forEach((node) => {
    const value = get(node.dataset.bind);
    if (value) node.textContent = value;
  });
  document.title = `${STUDIO.name} — студія автодетейлінгу, ${STUDIO.city}`;
  $('#demoBar').hidden = !STUDIO.demo;
  $('#priceNote').textContent = STUDIO.priceNote;
  $('#galleryNote').textContent = STUDIO.galleryNote;
  $('#year').textContent = new Date().getFullYear();
}

/* Кнопки «Записатися» ведуть у месенджер, якщо він вказаний */
function bindBookButtons() {
  document.querySelectorAll('[data-book]').forEach((link) => {
    if (!bookLink) return;
    link.href = bookLink;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
}

/* Прайс */
function renderPrices() {
  const list = $('#priceList');
  STUDIO.categories.forEach((category) => {
    const block = create('article', 'cat reveal');
    const head = create('div', 'cat__head');
    head.append(create('h3', '', category.title), create('p', '', category.text));
    const rows = create('ul', 'rows');
    category.items.forEach((item) => {
      const row = create('li', 'row');
      const main = create('div', 'row__main');
      main.append(create('h4', '', item.name), create('p', '', item.desc));
      row.append(main, create('span', 'row__time', item.time), create('strong', 'row__price', formatPrice(item.price)));
      rows.append(row);
    });
    block.append(head, rows);
    list.append(block);
  });
}

/* Контакти й запис */
function renderContacts() {
  const actions = $('#bookActions');
  const addButton = (name, label, href, primary) => {
    const link = create('a', `btn${primary ? '' : ' btn--ghost'}`);
    link.append(icon(name), document.createTextNode(label));
    if (href) {
      link.href = href;
      if (!href.startsWith('tel:')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    } else {
      link.setAttribute('aria-disabled', 'true');
      link.addEventListener('click', (event) => event.preventDefault());
    }
    actions.append(link);
  };
  addButton('telegram', 'Записатися в Telegram', links.telegram, true);
  addButton('instagram', 'Написати в Instagram', links.instagram, false);
  if (links.phone) addButton('phone', 'Подзвонити', links.phone, false);

  if (!links.telegram || !links.instagram) {
    const hint = $('#bookHint');
    hint.hidden = false;
    hint.textContent = 'Кнопки стануть активними, коли в налаштуваннях (script.js) буде вказано нік Telegram та Instagram.';
  }

  const info = $('#info');
  const addRow = (label, content) => {
    const wrap = create('div');
    wrap.append(create('dt', '', label), content);
    info.append(wrap);
  };
  const dd = (text) => create('dd', '', text);
  const address = dd(`${STUDIO.city}, ${STUDIO.address}`);
  if (STUDIO.mapUrl) {
    const map = create('a', '', 'Відкрити на карті');
    map.href = STUDIO.mapUrl; map.target = '_blank'; map.rel = 'noopener noreferrer';
    address.append(document.createElement('br'), map);
  }
  addRow('Адреса', address);
  addRow('Графік роботи', dd(STUDIO.hours.map((line) => `${line.days}: ${line.time}`).join('\n')));
  info.lastChild.querySelector('dd').style.whiteSpace = 'pre-line';
  if (STUDIO.phone) {
    const phone = dd('');
    const phoneLink = create('a', '', STUDIO.phone);
    phoneLink.href = links.phone;
    phone.append(phoneLink);
    addRow('Телефон', phone);
  }
}

/* Галерея, фільтр та перегляд фото */
function initGallery() {
  const grid = $('#gallery');
  const filters = $('#filters');
  const dialog = $('#lightbox');
  const image = $('#lbImage');
  const fallback = $('#lbFallback');
  const caption = $('#lbCaption');
  let shown = [];
  let current = 0;

  const tiles = STUDIO.gallery.map((photo) => {
    const tile = create('button', 'shot reveal');
    tile.type = 'button';
    tile.dataset.category = photo.category;
    tile.setAttribute('aria-label', `Відкрити фото: ${photo.alt}`);
    const img = new Image();
    img.src = photo.src; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.width = 900; img.height = 1125;
    img.addEventListener('error', () => tile.classList.add('is-broken'));
    tile.append(img, create('span', 'shot__label', photo.alt));
    tile.addEventListener('click', () => open(tile));
    grid.append(tile);
    return { tile, photo };
  });

  const categories = ['Усі', ...new Set(STUDIO.gallery.map((photo) => photo.category))];
  categories.forEach((name, index) => {
    const chip = create('button', 'chip', name);
    chip.type = 'button';
    chip.setAttribute('aria-pressed', String(index === 0));
    chip.addEventListener('click', () => {
      filters.querySelectorAll('.chip').forEach((other) => other.setAttribute('aria-pressed', String(other === chip)));
      tiles.forEach(({ tile }) => { tile.hidden = index !== 0 && tile.dataset.category !== name; });
    });
    filters.append(chip);
  });

  function show(index) {
    current = (index + shown.length) % shown.length;
    const { tile, photo } = shown[current];
    caption.textContent = `${photo.alt} · ${current + 1} з ${shown.length}`;
    image.hidden = true; fallback.hidden = true;
    if (tile.classList.contains('is-broken')) {
      fallback.hidden = false; fallback.textContent = photo.alt;
      return;
    }
    image.onerror = () => { image.hidden = true; fallback.hidden = false; fallback.textContent = photo.alt; };
    image.onload = () => { image.hidden = false; };
    image.alt = photo.alt;
    image.src = photo.full || photo.src;
  }
  function open(tile) {
    shown = tiles.filter((item) => !item.tile.hidden);
    show(shown.findIndex((item) => item.tile === tile));
    dialog.showModal();
    document.documentElement.classList.add('lb-open');
  }

  $('#lbClose').addEventListener('click', () => dialog.close());
  $('#lbPrev').addEventListener('click', () => show(current - 1));
  $('#lbNext').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => document.documentElement.classList.remove('lb-open'));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  let startX = null;
  dialog.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', (event) => {
    if (startX === null) return;
    const shift = event.changedTouches[0].clientX - startX;
    if (Math.abs(shift) > 50) show(current + (shift < 0 ? 1 : -1));
    startX = null;
  });
}

/* Мобільне меню: блокує прокрутку, закривається по пункту та Esc */
function initMenu() {
  const root = document.documentElement;
  const burger = $('#burger');
  const nav = $('#nav');
  const setOpen = (open) => {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
  };
  burger.addEventListener('click', () => setOpen(!root.classList.contains('menu-open')));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !root.classList.contains('menu-open')) return;
    setOpen(false);
    burger.focus();
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', () => setOpen(false));
}

/* Плавна поява блоків */
function initReveal() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('animate');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
}

document.documentElement.classList.add('js');
bindTexts();
bindBookButtons();
renderPrices();
renderContacts();
initGallery();
initMenu();
initReveal();
