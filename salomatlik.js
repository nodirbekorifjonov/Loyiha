// ===== DATA =====
const physicalTips = [
  {
    id: 1,
    name: "Kunlik yoga mashqlari",
    image: "https://images.pexels.com/photos/3820309/pexels-photo-3820309.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "15-30 daqiqa",
    difficulty: "Boshlang'ich",
    description: "Yoga tanani moslashuvchan qiladi, stressni kamaytiradi va energiya beradi.",
    benefits: [
      "Moslashuvchanlikni oshiradi",
      "Orqa va bo'g'im og'riqlarini kamaytiradi",
      "Immunitetni kuchaytiradi",
      "Uyqu sifatini yaxshilaydi"
    ],
    steps: [
      "Qulay joy tanlang va issiq mashqlar bilan boshlang",
      "Quyosh salomi (Surya Namaskar) 5 marta bajaring",
      "5-7 ta asosiy poza (masalan, it pastga qaragan, daraxt pozasi) tuting",
      "Har bir pozada 5-10 nafas chuqur nafas oling",
      "Shavasana (dam olish pozasi) bilan 5 daqiqa tugating"
    ]
  },
  {
    id: 2,
    name: "Balanslangan ovqatlanish odati",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "Kun bo'yi",
    difficulty: "O'rta",
    description: "To'g'ri ovqatlanish – jismoniy va ruhiy salomatlikning asosi.",
    benefits: [
      "Vaznni nazorat qiladi",
      "Energiya darajasini barqaror saqlaydi",
      "Yurak-qon tomir tizimini mustahkamlaydi",
      "Teri va soch salomatligini yaxshilaydi"
    ],
    steps: [
      "Har ovqatda sabzavot va meva bo'lsin (kamida 50%)",
      "To'liq donli mahsulotlar (jo'xori, jigarrang guruch) tanlang",
      "Shakar va qayta ishlangan ovqatlarni cheklang",
      "Kuniga 2-3 litr suv iching",
      "Protein manbalarini (baliq, tuxum, dukkaklilar) unutmang"
    ]
  },
  {
    id: 3,
    name: "Tez yurish (brisk walking)",
    image: "https://images.pexels.com/photos/4056534/pexels-photo-4056534.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "30-45 daqiqa",
    difficulty: "Oson",
    description: "Kunlik tez yurish – eng oddiy va samarali jismoniy faollik.",
    benefits: [
      "Yurak salomatligini yaxshilaydi",
      "Ortiqcha vazndan xalos qiladi",
      "Kayfiyatni ko'taradi (endorfin ajraladi)",
      "Suyaklarni mustahkamlaydi"
    ],
    steps: [
      "Qulay sport kiyim va poyabzal kiying",
      "Issiq mashq bilan boshlang (5 daqiqa sekin yurish)",
      "Tez tempda yurib, nafasni biroz tezlashing",
      "30 daqiqa davomida yurishni davom ettiring",
      "Cho'zish mashqlari bilan tugating"
    ]
  },
  {
    id: 4,
    name: "Yetarli va sifatli uyqu",
    image: "https://images.pexels.com/photos/3750775/pexels-photo-3750775.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "7-9 soat",
    difficulty: "Oddiy",
    description: "Uyqu – tananing tabiiy tiklanish jarayoni.",
    benefits: [
      "Xotirani mustahkamlaydi",
      "Immunitetni kuchaytiradi",
      "Stress va depressiyani kamaytiradi",
      "Gormonal muvozanatni saqlaydi"
    ],
    steps: [
      "Har kuni bir vaqtda yoting va turing",
      "Yotishdan 1 soat oldin telefon va kompyuterdan uzoqlashing",
      "Yotoqxonani qorong'i, salqin va tinch qiling",
      "Kechqurun og'ir ovqat va kofeindan saqlaning",
      "Dam olish ritualini yarating (kitob o'qish, meditatsiya)"
    ]
  },
  {
    id: 5,
    name: "Kunlik suv ichish odati",
    image: "https://images.pexels.com/photos/3279208/pexels-photo-3279208.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "Kun bo'yi",
    difficulty: "Oson",
    description: "Yetarli suv ichish – barcha tana funksiyalari uchun zarur.",
    benefits: [
      "Ovqat hazmini yaxshilaydi",
      "Teri salomatligini saqlaydi",
      "Charchoq va bosh og'rig'ini kamaytiradi",
      "Konsentratsiyani oshiradi"
    ],
    steps: [
      "Kuniga kamida 2-2.5 litr suv iching",
      "Suv idishini doim yoningizda saqlang",
      "Har ovqatdan oldin bir stakan suv iching",
      "Limon yoki bodring qo'shib xushbo'y qiling",
      "Telefoningizga eslatma qo'ying"
    ]
  }
];

