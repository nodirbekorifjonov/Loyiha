// ===== DATA =====

// Taomlar retseptlari
const recipes = [
  {
    id: 1,
    name: "O'zbek Oshi",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=500",
    time: "2 soat",
    servings: "6-8 kishi",
    difficulty: "O'rta",
    ingredients: [
      "1 kg guruch",
      "1 kg qo'y go'shti",
      "500g sabzi",
      "2 dona piyoz",
      "1 bosh sarimsoq",
      "200ml o'simlik yog'i",
      "Zira, barberries",
      "Tuz, qora murch"
    ],
    instructions: [
      "Go'shtni 3-4 sm bo'laklarga to'g'rang",
      "Qozonda yog'ni qizdiring va go'shtni qovuring",
      "Piyozni to'g'rab qo'shing va oltin rangga kelguncha qovuring",
      "Sabzini uzun qilib to'g'rang va qo'shing",
      "Suv qo'shib 30 daqiqa pishiring",
      "Guruchni yuvib qo'shing va tekislang",
      "Sarimsoqni o'rtasiga joylashtiring",
      "Olov kuchaytiring va suvni shimdirishga qoldiring",
      "Olovni pasaytiring va 40 daqiqa dam tortiring"
    ]
  },
  {
    id: 2,
    name: "Lag'mon",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=500",
    time: "1.5 soat",
    servings: "4 kishi",
    difficulty: "Qiyin",
    ingredients: [
      "500g xamir (un, tuxum, suv, tuz)",
      "400g mol go'shti",
      "2 dona pomidor",
      "1 dona bulg'ori qalampir",
      "2 dona piyoz",
      "3 dona sarimsoq",
      "Zanjabil, achchiq qalampir",
      "Ko'katlar (jambil, rayhon)"
    ],
    instructions: [
      "Xamirni qorib, 30 daqiqa dam tortiring",
      "Go'shtni to'g'rab, qovuring",
      "Sabzavotlarni maydalab qo'shing",
      "Suv qo'shib 20 daqiqa qaynatiladi",
      "Xamirdan lag'mon cho'zish",
      "Cho'zilgan lag'monni qaynoq suvda pishiring",
      "Tayyor lag'monni likopchalarga soling",
      "Ustidan qaylovni quying va ko'kat seping"
    ]
  },
  {
    id: 3,
    name: "Manti",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500",
    time: "2 soat",
    servings: "6 kishi",
    difficulty: "O'rta",
    ingredients: [
      "500g un",
      "1 tuxum",
      "Suv, tuz",
      "500g qiyma (qo'y yoki mol)",
      "4 dona piyoz",
      "100g qo'y dumi",
      "Qora murch, zira"
    ],
    instructions: [
      "Xamir qorib, 30 daqiqa tinchlashtiring",
      "Qiyma, piyoz, tuz va ziralarni aralashtiring",
      "Xamirni yupqa yoyib, to'rtburchaklar qilib kesing",
      "Har bir to'rtburchakning o'rtasiga qiyma soling",
      "Burchaklarini yopishtiring",
      "Mantiqosqonda 40 daqiqa bug'da pishiring",
      "Tayyor mantiga sariyog' surtib bering",
      "Smetana yoki suzma bilan dasturxonga torting"
    ]
  },
  {
    id: 4,
    name: "Shashlik",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500",
    time: "3 soat (marinlash bilan)",
    servings: "4 kishi",
    difficulty: "Oson",
    ingredients: [
      "1 kg qo'y go'shti",
      "3 dona piyoz",
      "Sirka yoki limon",
      "Tuz, qora murch",
      "Zira",
      "O'simlik yog'i"
    ],
    instructions: [
      "Go'shtni bir xil o'lchamda to'g'rang",
      "Piyozni halqalar qilib to'g'rang",
      "Go'sht, piyoz, ziravorlar va sirotni aralashtiring",
      "2-3 soat sovuqda marindlang",
      "Go'shtni shampurlarga tizing",
      "Cho'g'larni yoqib, qizib qolguncha kuting",
      "Shashliklarni cho'g'lar ustida 15-20 daqiqa pishiring",
      "Vaqti-vaqti bilan aylantiring va tuzlang"
    ]
  },
  {
    id: 5,
    name: "Somsa",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500",
    time: "1 soat",
    servings: "12 dona",
    difficulty: "O'rta",
    ingredients: [
      "500g un",
      "200g sariyog'",
      "Suv, tuz",
      "400g qo'y go'shti",
      "3 dona piyoz",
      "Qora murch, zira",
      "1 tuxum (surtish uchun)"
    ],
    instructions: [
      "Qatlama xamir tayyorlang (un, yog', suv)",
      "Go'sht va piyozni mayda to'g'rang",
      "Tuz va ziravorlar qo'shing",
      "Xamirni yoyib uchburchaklar qilib kesing",
      "Har bir uchburchakka qiyma soling",
      "Chetlarini mahkam yopishtiring",
      "Ustiga tuxum suring",
      "Tandirda yoki duxovkada 25-30 daqiqa pishiring (200°C)"
    ]
  },
  {
    id: 6,
    name: "Mastava",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
    time: "1 soat",
    servings: "6 kishi",
    difficulty: "Oson",
    ingredients: [
      "300g mol go'shti",
      "200g guruch",
      "2 dona pomidor",
      "2 dona sabzi",
      "1 dona piyoz",
      "Ko'katlar",
      "Tuz, ziravorlar"
    ],
    instructions: [
      "Go'shtni to'g'rab, qaynatish uchun qo'ying",
      "Sabzavotlarni to'g'rab, qovuring",
      "Qovurilgan sabzavotni go'sht bulyoniga qo'shing",
      "Guruchni yuvib soling",
      "Tuz va ziravorlar qo'shing",
      "30 daqiqa qaynatib pishiring",
      "Ko'kat qo'shib olovdan oling",
      "Suzma bilan dasturxonga torting"
    ]
  }
];

