// script.js (مُصلَح)
// يحوي قاعدة بيانات Projects ويعرضها حسب القطاع، ويُشغّل الخريطة، البحث، الـ modal، والإحصائيات.

// مفتاح التخزين المحلي
const DATA_KEY = 'giza_projects_v2';

// قاعدة البيانات (مأخوذة ومجهّزة: كل مشروع لديه category, sector, coords)
let db = {
  projects: [
    {id:1, title:"مستشفى إمبابة العام", desc:"تطوير شامل وزيادة السعة ووحدات الطوارئ.", date:"2022", location:"إمبابة", img:"images/hospital1.jpg", category:"completed", sector:"health", coords:[30.0833,31.2010]},
    {id:2, title:"توسعة مستشفى بولاق الدكرور", desc:"إضافة أقسام وجراحة اليوم الواحد.", date:"2021", location:"بولاق", img:"images/hospital2.jpg", category:"completed", sector:"health", coords:[30.0420,31.1850]},
    {id:3, title:"وحدة الغسيل الكلوي للأطفال بمستشفى التحرير العام ", desc:"مركز رعاية أولية ومختبرات.", date:"2022", location:"التحرير", img:"images/hospital3.jpg", category:"completed", sector:"health", coords:[30.0325,31.1980]},
    {id:4, title:"مستشفي 6 اكتوبر", desc:"مستشفي كبير لرعاية المرضي", date:"2023", location:"6 أكتوبر", img:"images/hospital4.jpg", category:"completed", sector:"health", coords:[29.9750,30.9200]},
    {id:5, title:"حملة 100 مليون صحة - الجيزة", desc:"قوافل وفحوصات مجانية للمواطنين.", date:"2019", location:"مراكز الجيزة", img:"images/health.jpg", category:"completed", sector:"health", coords:[30.0050,31.1700]},

    {id:6, title:"إسكان أكتوبر الجديد", desc:"مشروع إسكان اجتماعي متكامل.", date:"2021", location:"6 أكتوبر", img:"images/october-housing.jpg", category:"completed", sector:"housing", coords:[29.9760,30.9166]},
    {id:7, title:"مشروع إسكان حدائق الأهرام", desc:"وحدات سكنية ومرافق.", date:"2020", location:"الهرم", img:"images/housing2.jpg", category:"completed", sector:"housing", coords:[29.9720,31.1250]},
    {id:8, title:"مشروع إسكان الطالبية", desc:"شقق للشباب ومساندة الخريجين.", date:"2022", location:"الطالبية", img:"images/housing3.jpg", category:"completed", sector:"housing", coords:[30.0100,31.1500]},
    {id:9, title:"مدينة الشيخ زايد الجديدة ", desc:"مدينة خلابة و حديثة في منطقة الشيخ زايد", date:"2018", location:"الشيخ زايد", img:"images/slum-rehousnig.jpg", category:"completed", sector:"housing", coords:[29.9753,31.1312]},
    {id:10, title:"مدينة سكنية في 6 أكتوبر", desc:"توسعات إسكانية وتخطيط حديث.", date:"2023", location:"6 أكتوبر", img:"images/october-university.jpg", category:"completed", sector:"housing", coords:[29.9855,30.9190]},

    {id:11, title:"محور روض الفرج", desc:"كوبري محوري لتسهيل الربط بين الضفتين.", date:"2019", location:"روض الفرج", img:"images/rod-elfarag.jpg", category:"completed", sector:"roads", coords:[30.0310,31.2019]},
    {id:12, title:"محور صفط اللبن", desc:"توسعة ورفع كفاءة المحاور داخل الجيزة.", date:"2018", location:"صفط اللبن", img:"images/saft.jpg", category:"completed", sector:"roads", coords:[30.0123,31.1888]},
    {id:13, title:"كوبري الجيزة المعدني - تطوير", desc:"تجديد الكوبري التاريخي.", date:"2020", location:"الجيزة", img:"images/giza-bridge.jpg", category:"completed", sector:"roads", coords:[30.0098,31.2105]},
    {id:14, title:"محور 26 يوليو وتوسعات", desc:"مشروعات ربط وتحسين المرور.", date:"2019", location:"المهندسين", img:"images/road1.jpg", category:"completed", sector:"roads", coords:[30.0480,31.2180]},
    {id:15, title:"تطوير شارع الهرم", desc:"توسعة الشارع وتحسين البنية التحتية.", date:"2023", location:"شارع الهرم", img:"images/haram-street.jpg", category:"completed", sector:"roads", coords:[29.9765,31.1302]},

    {id:16, title:"توسعات جامعة 6 أكتوبر", desc:"مباني كليات ومختبرات جديدة.", date:"2021", location:"6 أكتوبر", img:"images/october-university.jpg", category:"completed", sector:"education", coords:[29.9855,30.9190]},
    {id:17, title:"مدارس جديدة في البراجيل", desc:"مدارس ابتدائية وإعدادية.", date:"2022", location:"البراجيل", img:"images/school1.jpg", category:"completed", sector:"education", coords:[30.0120,31.1900]},
    {id:18, title:"مركز تعليم فني في الدقي", desc:"تدريب مهني للشباب.", date:"2020", location:"الدقي", img:"images/edu1.jpg", category:"completed", sector:"education", coords:[30.0290,31.2000]},
    {id:19, title:"مبادرات تعليمية رقمية", desc:"لوحات وأجهزة للمدارس.", date:"2020", location:"مدارس الجيزة", img:"images/digital-edu.jpg", category:"completed", sector:"education", coords:[29.9900,31.1600]},
    {id:20, title:"حضانة وتعليم مبكر", desc:"توسعة دور الحضانة المجتمعية.", date:"2023", location:"الجيزة", img:"images/school2.jpg", category:"completed", sector:"education", coords:[30.0200,31.1900]},

    {id:21, title:"تطوير حديقة الأورمان", desc:"إضافة مساحات خضراء وتحسين المرافق.", date:"2019", location:"الأورمان", img:"images/orman.jpg", category:"completed", sector:"environment", coords:[30.0299,31.2011]},
    {id:22, title:"مشروع تشجير الهرم", desc:"مشروع لتوسيع الرقعة الخضراء.", date:"2023", location:"الهرم", img:"images/green1.jpg", category:"completed", sector:"environment", coords:[29.9760,31.1300]},
    {id:23, title:"مبادرة بيئة نظيفة", desc:"حملات تشجير وتنظيف شوارع الجيزة.", date:"2022", location:"الجيزة", img:"images/clean.jpg", category:"completed", sector:"environment", coords:[30.0110,31.1900]},
    {id:24, title:"إعادة تطوير نهر النيل المحلي", desc:"مشاريع الحفاظ على الخزانات وتنسيق الشواطئ.", date:"2021", location:"كورنيش الجيزة", img:"images/river.jpg", category:"completed", sector:"environment", coords:[30.0450,31.2000]},
    {id:25, title:"محطة معالجة أبو رواش", desc:"محطة معالجة صرف صحى كبرى.", date:"2021", location:"أبو رواش", img:"images/aborawash.jpg", category:"completed", sector:"environment", coords:[30.0890,31.0500]},

    {id:26, title:"المتحف المصري الكبير", desc:"المتحف الكبير بمراحل الافتتاح.", date:"جاري", location:"الهرم", img:"images/gem.jpg", category:"ongoing", sector:"tourism", coords:[29.9735,31.1325]},
    {id:27, title:"تطوير حديقة الحيوان", desc:"إعادة تأهيل متكاملة.", date:"جاري", location:"الجيزة", img:"images/zoo.jpg", category:"ongoing", sector:"environment", coords:[30.0170,31.2085]},
    {id:28, title:"مونوريل 6 أكتوبر", desc:"وسيلة نقل حديثة.", date:"جاري", location:"6 أكتوبر", img:"images/monoril.jpg", category:"ongoing", sector:"roads", coords:[29.9650,30.9300]},
    {id:29, title:"حياة كريمة - مشروعات محلية", desc:"برامج تنموية للقرى.", date:"منذ 2019", location:"قراه الجيزة", img:"images/haya-karima.jpg", category:"initiative", sector:"social", coords:[29.9500,31.1000]},
    {id:30, title:"محو الأمية ومبادرات تعليم الكبار", desc:"دورات ومراكز تعليمية.", date:"2021", location:"مراكز الجيزة", img:"images/literacy.jpg", category:"initiative", sector:"education", coords:[30.0000,31.1800]}
  ]
};