const psychologyTips = [
  {
    id: 6,
    name: "Kunlik meditatsiya",
    image: "https://images.pexels.com/photos/3822130/pexels-photo-3822130.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "10-20 daqiqa",
    difficulty: "Boshlang'ich",
    description: "Meditatsiya ongni tinchlantiradi va stressni kamaytiradi.",
    benefits: [
      "Anksiyetani kamaytiradi",
      "Diqqat va konsentratsiyani oshiradi",
      "Emotsional barqarorlik beradi",
      "Uyquni yaxshilaydi"
    ],
    steps: [
      "Qulay joyda o'tiring, orqangiz tik bo'lsin",
      "Ko'zingizni yuming yoki bir nuqtaga qarang",
      "Nafasga e'tibor bering (burundan nafas oling, og'izdan chiqaring)",
      "Fikrlar kelganda ularni hukm qilmasdan kuzatib qo'yib yuboring",
      "10-20 daqiqa davom ettiring"
    ]
  },
  {
    id: 7,
    name: "4-7-8 nafas olish texnikasi",
    image: "https://images.pexels.com/photos/3820308/pexels-photo-3820308.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "5 daqiqa",
    difficulty: "Oson",
    description: "Tez tinchlanish uchun samarali usul.",
    benefits: [
      "Stress va xavotirni tezda kamaytiradi",
      "Uyqusizlikka yordam beradi",
      "Qon bosimini pasaytiradi"
    ],
    steps: [
      "Qulay o'tiring va tilingizni tanglayga tekkizing",
      "Burundan 4 soniya nafas oling",
      "7 soniya nafasni ushlab turing",
      "Og'izdan 8 soniya sekin chiqaring",
      "4 marta takrorlang"
    ]
  },
  {
    id: 8,
    name: "Min natdorlik jurnali",
    image: "https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg?auto=compress&cs=tinysrgb&w=600",
    time: "5-10 daqiqa",
    difficulty: "Oson",
    description: "Har kuni uchta yaxshi narsani yozib borish – baxtni oshiradi.",
    benefits: [
      "Ijobiy fikrlashni kuchaytiradi",
      "Depressiya belgilari kamayadi",
      "Hayotdan rozi bo'lishni oshiradi"
    ],
    steps: [
      "Kechqurun daftaringizni oching",
      "Bugun sodir bo'lgan 3 ta yaxshi narsani yozing",
      "Har biriga nima uchun minnatdor ekanligingizni qo'shing",
      "His qilgan his-tuyg'ularingizni ham yozing",
      "Har kuni davom ettiring"
    ]
  }
];

const allTips = [...physicalTips, ...psychologyTips];

// ===== NAVIGATSIYA =====
function showSection(section) {
  // Barcha content-section larni yashirish
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.style.display = 'none';
  });
  // Asosiy kategoriyalarni yashirish
  document.querySelector('.category-grid').style.display = 'none';

  if (section === 'tips') {
    document.getElementById('tipsSection').style.display = 'block';
    loadTips(physicalTips, 'tipsList');
  } else if (section === 'psychology') {
    document.getElementById('psychologySection').style.display = 'block';
    loadTips(psychologyTips, 'psychologyList');
  } else if (section === 'articles') {
    document.getElementById('articlesSection').style.display = 'block';
    loadTips(allTips, 'articlesList');
  }
}

function goBack() {
  // Detail va barcha bo'limlarni yashirish
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.style.display = 'none';
  });
  // Asosiy kategoriyalarni qaytarish
  document.querySelector('.category-grid').style.display = 'grid';
}

// ===== KARTALAR =====
function loadTips(tipsArray, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = '';

  tipsArray.forEach(tip => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.onclick = () => showTipDetail(tip);

    card.innerHTML = `
      <img src="${tip.image}" alt="${tip.name}" class="recipe-card-image" onerror="this.src='https://via.placeholder.com/600x400?text=Rasm+yuklanmadi';">
      <div class="recipe-card-content">
        <h3 class="recipe-card-title">${tip.name}</h3>
        <p class="recipe-card-desc">${tip.description}</p>
        <div class="recipe-card-meta">
          <span class="meta-item">⏱️ ${tip.time}</span>
          <span class="meta-item">🔥 ${tip.difficulty}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== DETAIL SAHIFA =====
function showTipDetail(tip) {
  // Avvalgi bo'limlarni yashirish
  document.getElementById('tipsSection').style.display = 'none';
  document.getElementById('psychologySection').style.display = 'none';
  document.getElementById('articlesSection').style.display = 'none';

  // Detail sahifani ochish
  const detail = document.getElementById('recipeDetail');
  detail.style.display = 'block';

  // Ma'lumotlarni to'ldirish
  document.getElementById('recipeTitle').textContent = tip.name;
  document.getElementById('recipeImage').src = tip.image;
  document.getElementById('recipeImage').onerror = function() {
    this.src = 'https://via.placeholder.com/600x400?text=Rasm+yuklanmadi';
  };
  document.getElementById('recipeTime').textContent = tip.time;
  document.getElementById('recipeDifficulty').textContent = tip.difficulty;
  document.getElementById('tipDescription').textContent = tip.description;

  // Foydalari
  const benefitsList = document.getElementById('ingredientsList');
  benefitsList.innerHTML = '';
  tip.benefits.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    benefitsList.appendChild(li);
  });

  // Qadamlar
  const stepsList = document.getElementById('instructionsList');
  stepsList.innerHTML = '';
  tip.steps.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    stepsList.appendChild(li);
  });
}

// ===== START =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.category-grid').style.display = 'grid';
  console.log('Salomatlik & Psixologiya sahifasi muvaffaqiyatli yuklandi!');
});