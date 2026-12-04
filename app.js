'use strict';

const projects = {
  bullethq: {
    name: 'BulletHQ', number: '01', country: 'Ірландія', type: 'Повна розробка',
    works: ['full'], technologies: ['WordPress', 'PHP', 'ACF', 'Flexible Content', 'HTML / CSS', 'JavaScript'],
    title: 'Full-stack WordPress із власним Page Builder',
    context: 'Маркетинговий сайт сервісу бухгалтерського обліку для ірландського бізнесу. Проєкт реалізований у межах співпраці з вебагентством Rocket Company.',
    role: 'Самостійна реалізація frontend та backend WordPress-сайту — від верстки до розгортання на сервері.',
    contributions: ['Верстка та адаптивна реалізація frontend.', 'Інтеграція frontend у WordPress і налаштування backend.', 'Індивідуальний Page Builder на ACF Flexible Content: структура модулів та їх відображення на сайті.', 'Розгортання WordPress-сайту на сервері.'],
    note: 'Опис стосується WordPress-сайту BulletHQ. Бухгалтерський продукт, який він представляє, є контекстом проєкту.',
    stack: ['WordPress', 'PHP', 'ACF Pro', 'Flexible Content', 'HTML / CSS', 'JavaScript'],
    tools: [], stackNote: 'ACF Flexible Content використаний для індивідуального конструктора сторінок.',
    url: 'https://www.bullethq.ie/', domain: 'bullethq.ie', cover: 'assets/bullethq-desktop.png',
    images: [
      { src: 'assets/bullethq-desktop.png', title: 'Головна · Desktop', caption: 'Підготовлений скриншот десктопної головної сторінки BulletHQ.', detail: 'Frontend та інтеграція у WordPress.' },
      { src: 'assets/bullethq-mobile.png', title: 'Головна · Mobile', caption: 'Підготовлений скриншот мобільної головної сторінки BulletHQ.', detail: 'Мобільне відображення сайту.' },
      { src: 'assets/bullethq-guides.png', title: 'Accounting Guides', caption: 'Підготовлений скриншот розділу Accounting Guides сайту BulletHQ.', detail: 'Внутрішній розділ сайту.' }
    ], next: 'hs-medspa'
  },
  'hs-medspa': {
    name: 'HS MedSpa Tysons', number: '02', country: 'США', type: 'Розвиток наявного сайту',
    works: ['improvements', 'blog'], technologies: ['WordPress', 'PHP', 'ACF', 'WP Rocket', 'Figma'],
    title: 'Новий блог. Технічний розвиток сайту.',
    context: 'Наявний WordPress-сайт клініки естетичних послуг у США. Моя участь — розробка нового розділу блогу, оновлення та подальші доопрацювання.',
    role: 'Розробка блогу та frontend/backend-доопрацювання наявного WordPress-сайту.',
    contributions: ['Самостійна розробка та інтеграція розділу блогу.', 'Оновлення наявного сайту та виправлення помилок.', 'Коригування оформлення й функціональності наявних елементів: слайдера, пунктів меню та футера.'],
    note: 'Сайт уже існував на початку робіт. Розробка блогу та перелічені доопрацювання — мій внесок; первинне створення всього сайту до цього кейсу не належить.',
    stack: ['WordPress', 'PHP', 'ACF'], tools: ['WP Rocket', 'Figma'],
    stackNote: 'WP Rocket та Figma зазначені в матеріалах проєкту. Окремі вимірювання продуктивності або бізнес-результатів не наводяться.',
    url: 'https://medspatysons.com/', domain: 'medspatysons.com', cover: 'assets/medspa-home.png',
    images: [
      { src: 'assets/medspa-home.png', title: 'Головна сторінка', caption: 'Загальний вигляд наявного сайту HS MedSpa Tysons — контекст проєкту.', detail: 'Контекст наявного сайту; авторство всього сайту не заявляється.' },
      { src: 'assets/medspa-blog.png', title: 'Розділ Blog', caption: 'Розділ блогу HS MedSpa Tysons — моя розробка та інтеграція.', detail: 'Мій внесок: розробка та інтеграція блогу.' }
    ], next: 'bullethq'
  }
};

Object.assign(projects, archiveProjects);
projects.bullethq.works.push('frontend', 'backend');
projects['hs-medspa'].works.push('frontend');
const projectIds = Object.keys(projects);
projectIds.forEach((id, index) => {
  projects[id].number = String(index + 1).padStart(2, '0');
  projects[id].next = projectIds[(index + 1) % projectIds.length];
});