// Pazandalik sir va maslahatlar
const tips = [
  {
    id: 1,
    title: "Oshni pishirishda suvni to'g'ri hisoblash",
    content: "Osh tayyorlashda eng muhim qoida - suvni to'g'ri o'lchashdir. Guruchga nisbatan suv 1:1.5 yoki 1:2 bo'lishi kerak. Suv guruchdan barmoq bo'g'imcha yuqori turishi kerak. Suvni artiq qo'ymaslik muhim, aks holda osh suyuq bo'lib qoladi."
  },
  {
    id: 2,
    title: "Go'shtni yumshoq pishirish sirlari",
    content: "Go'shtni yumshoq qilish uchun marinlashdan oldin yupqa kesib, piyoz va limon bilan 2-3 soat tinchlashtiring. Qattiq go'sht uchun kivi yoki papaya mevasidan foydalanish ham yaxshi natija beradi. Pishirayotganda kuchli olovda emas, o'rtacha haroratda sekin pishiring."
  },
  {
    id: 3,
    title: "Xamir qorishda professional yondashuv",
    content: "Mukammal xamir uchun unni avval elakdan o'tkazing - bu xamirga havo kiritadi va yumshoq bo'lishiga yordam beradi. Xamirni qorishda muzdan iliq suv ishlating, issiq suv xamirni qattiq qiladi. Xamirni yaxshilab qorib, albatta dam tortirish kerak - kamida 30 daqiqa."
  },
  {
    id: 4,
    title: "Ziravorlarni to'g'ri saqlash",
    content: "Ziravorlar o'z xushbo'yligini yo'qotmasligi uchun ularni quyosh nuri tushmagan, salqin joyda, yopiq idishlarda saqlang. Maydalangan ziravorlar tezroq xushbo'yligini yo'qotadi, shuning uchun ularni butun holda sotib olib, kerak paytda maydalash yaxshiroq."
  },
  {
    id: 5,
    title: "Sabzavotlarni qovirish texnikasi",
    content: "Sabzavotlarni qovirishda birinchi piyozni oltin rangga kelguncha qovuring. Keyin sabzini qo'shing - u ko'proq vaqt talab qiladi. Oxirida pomidorni qo'shing. Har bir sabzavotning o'z vaqti bor, barchasini bir vaqtda solish xato."
  },
  {
    id: 6,
    title: "Guruchni to'g'ri yuvish",
    content: "Guruchni pishirishdan oldin kamida 5-6 marta sovuq suvda yuving, toki suv tiniq bo'lib chiqmaguncha. Bu kraxmalni olib tashlaydi va guruch yopishib qolmaydi. Professional oshpazlar guruchni 30 daqiqa suvda ivitib qo'yishadi."
  },
  {
    id: 7,
    title: "Tuzni qachon qo'shish kerak",
    content: "Go'sht taomlarida tuzni oxirgi bosqichda qo'shish kerak - bu go'shtning shirali bo'lib pishishiga yordam beradi. Sabzavotlarni qovurishda esa darhol tuz qo'shish mumkin. Sho'rvalarga tuzni pishirish jarayonida qo'shing va ta'mini tekshirib turing."
  },
  {
    id: 8,
    title: "Pichoqni o'tkir saqlash",
    content: "O'tkir pichoq - oshxonaning eng muhim quroli. Pichoqni har haftada maxsus o'tkirlashtiruvchida charxlang. Pichoqni yog'och yoki plastik doskada ishlating, shisha yoki tosh doskalar pichoqni tez zaylashtiradi. O'tkir pichoq xavfsizroq - u sirg'alib ketmaydi."
  },
  {
    id: 9,
    title: "Ovqatning rangini saqlab qolish",
    content: "Sabzavotlarning yorqin rangini saqlab qolish uchun ularni qaynoq suvda 2-3 daqiqa qaynatib, darhol muzli suvga soling. Bu rang va vitaminlarni saqlaydi. Ko'katlarni ham shu usulda qayta ishlash mumkin - ular yangi va yashil qoladi."
  },
  {
    id: 10,
    title: "Ovqat pishirishda harorat rejimi",
    content: "Har bir taomning o'z harorati bor. Qovurish uchun kuchli olov (180-200°C), go'shtni qaynatish uchun o'rtacha (100-120°C), pishirish uchun o'rtacha-yuqori (160-180°C) harorat kerak. Haroratni to'g'ri tanlash - muvaffaqiyatning 50%i."
  }
];

