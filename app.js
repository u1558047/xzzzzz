const works = [
  {title:'港邊的日常採集',author:'林宥辰・陳以安',year:2025,category:'地方創生',desc:'以基隆正濱漁港為田野，記錄港邊生活的色彩、聲音與人情，將採集轉化為一本地方感官誌。',image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85',tone:'sunset'},
  {title:'島嶼字體計畫',author:'周子晴',year:2025,category:'品牌設計',desc:'從台灣老街招牌與手寫字跡出發，發展一套屬於島嶼日常的中文字體與識別系統。',image:'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85',tone:'type'},
  {title:'記憶的植物學',author:'黃柏勳・張芸瑄',year:2024,category:'視覺藝術',desc:'採集家族記憶裡的植物，透過版畫與口述故事，重新描繪人與土地之間的親密關係。',image:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85',tone:'botanic'},
  {title:'一張桌子的時間',author:'許文心',year:2024,category:'策展企劃',desc:'以一張老木桌串連六個家庭的飲食記憶，打造一場可以坐下來聽故事的參與式展覽。',image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',tone:'table'},
  {title:'山線・慢行指南',author:'吳承恩・蔡佳玲',year:2023,category:'地方創生',desc:'重新整理台中山城的步行路徑，以地方店家、老屋與山線風景，編寫一份慢旅提案。',image:'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85',tone:'mountain'},
  {title:'市場聲音採集所',author:'鄭品妤',year:2022,category:'文化研究',desc:'採集傳統市場裡的叫賣、切菜與問候聲，將無形的生活文化轉譯為可互動的聲音地圖。',image:'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=85',tone:'market'},
  {title:'紙上風景：老城新生',author:'陳怡蓁',year:2021,category:'視覺藝術',desc:'以手工紙與拓印技法描繪老城牆面的時間紋理，思考城市更新如何保留生活的痕跡。',image:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85',tone:'paper'},
  {title:'在地好物研究室',author:'賴奕廷・林子涵',year:2020,category:'品牌設計',desc:'陪伴在地小農盤點產品故事與產地特色，打造讓地方好物被看見的品牌包裝與體驗。',image:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85',tone:'produce'},
  {title:'遷徙的餐桌',author:'王可欣',year:2019,category:'策展企劃',desc:'從新住民家庭的餐桌出發，邀請不同背景的創作者分享食譜、遷徙與家的故事。',image:'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=85',tone:'food'}
];

const grid = document.querySelector('#work-grid');
const search = document.querySelector('#search-input');
const category = document.querySelector('#category-filter');
const year = document.querySelector('#year-filter');
const count = document.querySelector('#result-count');
const noResults = document.querySelector('#no-results');
const dialog = document.querySelector('#work-dialog');
const dialogContent = document.querySelector('#dialog-content');

works.forEach(work => { if (![...year.options].some(option => option.value === String(work.year))) year.add(new Option(`${work.year} 年`, work.year)); });

function renderWorks() {
  const query = search.value.trim().toLocaleLowerCase();
  const visible = works.filter(work => {
    const text = `${work.title} ${work.author} ${work.category} ${work.desc}`.toLocaleLowerCase();
    return (!query || text.includes(query)) && (category.value === 'all' || work.category === category.value) && (year.value === 'all' || String(work.year) === year.value);
  });
  count.innerHTML = `精選作品 <b>${String(visible.length).padStart(2,'0')}</b>`;
  noResults.hidden = visible.length > 0;
  grid.innerHTML = visible.map(work => `<article class="work-card" tabindex="0" role="button" aria-label="查看作品：${work.title}" data-title="${work.title}"><div class="work-image"><span>${work.category}</span><img src="${work.image}" alt="${work.title}作品視覺" loading="lazy"></div><div class="work-meta"><span>${work.author}</span><span>${work.year}</span></div><h3>${work.title}</h3><p>${work.desc.slice(0,34)}…</p></article>`).join('');
  grid.querySelectorAll('.work-card').forEach(card => {
    const open = () => showWork(works.find(work => work.title === card.dataset.title));
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
}
function showWork(work) {
  dialogContent.innerHTML = `<img class="dialog-art" src="${work.image}" alt="${work.title}作品視覺"><span class="tag">${work.category}　/　${work.year}</span><h2>${work.title}</h2><p>${work.desc}</p><div class="dialog-author">創作者　${work.author}</div>`;
  dialog.showModal();
}
search.addEventListener('input', renderWorks);
category.addEventListener('change', renderWorks);
year.addEventListener('change', renderWorks);
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); } });
const menuButton = document.querySelector('.menu-toggle');
menuButton.addEventListener('click', () => { const nav = document.querySelector('.main-nav'); const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', open); });
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => { document.querySelector('.main-nav').classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }));
renderWorks();
