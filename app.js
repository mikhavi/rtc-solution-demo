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
  learn: ['Открыть презентацию', 'View presentation'],
  download: ['Скачать PDF', 'PDF (RU)'],
  page: ['Номер слайда', 'Slide number'],
  expand: ['Полный экран', 'Full screen'],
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
let lang = 0;
try { lang = localStorage.getItem('rtc-lang') === '1' ? 1 : 0; } catch {}
if (location.protocol === 'file:' && params.has('lang')) lang = Number(params.get('lang') === 'en');
let slide = 0;
const upLink = $('.up');
function updateUpLink() {
  const onFirstScreen = window.scrollY < window.innerHeight;
  if (upLink.inert !== onFirstScreen) upLink.inert = onFirstScreen;
}
window.addEventListener('scroll', updateUpLink, {passive:true});
window.addEventListener('resize', updateUpLink);
window.addEventListener('pageshow', updateUpLink);
updateUpLink();

const t = key => copy[key][lang];
const two = number => String(number).padStart(2, '0');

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
  $('.copy a').href = '#' + (current.category || 'products');
  if (current.category) $('.copy a').setAttribute('aria-haspopup','dialog');
  else $('.copy a').removeAttribute('aria-haspopup');
  $('.progress b').textContent = two(slide + 1);
  $('.progress i').style.transform = 'translateX(' + slide * 100 + '%)';
  $('.vehicle').textContent = current.name[lang];
}