// Video darslar (YouTube ID'lari)
const videos = [
  {
    id: 1,
    title: "O'zbek oshi - Professional retsept",
    duration: "25:30",
    youtubeId: "B6pSln7zYek",
    thumbnail: "https://img.youtube.com/vi/B6pSln7zYek/maxresdefault.jpg"
  },
  {
    id: 2,
    title: "Lag'mon tayyorlash - To'liq ko'rsatma",
    duration: "18:45",
    youtubeId: "wHcBp00vVCM",
    thumbnail: "https://img.youtube.com/vi/wHcBp00vVCM/maxresdefault.jpg"
  },
  {
    id: 3,
    title: "Manti pishirish - Bosqichma-bosqich",
    duration: "22:15",
    youtubeId: "EWsKx83USTA",
    thumbnail: "https://img.youtube.com/vi/EWsKx83USTA/maxresdefault.jpg"
  },
  {
    id: 4,
    title: "Shashlik - Eng mazali retsept",
    duration: "15:20",
    youtubeId: "W66A3vYZ-Eo",
    thumbnail: "https://img.youtube.com/vi/W66A3vYZ-Eo/maxresdefault.jpg"
  },
  {
    id: 5,
    title: "Somsa - Uyda tayyorlash",
    duration: "20:10",
    youtubeId: "kqFl1vOkJ9M",
    thumbnail: "https://img.youtube.com/vi/kqFl1vOkJ9M/maxresdefault.jpg"
  },
  {
    id: 6,
    title: "Mastava - An'anaviy retsept",
    duration: "16:40",
    youtubeId: "qT5PpbN2V7g",
    thumbnail: "https://img.youtube.com/vi/qT5PpbN2V7g/maxresdefault.jpg"
  }
];

// ===== FUNCTIONS =====

// Show specific section
function showSection(section) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.style.display = 'none';
  });
  
  // Hide category grid
  document.querySelector('.category-grid').style.display = 'none';
  
  // Show selected section
  if (section === 'recipes') {
    document.getElementById('recipesSection').style.display = 'block';
    loadRecipes();
  } else if (section === 'tips') {
    document.getElementById('tipsSection').style.display = 'block';
    loadTips();
  } else if (section === 'videos') {
    document.getElementById('videosSection').style.display = 'block';
    loadVideos();
  }
}