// load/save local
function saveDB(){ localStorage.setItem(DATA_KEY, JSON.stringify(db)); }
function loadDB(){ const raw = localStorage.getItem(DATA_KEY); if(raw){ try{ db = JSON.parse(raw); }catch(e){ console.error(e); } } }
loadDB();

// DOM helper
const $ = id => document.getElementById(id);

// map (will initialize after DOM loaded)
let map, markersLayer, currentForZoom = null;
function initMap(){
  map = L.map('mapView', { center:[29.98,31.13], zoom:12, scrollWheelZoom:true });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{ attribution:'© OpenStreetMap' }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
}

// create card
function createCard(item){
  const el = document.createElement('div');
  el.className = 'project';
  el.innerHTML = `
    <img loading="lazy" src="${item.img || 'images/default.jpg'}" alt="${item.title}">
    <div class="body">
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
      <div class="meta"><span>${item.location}</span><span>${item.date}</span></div>
    </div>
  `;
  el.addEventListener('click', ()=> openModal(item));
  return el;
}

// render lists
function renderAll(){
  const completedEl = $('completed-list');
  const ongoingEl = $('ongoing-list');
  const initiativesEl = $('initiatives-list');
  completedEl.innerHTML = ''; ongoingEl.innerHTML = ''; initiativesEl.innerHTML = '';

  const completed = db.projects.filter(p=>p.category==='completed');
  const ongoing = db.projects.filter(p=>p.category==='ongoing');
  const initiatives = db.projects.filter(p=>p.category==='initiative');

  completed.forEach(p=> completedEl.appendChild(createCard(p)));
  ongoing.forEach(p=> ongoingEl.appendChild(createCard(p)));
  initiatives.forEach(p=> initiativesEl.appendChild(createCard(p)));

  // stats
  $('num-projects').textContent = db.projects.length;
  $('num-completed').textContent = completed.length;
  $('num-ongoing').textContent = ongoing.length;
  $('stat-completed').textContent = completed.length;
  $('stat-ongoing').textContent = ongoing.length;
  $('stat-initiatives').textContent = initiatives.length;

  // timeline, markers, stats list
  renderTimeline();
  refreshMarkers();
  renderStatsList();
}