function renderProjectCards() {
  document.querySelector('#project-grid').innerHTML = projectIds.map(id => {
    const p = projects[id];
    const cardScreenshot = id === 'hs-medspa' ? p.images[1] : p.images[0];
    const image = p.cover
      ? `<div class="image-browser"><span class="browser-bar"><i></i><i></i><i></i><span>${p.archive ? 'Архівний скриншот' : p.domain}</span></span><img src="${cardScreenshot.src}" alt="${cardScreenshot.caption}" loading="lazy"></div>`
      : `<div class="archive-visual"><span>АРХІВНИЙ ОПИС</span><strong>${p.coverWords.join('<br>')}</strong><small>Без скриншотів у цьому кейсі</small></div>`;
    const tags = p.stack.length ? p.stack.slice(0, 3) : [p.type, 'Архівний опис'];
    return `<article class="project-card" data-project="${id}">
      <a href="#case/${id}" class="project-image ${id === 'bullethq' ? 'bullet-image' : id === 'hs-medspa' ? 'medspa-image' : `tone-${p.tone}`}" aria-label="Переглянути кейс ${p.name}"><span class="project-index">${p.number} / ${p.archive ? 'АРХІВ · ' + p.year : p.country.toUpperCase()}</span>${image}<span class="image-arrow" aria-hidden="true">↗</span></a>
      <div class="project-heading"><div><p class="project-type">${p.team ? p.team.toUpperCase() + ' / ' : ''}${p.type.toUpperCase()}</p><h3><a href="#case/${id}">${p.name}</a></h3></div><span class="project-number">${p.number}</span></div>
      <p class="project-summary">${p.summary || (id === 'bullethq' ? 'Від верстки до розгортання. Власний Page Builder на ACF Flexible Content і реалізація frontend та backend.' : 'Самостійна розробка блогу та технічний розвиток наявного сайту: оновлення, виправлення й доопрацювання інтерфейсу.')}</p>
      ${tagMarkup(tags)}<a class="case-link" href="#case/${id}">Детальніше про внесок <span aria-hidden="true">↗</span></a>
    </article>`;
  }).join('');
}

const homeView = document.querySelector('#home-view');
const caseView = document.querySelector('#case-view');
const menu = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const technology = document.querySelector('#technology');
const projectSearch = document.querySelector('#project-search');
const chips = [...document.querySelectorAll('[data-work]')];
const lightbox = document.querySelector('#lightbox');
let work = 'all';
let currentCase = null;
let currentImage = 0;
let galleryTrigger = null;

function closeMenu() {
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Відкрити меню');
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
});
menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });

function updateFilters() {
  let visible = 0;
  const search = projectSearch.value.trim().toLocaleLowerCase('uk');
  document.querySelectorAll('[data-project]').forEach(card => {
    const project = projects[card.dataset.project];
    const searchable = [project.name, project.type, project.title, project.summary || '', project.role, ...project.contributions, ...project.technologies].join(' ').toLocaleLowerCase('uk');
    const matches = (work === 'all' || project.works.includes(work)) && (technology.value === 'all' || project.technologies.includes(technology.value)) && (!search || searchable.includes(search));
    card.hidden = !matches;
    if (matches) visible++;
  });
  chips.forEach(chip => {
    const active = chip.dataset.work === work;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('#result-count').textContent = `Показано ${visible} з ${projectIds.length} проєктів`;
  document.querySelector('#empty-state').hidden = visible !== 0;
  document.querySelector('#reset-filters').hidden = work === 'all' && technology.value === 'all' && !search;
}
chips.forEach(chip => chip.addEventListener('click', () => { work = chip.dataset.work; updateFilters(); }));
technology.addEventListener('change', updateFilters);
projectSearch.addEventListener('input', updateFilters);
function resetFilters() { work = 'all'; technology.value = 'all'; projectSearch.value = ''; updateFilters(); }
document.querySelector('#reset-filters').addEventListener('click', resetFilters);
document.querySelector('#empty-reset').addEventListener('click', resetFilters);

function tagMarkup(tags) { return `<div class="tag-list">${tags.map(tag => `<span>${tag}</span>`).join('')}</div>`; }

function renderCase(id) {
  const p = projects[id];
  currentCase = id;
  caseView.innerHTML = `
    <a class="case-back" href="#projects"><span aria-hidden="true">←</span> Усі проєкти</a>
    <div class="case-topline"><p class="eyebrow">КЕЙС ${p.number} / ${p.country.toUpperCase()}</p><span>${p.archive ? 'АРХІВ · ' + p.year : 'WORDPRESS'} · ${p.type.toUpperCase()}</span></div>
    <h1 class="case-title" id="case-title" tabindex="-1">${p.name}</h1>
    <p class="case-subtitle">${p.title}</p>
    ${p.team ? `<p class="case-team">Реалізація: <strong>${p.team}</strong><span>Мій внесок: тільки backend · без HTML-верстки</span></p>` : ''}
    <div class="case-overview"><div><span class="detail-label">Моя роль</span><p>${p.role}</p></div><div><span class="detail-label">Тип участі</span><p>${p.type}</p></div><div><span class="detail-label">${p.archive ? 'Джерело опису' : 'Сайт проєкту'}</span><p><a class="external-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.domain} ↗</a></p></div></div>
    ${p.archive ? `<p class="case-archive-date">Архівна публікація · ${p.year}. Рік стосується запису в портфоліо.</p>` : ''}
    ${p.cover ? `<div class="case-cover ${id === 'hs-medspa' ? 'medspa-cover' : ''} tone-${p.tone || 'sage'}"><button data-gallery="0" aria-label="Збільшити головний скриншот ${p.name}"><img src="${p.cover}" alt="${p.images[0].caption}"><span class="cover-label">Відкрити скриншот <span aria-hidden="true">⤢</span></span></button></div>` : `<div class="text-case-cover tone-${p.tone}"><span class="eyebrow">АРХІВНИЙ ОПИС РОБІТ</span><p>${p.coverWords.join(' · ')}</p></div>`}
    <div class="case-sections"><section><p class="eyebrow">КОНТЕКСТ</p><h2>Про проєкт</h2><p>${p.context}</p><p class="case-note">${p.note}</p></section><section><p class="eyebrow">ОСОБИСТИЙ ВНЕСОК</p><h2>Що я реалізував</h2><ul class="contribution-list">${p.contributions.map(item => `<li>${item}</li>`).join('')}</ul></section></div>
    <section class="case-stack"><h2>Технології та інструменти</h2><div class="stack-grid"><div><h3>${p.stack.length ? 'Стек реалізації' : 'Стек у джерелі не уточнено'}</h3>${tagMarkup(p.stack)}<p>${p.stackNote}</p></div>${p.tools.length ? `<div><h3>Також у матеріалах проєкту</h3>${tagMarkup(p.tools)}</div>` : ''}</div></section>
    ${p.images.length ? `<section class="gallery-section" aria-label="Скриншоти ${p.name}"><div class="section-heading"><h2>Проєкт у деталях<span class="muted"> / ${String(p.images.length).padStart(2, '0')}</span></h2><p class="section-intro">${p.galleryLabel || (p.archive ? 'Архівні скриншоти з Freelance.ua' : 'Підготовлені скриншоти · 15.10.2026')}<br>Натисніть на зображення для перегляду.</p></div><div class="gallery-grid ${p.images.length === 2 ? 'two' : p.images.length === 1 ? 'single' : ''}">${p.images.map((img, i) => `<figure class="gallery-item"><button class="gallery-button" data-gallery="${i}" aria-label="Збільшити: ${img.title}"><img src="${img.src}" alt="${img.caption}" loading="lazy"><span class="gallery-expand" aria-hidden="true">⤢</span></button><figcaption>${img.title}<span>${img.detail}</span></figcaption></figure>`).join('')}</div></section>` : '<p class="no-images-note">Кейс представлений архівним описом робіт без скриншотів.</p>'}
    <a href="#case/${p.next}" class="case-next"><div><p>НАСТУПНИЙ КЕЙС</p><h3>${projects[p.next].name}</h3></div><span aria-hidden="true">↗</span></a>`;
  caseView.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => openGallery(Number(button.dataset.gallery), button)));
}

