// ===== PARFYUMLAR MA'LUMOTLARI =====

const perfumes = [
  {
    id: 1,
    name: "Chanel 2025",
    brand: "Chanel",
    category: "women",
    price: "$135",
    priceUZS: "1,700,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
    description: "Dunyoning eng mashhur va klassik parfyumi. Chiroyli va nafis hid.",
    fullDescription: "1921 yilda yaratilgan bu parfyum hali ham dunyodagi eng mashhur atirlardan biri. Coco Chanel tomonidan yaratilgan bu klassik hid har bir ayolni maxsus his qiladi.",
    topNotes: "Neroli, Limon, Bergamot",
    middleNotes: "Yasemin, Atirgul, Zambak",
    baseNotes: "Sandalwood, Vanilla, Amber",
    recommendation: "Kechki tadbirlar va maxsus holatlar uchun ideal. Klassik va nafis hid izlayotgan ayollar uchun mukammal tanlov."
  },
  {
    id: 2,
    name: "Sauvage",
    brand: "Dior",
    category: "men",
    price: "$120",
    priceUZS: "1,500,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6c?w=400&h=500&fit=crop",
    description: "Erkaklar uchun kuchli va magnetik hid. Fresh va o'rmon hidi.",
    fullDescription: "Dior'ning eng mashhur erkaklar parfyumi. Erkin ruh va tabiat muhabbatini ifodalaydi. Fresh va o'rmon hidlarini uyg'un birlashtirib, kuchli shaxsiyatni ta'kidlaydi.",
    topNotes: "Bergamot, Qora murch",
    middleNotes: "Lavanta, O'tlar, Geranium",
    baseNotes: "Ambroxan, Yog'och hidlari, Patchouli",
    recommendation: "Kundalik ishlatish uchun ideal. Aktiv va erkin hayot tarzini olib boradigan erkaklar uchun ajoyib tanlov. Barcha fasllar uchun mos."
  },
  {
    id: 3,
    name: "Black Opium",
    brand: "Yves Saint Laurent",
    category: "women",
    price: "$110",
    priceUZS: "1,400,000 so'm",
    volume: "90ml",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=400&h=500&fit=crop",
    description: "Kechki tadbirlar uchun shirin va kuchli hid. Kofe va vanil notalar.",
    fullDescription: "Zamonaviy ayollar uchun yaratilgan bu parfyum shirin va kuchli hidga ega. Kofe, vanil va zambak notalar ajoyib uyg'unlikda birlashgan.",
    topNotes: "Ko'k uzum, Bergamot, Apelsin",
    middleNotes: "Kofe, Yasemin, Limon gullar",
    baseNotes: "Vanil, Patchouli, Kashtan",
    recommendation: "Kechki tadbirlar, romantik uchrashuvlar va maxsus holatlar uchun mukammal. Shirin va kuchli hidlarni yoqtiruvchi ayollar uchun ideal."
  },
  {
    id: 4,
    name: "Aventus",
    brand: "Creed",
    category: "men",
    price: "$445",
    priceUZS: "5,600,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
    description: "Premium erkaklar parfyumi. Muvaffaqiyat va kuch ramzi.",
    fullDescription: "Dunyodagi eng qimmat va mashhur erkaklar parfyumlaridan biri. Napoleon Bonaparte sharafiga yaratilgan bu atir kuch, muvaffaqiyat va yetakchilikni ifodalaydi.",
    topNotes: "Ananas, Olma, Qora smorodina",
    middleNotes: "Atirgul, Qayin, Patchouli",
    baseNotes: "Moshk, Dub moxi, Vanil",
    recommendation: "Maxsus tadbirlar va muhim uchrashuvlar uchun. Premium sifat va noyob hidni qadrlovchi erkaklar uchun. Uzoq davom etuvchi va ajoyib hid."
  },
  {
    id: 5,
    name: "Light Blue",
    brand: "Dolce & Gabbana",
    category: "women",
    price: "$95",
    priceUZS: "1,200,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop",
    description: "Yozgi fresh hid. Limon va olma notalar bilan yengil parfyum.",
    fullDescription: "Italiya quyoshi va Sitsiliya dengizini eslatuvchi yengil va fresh parfyum. Yozgi kunlar va issiq ob-havo uchun ideal tanlov.",
    topNotes: "Limon, Olma, Qo'ng'iroqcha gul",
    middleNotes: "Bambuk, Oq atirgul, Yasemin",
    baseNotes: "Kеdar, Amber, Moshk",
    recommendation: "Kundalik ishlatish uchun mukammal. Yozgi fasl va issiq ob-havo uchun ideal. Yengil va fresh hidlarni yoqtiruvchi ayollar uchun ajoyib tanlov."
  },
  {
    id: 6,
    name: "Oud Wood",
    brand: "Tom Ford",
    category: "unisex",
    price: "$280",
    priceUZS: "3,500,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
    description: "Uniseks sharqona hid. Ud yog'och va ziravorlar.",
    fullDescription: "Tom Ford'ning eng mashhur sharqona parfyumi. Noyob ud yog'och va ziravorlarni ajoyib uyg'unlashtirgan. Erkaklar ham, ayollar ham foydalanishi mumkin.",
    topNotes: "Kardamon, Zanjabil, Fistiq",
    middleNotes: "Ud yog'och, Sandalwood, Vetiver",
    baseNotes: "Vanil, Amber, Tonka loviya",
    recommendation: "Kechki tadbirlar va qishki fasl uchun ideal. Sharqona hidlarni yoqtiruvchilar uchun mukammal. Har ikkala jins uchun mos - uniseks parfyum."
  },
  {
    id: 7,
    name: "Good Girl",
    brand: "Carolina Herrera",
    category: "women",
    price: "$125",
    priceUZS: "1,600,000 so'm",
    volume: "80ml",
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=500&fit=crop",
    description: "Zamonaviy ayollar uchun shirin va kuchli hid.",
    fullDescription: "Tuflili shisha dizayni bilan mashhur bo'lgan bu parfyum ikki yoqlamalik haqida - yaxshi va yomon, shirin va kuchli. Zamonaviy ayollarning murakkab tabiatini aks ettiradi.",
    topNotes: "Limon, Olcha, Bodom",
    middleNotes: "Tuberose, Yasemin, Iris",
    baseNotes: "Tonka loviya, Kakao, Kofe, Vanil",
    recommendation: "Kechki chiqishlar va maxsus holatlar uchun ajoyib. Shirin va kuchli, murakkab hidlarni yoqtiruvchi ayollar uchun ideal tanlov."
  },
  {
    id: 8,
    name: "Bleu de Chanel",
    brand: "Chanel",
    category: "men",
    price: "$140",
    priceUZS: "1,750,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=500&fit=crop",
    description: "Klassik erkaklar parfyumi. Elegant va kuchli.",
    fullDescription: "Chanel'ning erkaklar uchun yaratgan eng mashhur parfyumlaridan biri. Erkinlik va mustaqillikni, zamonaviy erkaklikni ifodalaydi. Elegant va kuchli.",
    topNotes: "Limon, Yalpiz, Ko'k uzum",
    middleNotes: "Zanjabil, Yalpiz, Yasemin",
    baseNotes: "Sandal, Yog'och hidlari, Amber",
    recommendation: "Har qanday holat uchun mos - ish, dam olish, tadbirlar. Klassik va zamonaviy uslubni qadrlagan erkaklar uchun mukammal tanlov."
  },
  {
    id: 9,
    name: "Mon Guerlain",
    brand: "Guerlain",
    category: "women",
    price: "$115",
    priceUZS: "1,450,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=400&h=500&fit=crop",
    description: "Nafis va shirin hid. Lavanta va vanil.",
    fullDescription: "Angelina Jolie yuzli bu parfyum zamonaviy ayollarning kuchli va nafis ekanligini ko'rsatadi. Lavanta va vanilning ajoyib uyg'unligi.",
    topNotes: "Lavanta, Bergamot",
    middleNotes: "Yasemin, Iris, Atirgul",
    baseNotes: "Vanil, Sandalwood, Kakao",
    recommendation: "Kundalik va kechki foydalanish uchun mos. Nafis va shirin hidlarni yoqtiruvchi ayollar uchun ideal. Har fasl uchun mos keladigan universal parfyum."
  },
  {
    id: 10,
    name: "Acqua di Giò",
    brand: "Giorgio Armani",
    category: "unisex",
    price: "$105",
    priceUZS: "1,350,000 so'm",
    volume: "100ml",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop",
    description: "Dengiz va fresh hidlar. Yozgi fasl uchun ideal.",
    fullDescription: "Italiya Rivierasi va Sitsiliya dengizidan ilhomlangan bu parfyum fresh va toza dengiz hidini beradi. Yoz va bahor uchun mukammal tanlov.",
    topNotes: "Apelsin, Limon, Yashil choy",
    middleNotes: "Yasemin, Atirgul, Roz",
    baseNotes: "Moshk, Yog'och hidlari, Patchouli",
    recommendation: "Yozgi kunlar va issiq ob-havo uchun ideal. Sport va faol hayot tarzini yoqtiruvchilar uchun mukammal. Erkaklar va ayollar uchun mos - uniseks."
  }
];