function render() {
  document.documentElement.lang = lang ? 'en' : 'ru';
  document.title = 'RTC Solution — ' + t('h1') + ' ' + t('h2');
  $$('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  $$('.language button').forEach((button, i) => button.setAttribute('aria-pressed', i === lang));
  $('.burger').setAttribute('aria-label', t('menu'));
  $('#prev').setAttribute('aria-label',t('previous'));
  $('#next').setAttribute('aria-label',t('next'));
  $('.ranges').innerHTML = presentations.map(c => {
    const photos = c.id==='lights' ? ['heavy','compact'] : [c.cover];
    const action = lang && c.id==='lights' ? 'View presentation (RU)' : t('learn');
    return `<article class="range">
      <div class="range-art ${c.id}" aria-hidden="true">
        ${photos.map(img=>`<img src="${picture(img)}" alt="" loading="lazy">`).join('')}
      </div>
      <div class="range-info">
        <h3>${c.title[lang]}</h3>
        <p>${c.intro[lang]}</p>
        <a class="learn" href="#${c.id}" aria-haspopup="dialog" aria-label="${action} — ${c.title[lang]}">${action}<svg><use href="#arrow"/></svg></a>
      </div>
    </article>`;
  }).join('');
  $('.industry-grid').innerHTML = sectors.map(row =>
    `<div><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${row[2]}"/></svg><span>${row[lang]}</span></div>`
  ).join('');
  setSlide(slide);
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

const folder = 'assets/presentations/';
function media(file) { return folder + file; }
const picture = name => media(name + '.webp');
const reader = $('.reader');
const screenBox = $('.screen');
const scrub = $('.reader-tools input');
const fromHash = () => {
  const key = location.hash.slice(1);
  return presentations.find(show => show.id === (key === 'signals' ? 'lights' : key === 'accessories' ? 'vision' : key));
};
let activeShow;
let pageIndex = 0;

function sheet(show, n, l) {
  const page = show.pages[n];
  if (page.art) return `<img class="original" src="${picture(page.art)}" alt="${page.heading[l]}">`;
  const cover = page.type === 'cover';
  const end = page.type === 'contacts';
  const brand = '<div class="stamp">RTC SOLUTION</div>';
  const pageNo = n ? `<span class="folio">${n+1}</span>` : '';
  let content;
  if (cover || end) {
    const message = end
      ? `<h2>${copy.contacts[l]}</h2><p>${show.request[l]}</p>
         <div class="business">+7 747 368 06 87<br>sales@rtcsolution.kz</div>`
      : `<h2>${show.heading[l]}</h2><ul>${show.topics.map(item=>`<li>${item[l]}</li>`).join('')}</ul>`;
    content = `<div class="opening"><div>${message}</div><img src="${picture(show.cover)}" alt=""></div>`;
  } else {
    const items = page.features.map(item => {
      const title = item.name[l] !== page.heading[l] ? `<h3>${item.name[l]}</h3>` : '';
      return `<section class="feature"><div class="plate ${item.pic}"><img src="${picture(item.pic)}" alt="${item.name[l]}"></div>
        <div>${title}<p>${item.text[l]}</p></div></section>`;
    }).join('');
    content = `<h2>${page.heading[l]}</h2><div class="features count-${page.features.length}">${items}</div>
      ${page.note ? `<div class="footnote">${page.note[l]}</div>` : ''}`;
  }
  return `<article class="sheet ${page.type || 'content'}" style="background-image:url('${picture(page.type ? 'cover' : 'body')}')">${brand}${content}${pageNo}</article>`;
}

function drawPage(index) {
  const total = activeShow.pages.length;
  pageIndex = Math.max(0,Math.min(total-1,index));
  const page = activeShow.pages[pageIndex];
  screenBox.innerHTML = sheet(activeShow,pageIndex,lang);
  $('.caption').textContent = page.art ? page.heading[lang] : '';
  $('.reader-content').scrollTop = 0;
  $('.reader-tools output').textContent = (pageIndex+1)+' / '+total;
  scrub.max = total;
  scrub.value = pageIndex+1;
  $('.page-back').disabled = !pageIndex;
  $('.page-next').disabled = pageIndex===total-1;
  $('.reader-tools output').setAttribute('aria-label',page.heading?.[lang] || activeShow.title[lang]);
}

function syncReader() {
  const show = fromHash();
  if (!show) {
    if (reader.open) reader.close();
    return;
  }
  activeShow = show;
  $('#reader-title').textContent = show.title[lang];
  const file = show.id+'.pdf';
  $('.pdf').href = media(file);
  $('.pdf').download = 'RTC-Solution-'+file;
  $('.page-back').setAttribute('aria-label',t('previous'));
  $('.page-next').setAttribute('aria-label',t('next'));
  $('.reader-close').setAttribute('aria-label',t('close'));
  $('.expand').setAttribute('aria-label',t('expand'));
  scrub.setAttribute('aria-label',t('page'));
  drawPage(0);
  if (!reader.open) reader.showModal();
}
function dismiss() {
  if (document.fullscreenElement===reader) document.exitFullscreen().catch(()=>{});
  reader.classList.remove('wide');
  if (reader.open) reader.close();
  if (history.state?.presentation) history.back();
  else if (fromHash()) {
    history.replaceState(null,'','#products');
    $('#products').scrollIntoView({behavior:'instant'});
  }
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[aria-haspopup="dialog"]');
  if (!link || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button) return;
  e.preventDefault();
  history.pushState({presentation:true},'',link.hash);
  syncReader();
});
window.addEventListener('hashchange',syncReader);
reader.addEventListener('cancel',e=>{ e.preventDefault(); dismiss(); });
reader.addEventListener('click',e=>{if(e.target===reader) dismiss()});
$('.reader-close').onclick=dismiss;
$('.page-back').onclick=()=>drawPage(pageIndex-1);
$('.page-next').onclick=()=>drawPage(pageIndex+1);
scrub.oninput=()=>drawPage(Number(scrub.value)-1);
document.addEventListener('keydown',e=>{
  if(!reader.open || e.target===scrub) return;
  const target={ArrowLeft:pageIndex-1,ArrowRight:pageIndex+1,Home:0,End:activeShow.pages.length-1}[e.key];
  if(typeof target==='number'){ e.preventDefault();drawPage(target); }
});
$('.expand').onclick=async()=>{
  try {
    if(document.fullscreenElement) await document.exitFullscreen();
    else await reader.requestFullscreen();
  } catch {reader.classList.toggle('wide');}
};
let finger;
$('.reader-content').addEventListener('touchstart',e=>{
  finger=e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
$('.reader-content').addEventListener('touchend',e=>{
  if(!finger || window.visualViewport?.scale>1) return;
  const dx=finger.clientX-e.changedTouches[0].clientX;
  const dy=finger.clientY-e.changedTouches[0].clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4) drawPage(pageIndex+Math.sign(dx));
  finger=null;
},{passive:true});


render();
if (location.hash === '#catalog' || (params.get('page') === 'catalog' && !location.hash)) location.replace('#products');
syncReader();
