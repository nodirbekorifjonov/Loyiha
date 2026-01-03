// ================== DATA ==================

// SKINCARE
const skincareData = [
  {
    id: 1,
    title: "Kundalik teri parvarishi",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500",
    time: "15 daqiqa",
    skinType: "Barcha terilar",
    cost: "O‘rtacha",
    products: [
      "Yuz yuvish geli",
      "Tonik",
      "Namlagich krem",
      "Quyoshdan himoya (SPF)"
    ],
    steps: [
      "Yuzni tozalovchi gel bilan yuving",
      "Tonik bilan artib oling",
      "Namlagich krem surting",
      "Kunduzi SPF surishni unutmang"
    ]
  },
  {
    id: 2,
    title: "Aknega qarshi parvarish",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500",
    time: "20 daqiqa",
    skinType: "Yog‘li teri",
    cost: "Arzon",
    products: [
      "Salitsil kislotali gel",
      "Antibakterial tonik",
      "Yengil krem"
    ],
    steps: [
      "Yuzni maxsus gel bilan yuving",
      "Tonik bilan tozalang",
      "Yengil krem surting"
    ]
  }
];

// MAKEUP
const makeupData = [
  {
    id: 1,
    title: "Kundalik yengil makiyaj",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    time: "20 daqiqa",
    occasion: "Kundalik",
    level: "Boshlovchi",
    products: [
      "BB krem",
      "Konsiler",
      "Tush",
      "Lab balzam"
    ],
    steps: [
      "BB krem surting",
      "Konsiler bilan kamchiliklarni yoping",
      "Kipriklarga tush surting",
      "Lab balzam bilan yakunlang"
    ]
  }
];

// HAIRCARE
const haircareData = [
  {
    id: 1,
    title: "Soch to‘kilishiga qarshi parvarish",
    image: "https://images.unsplash.com/photo-1522337094846-8a818192de1d?w=500",
    time: "30 daqiqa",
    hairType: "Quruq soch",
    purpose: "Mustahkamlash",
    products: [
      "Shampun",
      "Soch niqobi",
      "Soch yog‘i"
    ],
    steps: [
      "Sochni shampun bilan yuving",
      "Niqobni 10 daqiqa qoldiring",
      "Soch yog‘i surting"
    ]
  }
];

// VIDEOS
const videosData = [
  {
    id: 1,
    title: "Teri parvarishi bo‘yicha master-klass",
    youtubeId: "B6pSln7zYek",
    duration: "18:40",
    level: "Boshlovchi",
    category: "Skincare",
    description: "To‘g‘ri teri parvarishi asoslari",
    topics: [
      "Tozalash",
      "Namlashtirish",
      "SPF"
    ]
  }
];

// ================== UI HELPERS ==================

function hideAllSections() {
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.style.display = 'none';
  });
  document.querySelector('.category-grid').style.display = 'none';
}

function goBack() {
  hideAllSections();
  document.querySelector('.category-grid').style.display = 'grid';
}

// ================== SECTION SWITCH ==================

function showSection(section) {
  hideAllSections();

  if (section === 'skincare') {
    document.getElementById('skincareSection').style.display = 'block';
    loadSkincare();
  }
  if (section === 'makeup') {
    document.getElementById('makeupSection').style.display = 'block';
    loadMakeup();
  }
  if (section === 'haircare') {
    document.getElementById('haircareSection').style.display = 'block';
    loadHaircare();
  }
  if (section === 'videos') {
    document.getElementById('videosSection').style.display = 'block';
    loadVideos();
  }
}

// ================== LOADERS ==================

function loadSkincare() {
  const list = document.getElementById('skincareList');
  list.innerHTML = '';

  skincareData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.onclick = () => showSkincareDetail(item.id);
    const title = (window.i18n) ? (i18n.t(`gozallik.skincare.${item.id}.title`) || item.title) : item.title;
    const time = (window.i18n) ? (i18n.t(`gozallik.skincare.${item.id}.time`) || item.time) : item.time;

    card.innerHTML = `
      <img src="${item.image}" class="recipe-card-image">
      <div class="recipe-card-content">
        <h3>${title}</h3>
        <span>⏱️ ${time}</span>
      </div>
    `;
    list.appendChild(card);
  });
}

function showSkincareDetail(id) {
  const data = skincareData.find(i => i.id === id);
  if (!data) return;

  hideAllSections();
  document.getElementById('skincareDetail').style.display = 'block';

  skincareTitle.textContent = (window.i18n) ? (i18n.t(`gozallik.skincare.${data.id}.title`) || data.title) : data.title;
  skincareImage.src = data.image;
  skincareTime.textContent = (window.i18n) ? (i18n.t(`gozallik.skincare.${data.id}.time`) || data.time) : data.time;
  skincareSkinType.textContent = (window.i18n) ? (i18n.t(`gozallik.skincare.${data.id}.skinType`) || data.skinType) : data.skinType;
  skincareCost.textContent = (window.i18n) ? (i18n.t(`gozallik.skincare.${data.id}.cost`) || data.cost) : data.cost;

  skincareProductsList.innerHTML = '';
  data.products.forEach((p, idx) => {
    const li = document.createElement('li');
    const txt = (window.i18n) ? (i18n.t(`gozallik.skincare.${data.id}.products.${idx}`) || p) : p;
    li.textContent = txt;
    skincareProductsList.appendChild(li);
  });

  skincareStepsList.innerHTML = '';
  data.steps.forEach((s, idx) => {
    const li = document.createElement('li');
    const txt = (window.i18n) ? (i18n.t(`gozallik.skincare.${data.id}.steps.${idx}`) || s) : s;
    li.textContent = txt;
    skincareStepsList.appendChild(li);
  });
}