// modal
function openModal(item){
  $('modal').style.display = 'flex';
  $('modalImg').src = item.img || 'images/default.jpg';
  $('modalTitle').textContent = item.title;
  $('modalDesc').textContent = item.desc;
  $('modalDate').textContent = item.date;
  $('modalPlace').textContent = item.location;
  $('modalSector').textContent = item.sector || item.category || 'عام';
  currentForZoom = item;
}
document.addEventListener('click', function(e){
  if(e.target && e.target.id === 'closeModal') $('modal').style.display = 'none';
});
$('closeModal')?.addEventListener('click', ()=> $('modal').style.display = 'none');

// timeline
function renderTimeline(){
  const container = document.getElementById('timeline');
  container.innerHTML = '';
  const projectsByYear = {};

  db.projects.forEach(p=>{
    const y = (p.date || '').match(/\d{4}/)?.[0] || 'قيد التنفيذ';
    if(!projectsByYear[y]) projectsByYear[y] = [];
    projectsByYear[y].push(p);
  });

  Object.keys(projectsByYear).sort((a,b)=> b - a).forEach(year=>{
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML = `<div class="year">${year}</div>`;
    item.addEventListener('click', ()=>{
      renderProjects(projectsByYear[year], 'timeline-projects');
    });
    container.appendChild(item);
  });
}