// Go back to main menu
function goBack() {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.style.display = 'none';
  });
  
  // Show category grid
  document.querySelector('.category-grid').style.display = 'grid';
}

// Load recipes list
function loadRecipes() {
  const recipesList = document.getElementById('recipesList');
  recipesList.innerHTML = '';
  
  recipes.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.onclick = () => showRecipeDetail(recipe.id);
    // support optional i18n key on recipe objects: e.g. recipe.i18n_name_key
    const title = (window.i18n && recipe.i18n_name_key) ? (i18n.t(recipe.i18n_name_key) || recipe.name) : recipe.name;
    card.innerHTML = `
      <img src="${recipe.image}" alt="${title}" class="recipe-card-image">
      <div class="recipe-card-content">
        <h3 class="recipe-card-title">${title}</h3>
        <div class="recipe-card-meta">
          <span class="meta-item">⏱️ ${recipe.time}</span>
          <span class="meta-item">👥 ${recipe.servings}</span>
          <span class="meta-item">🔥 ${recipe.difficulty}</span>
        </div>
      </div>
    `;
    
    recipesList.appendChild(card);
  });
}

// Show recipe detail
function showRecipeDetail(id) {
  const recipe = recipes.find(r => r.id === id);
  
  if (!recipe) return;
  
  // Hide recipes list
  document.getElementById('recipesSection').style.display = 'none';
  
  // Show recipe detail
  const detailSection = document.getElementById('recipeDetail');
  detailSection.style.display = 'block';
  
  // Fill in recipe details
  document.getElementById('recipeTitle').textContent = recipe.name;
  document.getElementById('recipeImage').src = recipe.image;
  document.getElementById('recipeImage').alt = recipe.name;
  document.getElementById('recipeTime').textContent = recipe.time;
  document.getElementById('recipeServings').textContent = recipe.servings;
  document.getElementById('recipeDifficulty').textContent = recipe.difficulty;
  
  // Fill ingredients
  const ingredientsList = document.getElementById('ingredientsList');
  ingredientsList.innerHTML = '';
  recipe.ingredients.forEach(ingredient => {
    const li = document.createElement('li');
    li.textContent = ingredient;
    ingredientsList.appendChild(li);
  });
  
  // Fill instructions
  const instructionsList = document.getElementById('instructionsList');
  instructionsList.innerHTML = '';
  recipe.instructions.forEach(instruction => {
    const li = document.createElement('li');
    li.textContent = instruction;
    instructionsList.appendChild(li);
  });
}

// Load tips
function loadTips() {
  const tipsList = document.getElementById('tipsList');
  tipsList.innerHTML = '';
  
  tips.forEach(tip => {
    const card = document.createElement('div');
    card.className = 'tip-card';
    // allow i18n keys for tips: tip.i18n_title_key, tip.i18n_content_key
    const title = (window.i18n && tip.i18n_title_key) ? (i18n.t(tip.i18n_title_key) || tip.title) : tip.title;
    const content = (window.i18n && tip.i18n_content_key) ? (i18n.t(tip.i18n_content_key) || tip.content) : tip.content;

    card.innerHTML = `
      <div class="tip-number">${tip.id}</div>
      <h3>${title}</h3>
      <p>${content}</p>
    `;
    
    tipsList.appendChild(card);
  });
}

// Load videos
function loadVideos() {
  const videosList = document.getElementById('videosList');
  videosList.innerHTML = '';
  
  videos.forEach(video => {
    const card = document.createElement('a');
    card.className = 'video-card';
    card.href = `https://www.youtube.com/watch?v=${video.youtubeId}`;
    card.target = '_blank';
    
    card.innerHTML = `
      <div class="video-thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}">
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

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('Kitchen page loaded successfully!');
  // if i18n is available, re-render sensitive parts when language changes
  if(window.i18n && typeof window.i18n.onChange === 'function'){
    i18n.onChange((lang) => {
      // if the recipes panel is visible, reload it
      const recipesSection = document.getElementById('recipesSection');
      if(recipesSection && recipesSection.style.display === 'block') loadRecipes();
      const tipsSection = document.getElementById('tipsSection');
      if(tipsSection && tipsSection.style.display === 'block') loadTips();
      const videosSection = document.getElementById('videosSection');
      if(videosSection && videosSection.style.display === 'block') loadVideos();
    });
  }
});