// ===== GLOBAL O'ZGARUVCHILAR =====
let currentFilter = 'all';

// ===== FUNKSIYALAR =====

// Parfyumlarni yuklash
function loadPerfumes() {
  console.log('Parfyumlar yuklanmoqda...');
  
  const grid = document.getElementById('perfumesGrid');
  if (!grid) {
    console.error('perfumesGrid topilmadi!');
    return;
  }
  
  grid.innerHTML = '';
  
  const filteredPerfumes = currentFilter === 'all' 
    ? perfumes 
    : perfumes.filter(p => p.category === currentFilter);
  
  console.log(`Filtrlangan parfyumlar (${currentFilter}):`, filteredPerfumes.length);
  
  filteredPerfumes.forEach(perfume => {
    const card = createPerfumeCard(perfume);
    grid.appendChild(card);
  });
}

// Parfyum kartochkasini yaratish
function createPerfumeCard(perfume) {
  const card = document.createElement('div');
  card.className = 'perfume-card';
  card.onclick = () => showPerfumeDetail(perfume.id);
  
  const badgeClass = perfume.category === 'women' ? 'badge-women' : 
                     perfume.category === 'men' ? 'badge-men' : 'badge-unisex';
  
  const badgeText = perfume.category === 'women' ? 'Ayollar' : 
                    perfume.category === 'men' ? 'Erkaklar' : 'Uniseks';
  
  card.innerHTML = `
    <div class="perfume-image-wrapper">
      <span class="perfume-badge ${badgeClass}">${badgeText}</span>
      <img src="${perfume.image}" alt="${perfume.name}" class="perfume-card-image" 
           onerror="this.src='https://via.placeholder.com/300x400?text=Parfum'">
    </div>
    <div class="perfume-card-content">
      <div class="perfume-brand">${perfume.brand}</div>
      <h3 class="perfume-name">${perfume.name}</h3>
      <p class="perfume-description">${perfume.description}</p>
      <div class="perfume-footer">
        <div class="perfume-price">${perfume.priceUZS}</div>
        <div class="perfume-volume">${perfume.volume}</div>
      </div>
    </div>
  `;
  
  return card;
}

