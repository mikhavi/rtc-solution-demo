const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const copy = {
  products: ['Наша продукция', 'Our products'],
  about: ['О компании', 'About us'],
  industries: ['Отрасли', 'Industries'],
  contacts: ['Контакты', 'Contacts'],
  tag: ['Промышленные решения', 'Industrial solutions'],
  h1: ['Оборудование', 'Equipment for'],
  h2: ['для спецтехники', 'heavy machinery'],
  sub: ['Подбор и поставка оборудования для горнодобывающей, строительной и транспортной отраслей.', 'Equipment selection and supply for mining, construction and transport.'],
  seatIntro: ['Подбираем сиденья по размерам кабины, типу креплений и уровню вибрации.', 'We match seats to cab dimensions, mounting points and vibration levels.'],
  safetyIntro: ['Система предупреждает оператора, когда камера замечает человека за машиной.', 'The system alerts the operator when the rear camera detects a person behind the machine.'],
  go: ['Смотреть продукцию', 'Explore products'],
  allProducts: ['Вся продукция', 'All products'],
  learn: ['Подробнее', 'Learn more'],
  allTypes: ['Все типы', 'All types'],
  search: ['Поиск по продукции', 'Search products'],
  empty: ['Ничего не найдено. Попробуйте другое название или модель.', 'No matches. Try another name or model.'],
  reset: ['Сбросить поиск', 'Clear search'],
  home: ['Главная', 'Home'],
  categories: ['Категории', 'Categories'],
  all: ['Все категории', 'All categories'],
  found: ['Результаты поиска', 'Search results'],
  aboutLabel: ['О нас', 'About us'],
  companyTitle: ['Комплексные решения в транспортной индустрии', 'Integrated solutions for the transport industry'],
  company: ['Команда RTC Solution помогает предприятиям организовать техническое обслуживание и ремонт (ТОиР) так, чтобы оборудование работало эффективнее.', 'The RTC Solution team helps companies improve their maintenance and repair processes so equipment runs more efficiently.'],
  differences: ['Что нас отличает', 'What sets us apart'],
  expertise: ['Экспертность', 'Expertise'],
  expertiseText: ['Наши инженеры адаптируют передовые мировые технологии под задачи каждого заказчика.', 'Our engineers adapt leading technologies from around the world to each customer’s needs.'],
  efficiency: ['Эффективность', 'Efficiency'],
  efficiencyText: ['Наши решения помогают снизить риски, сократить простои оборудования и уменьшить расходы на обслуживание.', 'Our solutions help reduce risks, equipment downtime and maintenance costs.'],
  experience: ['Опыт', 'Experience'],
  experienceText: ['Опираемся на опыт инженеров, чтобы повысить эффективность процессов ТОиР на предприятии.', 'We draw on our engineers’ experience to make maintenance and repairs more efficient.'],
  cab: ['Оснащение кабины', 'Cab equipment'],
  safety: ['Обзор и безопасность', 'Visibility and safety'],
  use: ['Отрасли применения', 'Industries we serve'],
  help: ['Подберём оборудование', 'Find the right equipment'],
  message: ['Напишите нам в WhatsApp или на почту. Укажите модель техники и задачу, а если нужна замена детали, приложите фото её маркировки.', 'Send us the machine model and your requirements by WhatsApp or email. For replacement parts, include a photo of the part number.'],
  write: ['Написать в WhatsApp', 'Message on WhatsApp'],
  writeEmail: ['Написать на почту', 'Send an email'],
  phone: ['Телефон и WhatsApp', 'Phone and WhatsApp'],
  mail: ['Электронная почта', 'Email'],
  legal: ['© ТОО «RTC Solution»', '© RTC Solution LLP'],
  up: ['Наверх', 'Back to top'],
  previous: ['Предыдущий слайд', 'Previous slide'],
  next: ['Следующий слайд', 'Next slide'],
  menu: ['Меню', 'Menu'],
  close: ['Закрыть', 'Close'],
  zoom: ['Увеличить фото', 'Enlarge photo'],
  seatNote: ['Для CAT 777 и 785-7 уточните совместимость по серийному номеру машины.', 'For CAT 777 and 785-7, confirm fit using the machine serial number.'],
  example: ['Пример исполнения', 'Illustrative example'],
  details: ['Подробнее', 'View details']
};