function route() {
  closeMenu();
  if (lightbox.open) lightbox.close();
  const hash = location.hash.slice(1);
  const id = hash.startsWith('case/') ? hash.slice(5) : null;
  const isCase = id !== null && Object.hasOwn(projects, id);
  homeView.hidden = isCase;
  caseView.hidden = !isCase;
  menu.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === location.hash || (isCase && a.hash === '#projects')));
  if (isCase) {
    renderCase(id);
    document.title = `${projects[id].name} — Yakiv Balakirev`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('#case-title').focus({ preventScroll: true });
  } else {
    currentCase = null;
    document.title = 'Yakiv Balakirev — WordPress Developer';
    if (hash && hash !== 'home') {
      const target = document.getElementById(hash);
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
      else window.scrollTo({ top: 0, behavior: 'instant' });
    } else window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
window.addEventListener('hashchange', route);

function displayImage() {
  const p = projects[currentCase];
  const img = p.images[currentImage];
  document.querySelector('#lightbox-image').src = img.src;
  document.querySelector('#lightbox-image').alt = img.caption;
  document.querySelector('#lightbox-title').textContent = `${p.name} · ${img.title}`;
  document.querySelector('#lightbox-caption').textContent = img.caption;
  document.querySelector('#lightbox-counter').textContent = `СКРИНШОТ ${currentImage + 1} / ${p.images.length}`;
}
function openGallery(index, trigger) {
  currentImage = index;
  galleryTrigger = trigger;
  displayImage();
  lightbox.showModal();
  document.body.classList.add('modal-open');
  document.querySelector('#close-lightbox').focus();
}
function changeImage(direction) {
  const count = projects[currentCase].images.length;
  currentImage = (currentImage + direction + count) % count;
  displayImage();
}
document.querySelector('#close-lightbox').addEventListener('click', () => lightbox.close());
document.querySelector('#prev-image').addEventListener('click', () => changeImage(-1));
document.querySelector('#next-image').addEventListener('click', () => changeImage(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  if (galleryTrigger?.isConnected) galleryTrigger.focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  if (lightbox.open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    e.preventDefault();
    changeImage(e.key === 'ArrowRight' ? 1 : -1);
  }
  if (e.key === 'Escape') closeMenu();
});
renderProjectCards();
updateFilters();
route();