// stats list
function renderStatsList(){
  const ul = $('statList'); if(!ul) return; ul.innerHTML = '';
  const kmRoads = 120;
  const hospitals = db.projects.filter(p=>p.sector==='health').length;
  const schools = db.projects.filter(p=>p.sector==='education').length;
  const lis = [
    `عدد المشروعات الكلي: <strong>${db.projects.length}</strong>`,
    `مشروعات منجزة: <strong>${db.projects.filter(p=>p.category==='completed').length}</strong>`,
    `مشروعات جارية: <strong>${db.projects.filter(p=>p.category==='ongoing').length}</strong>`,
    `مبادرات: <strong>${db.projects.filter(p=>p.category==='initiative').length}</strong>`,
    `مشروعات صحة: <strong>${hospitals}</strong>`,
    `مشروعات تعليم: <strong>${schools}</strong>`,
    `مسافة طرق (تقريبية): <strong>${kmRoads} كم</strong>`
  ];
  lis.forEach(t=>{ const li = document.createElement('li'); li.innerHTML = t; ul.appendChild(li); });
}

// map markers
function refreshMarkers(){
  if(!markersLayer) return;
  markersLayer.clearLayers();
  db.projects.forEach(p=>{
    if(p.coords && p.coords.length===2){
      const m = L.marker(p.coords).addTo(markersLayer);
      m.bindPopup(`<b>${p.title}</b><br>${p.location}<br><small>${p.date}</small>`);
      m.on('click', ()=> openModal(p));
    }
  });
}

// render by sector
let activeSector = 'health';
function renderBySector(sector){
  activeSector = sector;
  const container = $('sector-list');
  container.innerHTML = '';
  const filtered = db.projects.filter(p => p.sector === sector);
  if(filtered.length === 0){
    container.innerHTML = '<p class="muted">لا توجد مشاريع في هذا القطاع حالياً.</p>';
    return;
  }
  filtered.forEach(p => container.appendChild(createCard(p)));
}

// search: عند الكتابة نعرض النتائج في الـ sector-list
function doSearch(q){
  const normalized = q.trim().toLowerCase();
  if(!normalized){
    renderBySector(activeSector); return;
  }
  const results = db.projects.filter(p=>{
    return (p.title||'').toLowerCase().includes(normalized) ||
           (p.desc||'').toLowerCase().includes(normalized) ||
           (p.location||'').toLowerCase().includes(normalized) ||
           (p.sector||'').toLowerCase().includes(normalized) ||
           (p.category||'').toLowerCase().includes(normalized);
  });
  const container = $('sector-list');
  container.innerHTML = '';
  if(results.length === 0) {
    container.innerHTML = `<p class="muted">لا توجد نتائج مطابقة لـ "${q}"</p>`;
    return;
  }
  results.forEach(p => container.appendChild(createCard(p)));
}

// init after DOM loaded
document.addEventListener('DOMContentLoaded', ()=> {
  // init map
  initMap();

  // render everything
  renderAll();

  // sector buttons (id = sector-buttons)
  const sectorButtons = document.querySelectorAll('#sector-buttons .cat-btn');
  sectorButtons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      sectorButtons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const sector = btn.dataset.sector;
      renderBySector(sector);
    });
  });
  // set default active
  const defaultBtn = document.querySelector('#sector-buttons .cat-btn.active') || sectorButtons[0];
  if(defaultBtn) renderBySector(defaultBtn.dataset.sector || 'health');

  // search handlers
  $('globalSearch').addEventListener('input', (e)=> doSearch(e.target.value));
  $('clearSearch').addEventListener('click', ()=> { $('globalSearch').value = ''; doSearch(''); });

  // modal close and zoom
  $('closeModal')?.addEventListener('click', ()=> $('modal').style.display = 'none');
  $('zoomMap').addEventListener('click', ()=>{
    if(currentForZoom && currentForZoom.coords){
      map.setView(currentForZoom.coords, 15, {animate:true});
      $('modal').style.display = 'none';
    } else alert('لا توجد إحداثيات لهذا المشروع');
  });

  // map click to fill coords if user focuses an optional field (optional enhancement)
  if(map){
    map.on('click', function(e){
      const el = document.activeElement;
      if(el && el.id === 'fCoords'){ // only if you add that input in future
        const latlng = e.latlng;
        el.value = `${latlng.lat.toFixed(6)},${latlng.lng.toFixed(6)}`;
      }
    });
  }

  // footer year
  $('year').textContent = new Date().getFullYear();
});
// المودال
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

// اغلاق عند الضغط على زر ×
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// اغلاق عند الضغط خارج المودال (على الخلفية)
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
// اغلاق المودال بزر Escape
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.style.display = "none";
  }
});