const sectors = [
  ['Горнодобывающая промышленность', 'Mining', 'M3 16 15 5l7 8 5-4 10 10M2 33l12-13 6 7 5-4 12 10M3 25l5-5m8-8 4 6m9-3 3 4'],
  ['Строительство и инфраструктура', 'Construction and infrastructure', 'M2 34h36M6 34V13h8v21m0-24 14-6v30M19 15h4m-4 6h4m-4 6h4m5-10h6v17'],
  ['Нефть и газ', 'Oil and gas', 'M2 34h36M11 34l8-19 8 19m-13-6h10M5 13l29-8 2 6-30 8zM7 19v15m25-22v15m-3 0h6v7'],
  ['Железные и автомобильные дороги', 'Rail and road transport', 'M8 21V10Q8 4 14 4h12q6 0 6 6v11q0 6-6 6H14q-6 0-6-6ZM8 17h24m-12 0V9M8 9h24M15 27l-7 9m17-9 7 9m-20-5h16M14 22h1m10 0h1'],
  ['Металлургия и обогащение', 'Metallurgy and mineral processing', 'M3 34V17l10-6v6l10-6v7l6-4 1-10h4l2 30zM9 24h3m6 0h3m6 0h3M9 29h3m6 0h3m6 0h3'],
  ['Спасательные службы', 'Emergency services', 'm20 3 14 5v10c0 9-6 14-14 19C12 32 6 27 6 18V8zM20 12v13m-6.5-6.5h13']
];
const slides = [
  {
    name: ['Карьерный самосвал', 'Mining haul truck'],
    tag: copy.tag, first: copy.h1, second: copy.h2, action: copy.go
  },
  {
    name: ['Сиденье на подвеске', 'Suspension seat'],
    alt: ['Сиденье с подлокотниками и подвеской в кабине спецтехники', 'Suspension seat with armrests inside a machine cab'],
    tag: copy.cab,
    first: ['Сиденья для', 'Heavy equipment'],
    second: ['операторов', 'seating'],
    action: ['Смотреть сиденья', 'Explore seats'], category: 'seats'
  },
  {
    name: ['Обнаружение людей', 'Pedestrian detection'],
    alt: ['Камера заднего вида трактора выделяет рамкой работника в каске', 'A detection box highlights a worker behind the tractor in the rear camera’s field of view'],
    tag: copy.safety,
    first: ['Контроль', 'Blind spot'],
    second: ['слепых зон', 'monitoring'],
    action: ['Системы обзора', 'Explore safety systems'], category: 'vision'
  }
];

const params = new URLSearchParams(location.search);
const standalone = !!($('#home') && $('#catalog'));
const inCatalog = standalone ? params.get('page') === 'catalog' : !!$('#catalog');
if (standalone) {
  $(inCatalog ? '#home' : '#catalog').remove();
  document.body.classList.toggle('catalog-page', inCatalog);
}
let lang = 0;
try { lang = localStorage.getItem('rtc-lang') === '1' ? 1 : 0; } catch {}
if (location.protocol === 'file:' && params.has('lang')) lang = Number(params.get('lang') === 'en');
let slide = 0;
const dialog = $('dialog');
const search = $('.search input');
const upLink = $('.up');
function updateUpLink() {
  const onFirstScreen = window.scrollY < window.innerHeight;
  if (upLink.inert !== onFirstScreen) upLink.inert = onFirstScreen;
}
window.addEventListener('scroll', updateUpLink, {passive:true});
window.addEventListener('resize', updateUpLink);
window.addEventListener('pageshow', updateUpLink);
updateUpLink();

const icon = '<svg class="diagonal" aria-hidden="true"><use href="#arrow"/></svg>';
const byId = id => catalog.find(category => category.id === (id === 'accessories' ? 'vision' : id));
const imageSrc = name => 'assets/catalog/' + name + '.webp';
const t = key => copy[key][lang];
const two = number => String(number).padStart(2, '0');

// File URLs may use separate storage per page. Carry the language across links.
function url(page, hash = '') {
  const args = new URLSearchParams();
  if (standalone && page === 'catalog') args.set('page', 'catalog');
  if (location.protocol === 'file:') args.set('lang', lang ? 'en' : 'ru');
  const file = standalone ? location.pathname.split('/').pop() : page + '.html';
  return file + (args.size ? '?' + args : '') + hash;
}

function setSlide(number) {
  slide = (number + slides.length) % slides.length;
  const current = slides[slide];
  $$('.scene img').forEach((image, i) => {
    image.classList.toggle('current', slide === i);
    image.setAttribute('aria-hidden', i !== slide);
    image.alt = (slides[i].alt || slides[i].name)[lang];
  });
  $$('.hero-descriptions p').forEach((p, i) => p.classList.toggle('current', slide === i));
  for (const [key, text] of Object.entries({tag:current.tag, h1:current.first, h2:current.second, go:current.action})) {
    $('.copy [data-t="' + key + '"]').textContent = text[lang];
  }
  $('.copy a').href = url('catalog', current.category ? '#' + current.category : '');
  $('.progress b').textContent = two(slide + 1);
  $('.progress i').style.transform = 'translateX(' + slide * 100 + '%)';
  $('.vehicle').textContent = current.name[lang];
}