function loadMakeup() {
  const list = document.getElementById('makeupList');
  list.innerHTML = '';

  makeupData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'tip-card';
    card.onclick = () => showMakeupDetail(item.id);
    const title = (window.i18n) ? (i18n.t(`gozallik.makeup.${item.id}.title`) || item.title) : item.title;
    const level = (window.i18n) ? (i18n.t(`gozallik.makeup.${item.id}.level`) || item.level) : item.level;

    card.innerHTML = `<h3>${title}</h3><p>${level}</p>`;
    list.appendChild(card);
  });
}

function showMakeupDetail(id) {
  const data = makeupData.find(i => i.id === id);
  if (!data) return;

  hideAllSections();
  document.getElementById('makeupDetail').style.display = 'block';

  makeupTitle.textContent = (window.i18n) ? (i18n.t(`gozallik.makeup.${data.id}.title`) || data.title) : data.title;
  makeupImage.src = data.image;
  makeupTime.textContent = (window.i18n) ? (i18n.t(`gozallik.makeup.${data.id}.time`) || data.time) : data.time;
  makeupOccasion.textContent = (window.i18n) ? (i18n.t(`gozallik.makeup.${data.id}.occasion`) || data.occasion) : data.occasion;
  makeupLevel.textContent = (window.i18n) ? (i18n.t(`gozallik.makeup.${data.id}.level`) || data.level) : data.level;

  makeupProductsList.innerHTML = '';
  data.products.forEach((p, idx) => {
    const li = document.createElement('li');
    const txt = (window.i18n) ? (i18n.t(`gozallik.makeup.${data.id}.products.${idx}`) || p) : p;
    li.textContent = txt;
    makeupProductsList.appendChild(li);
  });

  makeupStepsList.innerHTML = '';
  data.steps.forEach((s, idx) => {
    const li = document.createElement('li');
    const txt = (window.i18n) ? (i18n.t(`gozallik.makeup.${data.id}.steps.${idx}`) || s) : s;
    li.textContent = txt;
    makeupStepsList.appendChild(li);
  });
}

function loadHaircare() {
  const list = document.getElementById('haircareList');
  list.innerHTML = '';

  haircareData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.onclick = () => showHaircareDetail(item.id);

    const titleH = (window.i18n) ? (i18n.t(`gozallik.haircare.${item.id}.title`) || item.title) : item.title;
    const timeH = (window.i18n) ? (i18n.t(`gozallik.haircare.${item.id}.time`) || item.time) : item.time;

    card.innerHTML = `
      <div class="video-thumbnail">
        <img src="${item.image}" alt="${item.title}">
        <div class="play-overlay">💇</div>
      </div>

      <div class="video-card-content">
        <h3 class="video-card-title">${titleH}</h3>
        <div class="video-card-duration">
          ⏱️ ${timeH}
        </div>
      </div>
    `;

    list.appendChild(card);
  });
}


function showHaircareDetail(id) {
  const data = haircareData.find(i => i.id === id);
  if (!data) return;

  hideAllSections();
  document.getElementById('haircareDetail').style.display = 'block';

  haircareTitle.textContent = data.title;
  haircareImage.src = data.image;
  haircareTime.textContent = data.time;
  haircareHairType.textContent = data.hairType;
  haircarePurpose.textContent = data.purpose;

  haircareProductsList.innerHTML = '';
  data.products.forEach(p => {
    const li = document.createElement('li');
    li.textContent = p;
    haircareProductsList.appendChild(li);
  });

  haircareStepsList.innerHTML = '';
  data.steps.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    haircareStepsList.appendChild(li);
  });
}

function loadVideos() {
  const videosList = document.getElementById('videosList');
  videosList.innerHTML = '';

  videosData.forEach(video => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.onclick = () => showVideoDetail(video.id);

    card.innerHTML = `
      <div class="video-thumbnail">
        <img 
          src="https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg" 
          alt="${video.title}"
        >
        <div class="play-overlay">▶</div>
      </div>

      <div class="video-card-content">
        <h3 class="video-card-title">${video.title}</h3>
        <div class="video-card-duration">⏱️ ${video.duration}</div>
      </div>
    `;

    videosList.appendChild(card);
  });
}


function showVideoDetail(id) {
  const video = videosData.find(v => v.id === id);
  if (!video) return;

  hideAllSections();
  document.getElementById('videoDetail').style.display = 'block';

  videoTitle.textContent = video.title;
  videoPlayer.src = `https://www.youtube.com/embed/${video.youtubeId}`;
  videoDuration.textContent = video.duration;
  videoLevel.textContent = video.level;
  videoCategory.textContent = video.category;
  videoDescription.textContent = video.description;

  videoTopicsList.innerHTML = '';
  video.topics.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    videoTopicsList.appendChild(li);
  });
}

// ================== INIT ==================
document.addEventListener('DOMContentLoaded', () => {
  console.log("Go'zallik saloni JS yuklandi ✅");
});