// Parfyum tafsilotlarini ko'rsatish
function showPerfumeDetail(id) {
  console.log('Parfyum tafsilotlari:', id);
  
  const perfume = perfumes.find(p => p.id === id);
  if (!perfume) {
    console.error('Parfyum topilmadi:', id);
    return;
  }
  
  const modal = document.getElementById('perfumeModal');
  if (!modal) {
    console.error('Modal topilmadi!');
    return;
  }
  
  // Ma'lumotlarni to'ldirish
  document.getElementById('modalName').textContent = perfume.name;
  document.getElementById('modalBrand').textContent = perfume.brand;
  document.getElementById('modalPrice').textContent = `${perfume.priceUZS} (${perfume.price})`;
  document.getElementById('modalVolume').textContent = `Hajm: ${perfume.volume}`;
  document.getElementById('modalDescription').textContent = perfume.fullDescription;
  document.getElementById('modalTopNotes').textContent = perfume.topNotes;
  document.getElementById('modalMiddleNotes').textContent = perfume.middleNotes;
  document.getElementById('modalBaseNotes').textContent = perfume.baseNotes;
  document.getElementById('modalRecommendation').textContent = perfume.recommendation;
  
  const modalImage = document.getElementById('modalImage');
  if (modalImage) {
    modalImage.src = perfume.image;
    modalImage.alt = perfume.name;
    modalImage.onerror = function() {
      this.src = 'https://via.placeholder.com/400x500?text=Parfum';
    };
  }
  
  // Kategoriya badgeini sozlash
  const categoryBadge = document.getElementById('modalCategory');
  if (categoryBadge) {
    categoryBadge.className = 'modal-category';
    
    if (perfume.category === 'women') {
      categoryBadge.classList.add('badge-women');
      categoryBadge.textContent = 'Ayollar uchun';
    } else if (perfume.category === 'men') {
      categoryBadge.classList.add('badge-men');
      categoryBadge.textContent = 'Erkaklar uchun';
    } else {
      categoryBadge.classList.add('badge-unisex');
      categoryBadge.textContent = 'Uniseks';
    }
  }
  
  // Modalni ko'rsatish
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// Modalni yopish
function closeModal() {
  const modal = document.getElementById('perfumeModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Filtrlash
function filterPerfumes(category) {
  console.log('Filtr:', category);
  
  currentFilter = category;
  
  // Barcha tugmalardan active klassni olib tashlash
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Bosilgan tugmaga active qo'shish
  event.target.classList.add('active');
  
  // Parfyumlarni qayta yuklash
  loadPerfumes();
  
  // Sahifani yuqoriga olib chiqish
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SAHIFA YUKLANGANDA =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('Parfumeriya sahifasi yuklandi!');
  console.log('Parfyumlar soni:', perfumes.length);
  
  // Parfyumlarni yuklash
  loadPerfumes();
  
  // Modal tashqarisiga bosilganda yopish
  const modal = document.getElementById('perfumeModal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
  
  // ESC tugmasi bosilganda modalni yopish
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
});