function render() {
  document.documentElement.lang = lang ? 'en' : 'ru';
  document.title = inCatalog ? t('products') + ' — RTC Solution' : 'RTC Solution — ' + t('h1') + ' ' + t('h2');
  $$('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  $$('.language button').forEach((button, i) => button.setAttribute('aria-pressed', i === lang));
  $('.burger').setAttribute('aria-label', t('menu'));
  $$('a.logo').forEach(a => a.href = inCatalog ? url('index') : '#top');
  for (const key of ['about','industries']) {
    $('nav [data-t="'+key+'"]').href = inCatalog ? url('index','#'+key) : '#'+key;
  }
  $('nav [data-t="products"]').href = url('catalog');
  if (inCatalog) {
    $('.crumbs a:first-child').href = url('index');
    $('.crumbs a[data-t="products"]').href = url('catalog');
    search.placeholder = t('search');
    search.setAttribute('aria-label', t('search'));
    $$('.close').forEach(button => button.setAttribute('aria-label',t('close')));
    $('#cards').innerHTML = catalog.map(c =>
      `<a class="card" href="#${c.id}"><img src="${imageSrc(c.cover)}" alt=""><span>${c.title[lang]}</span>${icon}</a>`
    ).join('');
    renderListing();
  } else {
    $('#prev').setAttribute('aria-label',t('previous'));
    $('#next').setAttribute('aria-label',t('next'));
    $('.all-products').href = url('catalog');
    $('.ranges').innerHTML = catalog.map(c => {
      const link = url('catalog', '#' + c.id);
      const photo = c.id === 'signals' ? ['red','wired','blue'] : [c.cover];
      return `<article class="range">
        <div class="range-art ${c.id}" aria-hidden="true">
          ${photo.map(img => `<img src="${imageSrc(img)}" alt="" loading="lazy">`).join('')}
        </div>
        <div class="range-info">
          <h3>${c.title[lang]}</h3>
          <p>${c.intro[lang]}</p>
          <a class="learn" href="${link}" aria-label="${t('learn')} — ${c.title[lang]}">${t('learn')}<svg><use href="#arrow"/></svg></a>
        </div>
      </article>`;
    }).join('');
    $('.industry-grid').innerHTML = sectors.map(row =>
      `<div><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${row[2]}"/></svg><span>${row[lang]}</span></div>`
    ).join('');
    setSlide(slide);
  }
}

let categoryId = location.hash.slice(1);
function renderListing() {
  const normalize = str => str.toLowerCase().replace(/ё/g, 'е').replace(/[\s-]+/g, '');
  const words = search.value.split(/\s+/).map(normalize).filter(Boolean);
  const searching = words.length > 0;
  const selected = searching ? null : byId(categoryId);
  const overview = !selected && !searching;
  const heading = searching ? t('found') : selected ? selected.title[lang] : t('categories');
  $('#listing-title').textContent = heading;
  $('.crumb-category').textContent = overview ? '' : '/  ' + heading;
  $('#cards').hidden = !overview;
  $('#filters').hidden = !selected;
  $('#items').hidden = overview;
  $('#items').dataset.category = selected?.id || '';
  if (selected) {
    $('#filters').innerHTML = `<a href="#browse"><svg class="back"><use href="#arrow"/></svg>${t('all')}</a>` +
      catalog.map(c => `<a href="#${c.id}" ${selected === c ? 'aria-current="page"' : ''}>${c.title[lang]}</a>`).join('');
  }
  const subgroup = $('#subgroup');
  const types = selected ? [...new Map(selected.items.filter(i => i.section).map(i => [i.section[0], i.section])).values()] : [];
  const type = subgroup.dataset.category === selected?.id ? subgroup.value : '';
  subgroup.hidden = types.length < 2;
  subgroup.dataset.category = selected?.id || '';
  subgroup.setAttribute('aria-label',t('allTypes'));
  subgroup.innerHTML = '<option value="">' + t('allTypes') + '</option>' +
    types.map(pair => `<option value="${pair[0]}">${pair[lang]}</option>`).join('');
  subgroup.value = type;
  if (overview) { $('#items').replaceChildren(); return; }
  const groups = selected ? [selected] : catalog;
  const cards = groups.flatMap(c => c.items.map((item, index) => {
    if (type && item.section?.[0] !== type) return '';
    const terms = [...c.title, ...(item.section || []), ...item.name, ...item.description, item.keywords, item.model].map(normalize);
    if (!words.every(word => terms.some(term => term.includes(word)))) return '';
    const groupTitle = !searching && !type && item.section && item.section[0] !== c.items[index-1]?.section?.[0]
      ? `<h3 class="group-title">${item.section[lang]}</h3>` : '';
    return `${groupTitle}<button class="product" data-id="${c.id}" data-index="${index}" aria-haspopup="dialog">
      <span class="thumbnail"><img class="${item.image || c.cover}" src="${imageSrc(item.image || c.cover)}" alt=""></span>
      <span class="item-title">${item.name[lang]}</span>
      <span class="more">${t('details')}${icon}</span>
    </button>`;
  })).join('');
  $('#items').innerHTML = cards || `<div class="empty">${t('empty')} <button id="reset">${t('reset')}</button></div>`;
}

function showProduct(category, index) {
  const item = category.items[index];
  const image = item.image || category.cover;
  const example = !item.image || ['light','ls500-white','pl300','tl200','gd500','pl200','chock','camera','joystick','climate','dms','excavator-seat','back-support','tall-tank','flat-tank'].includes(image);
  const zoom = item.image ? `<button type="button" class="zoom-photo" aria-label="${t('zoom')}" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/></svg>
  </button>` : '';
  $('.photo').innerHTML = `<img class="${image}" src="${imageSrc(image)}" alt="">
    ${zoom}
    ${example ? '<figcaption>' + t('example') + '</figcaption>' : ''}`;
  $('.dialog-head span').textContent = category.title[lang];
  $('#product-title').textContent = item.name[lang];
  $('.product-info p').textContent = item.description[lang];
  $('.product-info small').textContent = category.id === 'seats' && index < 6 ? t('seatNote') : '';
  const ref = item.name[lang] + (item.model && !item.model.includes(' / ') ? ' (' + item.model + ')' : '');
  const text = lang ? 'Hello RTC Solution, could you confirm the options and availability for ' + ref + '?' :
    'Здравствуйте! Меня интересует «' + ref + '». Подскажите, пожалуйста, варианты комплектации и наличие.';
  $('dialog .wa').href = 'https://wa.me/77473680687?text=' + encodeURIComponent(text);
  dialog.showModal();
  $('.dialog-main').scrollTop = 0;
}

function menu(open) {
  $('.burger').setAttribute('aria-expanded', open);
  $('header').classList.toggle('expanded', open);
}
document.addEventListener('click', event => {
  menu(!!event.target.closest('.burger') && !$('header').classList.contains('expanded'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('header').classList.contains('expanded')) {
    menu(false);
    $('.burger').focus();
  }
});
$$('.language button').forEach((button, i) => button.onclick = () => {
  lang = i;
  try { localStorage.setItem('rtc-lang', lang); } catch {}
  render();
});

if (inCatalog) {
  search.addEventListener('input', renderListing);
  $('#subgroup').addEventListener('change', renderListing);
  $('#items').addEventListener('click', e => {
    const btn = e.target.closest('.product');
    if (btn) showProduct(byId(btn.dataset.id), Number(btn.dataset.index));
    if (e.target.id === 'reset') { search.value = ''; renderListing(); search.focus(); }
  });
  const viewer = $('.photo-viewer');
  viewer.addEventListener('click', () => viewer.close());
  dialog.addEventListener('click', e => {
    if (e.target.closest('.zoom-photo')) {
      const photo = viewer.querySelector('img');
      photo.className = $('.photo img').className;
      photo.src = $('.photo img').src;
      photo.alt = $('#product-title').textContent;
      viewer.showModal();
    }
    if (e.target === dialog || e.target.closest('.close')) dialog.close();
  });
  window.addEventListener('hashchange', () => {
    if (viewer.open) viewer.close();
    if (dialog.open) dialog.close();
    if (location.hash === '#contacts' || location.hash === '#top') return;
    categoryId = location.hash.slice(1);
    search.value = '';
    renderListing();
    $('#browse').scrollIntoView();
  });
} else {
  $('#prev').onclick = () => setSlide(slide - 1);
  $('#next').onclick = () => setSlide(slide + 1);
  let touch;
  $('.hero').addEventListener('touchstart', e => { touch = e.touches[0]; }, {passive:true});
  $('.hero').addEventListener('touchend', e => {
    if (!touch) return;
    const dx = touch.clientX - e.changedTouches[0].clientX;
    const dy = touch.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) setSlide(slide + Math.sign(dx));
    touch = null;
  });
}
render();
if (!inCatalog && location.hash === '#catalog') location.replace(url('catalog'));
