// ===== LIBOSLAR MA'LUMOTLARI =====

const clothes = [
  {
    id: 1,
    name: "Klassik Blazer",
    brand: "Zara",
    category: "women",
    price: "$89",
    priceUZS: "1,120,000 so'm",
    size: "S, M, L, XL",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
    description: "Rasmiy va kundalik kiyimlar uchun klassik blazer.",
    fullDescription: "Zamonaviy ayollar uchun mo'ljallangan bu blazer rasmiy va kundalik kiyimlar bilan ajoyib uyg'unlashadi. Yuqori sifatli mato va professional tikuvdan tayyorlangan.",
    material: "70% Jun, 30% Polyester",
    color: "Qora, Ko'k, Kulrang",
    season: "Kuz, Qish, Bahor",
    recommendation: "Ish uchun, uchrashuvlar va rasmiy tadbirlar uchun ideal. Professional ko'rinish beruvchi klassik kiyim."
  },
  {
    id: 2,
    name: "Denim Jeans",
    brand: "Levi's",
    category: "unisex",
    price: "$75",
    priceUZS: "950,000 so'm",
    size: "28-38",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
    description: "Klassik denim jinsi. Kundalik kiyim uchun qulay va bardoshli.",
    fullDescription: "Levi's'ning mashhur klassik jinsi. 1873 yildan beri sifat va uslub ramzi. Yuqori sifatli denim matosidan tayyorlangan, uzoq muddat xizmat qiladi.",
    material: "98% Paxta, 2% Elastan",
    color: "Ko'k, Qora, Och ko'k",
    season: "Barcha fasllar",
    recommendation: "Kundalik kiyim uchun mukammal. Har qanday futbolka yoki ko'ylak bilan mos keladi. Erkaklar va ayollar uchun universal tanlov."
  },
  {
    id: 3,
    name: "Yozgi Sundress",
    brand: "H&M",
    category: "women",
    price: "$45",
    priceUZS: "570,000 so'm",
    size: "XS, S, M, L",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    description: "Yengil va rangdor yozgi ko'ylak. Fresh va qulay.",
    fullDescription: "Issiq yozgi kunlar uchun ideal yengil ko'ylak. Rangdor gullar naqshli dizayn va qulay kesim sayosida butun kun qulay his qilasiz.",
    material: "100% Paxta",
    color: "Pushti, Sariq, Ko'k, Oq",
    season: "Yoz, Bahor",
    recommendation: "Yozgi sayohatlar, pikniklar va kundalik kiyim uchun ajoyib. Yengil va nafas oluvchi mato issiq kunlarda mukammal."
  },
  {
    id: 4,
    name: "Kashmir Sviter",
    brand: "Ralph Lauren",
    category: "men",
    price: "$195",
    priceUZS: "2,450,000 so'm",
    size: "S, M, L, XL, XXL",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop",
    description: "Premium kashmir sviter. Yumshoq va issiq.",
    fullDescription: "100% kashmir junidan tayyorlangan premium sviter. Ajoyib issiqlik va yumshoqlik ta'minlaydi. Klassik dizayn va yuqori sifat.",
    material: "100% Kashmir",
    color: "Qora, To'q ko'k, Kulrang, Bej",
    season: "Kuz, Qish",
    recommendation: "Qishki kunlar va sovuq ob-havo uchun ideal. Rasmiy va kundalik kiyimlar uchun mos. Premium sifatni qadrlagan erkaklar uchun."
  },
  {
    id: 5,
    name: "Sport Kostyum",
    brand: "Nike",
    category: "unisex",
    price: "$110",
    priceUZS: "1,400,000 so'm",
    size: "S, M, L, XL",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    description: "Faol hayot tarzi uchun qulay sport kostyumi.",
    fullDescription: "Nike'ning zamonaviy texnologiyasi bilan yaratilgan sport kostyumi. Dri-FIT texnologiyasi namlikni yutadi va quruq qolishingizni ta'minlaydi.",
    material: "80% Polyester, 20% Paxta",
    color: "Qora, Kulrang, Ko'k, Qizil",
    season: "Barcha fasllar",
    recommendation: "Sport mashg'ulotlari, yugurish va kundalik faol hayot uchun ideal. Erkaklar va ayollar uchun qulay va funksional."
  },
  {
    id: 6,
    name: "Kechki Libos",
    brand: "Versace",
    category: "women",
    price: "$890",
    priceUZS: "11,200,000 so'm",
    size: "XS, S, M, L",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop",
    description: "Hashamatli kechki libos. Maxsus tadbirlar uchun.",
    fullDescription: "Versace'ning hashamatli dizayni. Yuqori sifatli ipak va nozik tikuvdan tayyorlangan. To'y, bayram va maxsus tadbirlar uchun mukammal tanlov.",
    material: "95% Ipak, 5% Elastan",
    color: "Qora, Qizil, Pushti-oltin",
    season: "Barcha fasllar",
    recommendation: "To'y, tantana, gala kechalar va boshqa maxsus tadbirlar uchun ideal. Hashamat va nafislikni qadrlagan ayollar uchun."
  },
  {
    id: 7,
    name: "Biznes Ko'ylak",
    brand: "Hugo Boss",
    category: "men",
    price: "$125",
    priceUZS: "1,575,000 so'm",
    size: "38-46",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
    description: "Rasmiy biznes ko'ylak. Professional ko'rinish.",
    fullDescription: "Hugo Boss'ning klassik biznes ko'ylagi. Premium paxta matosidan tayyorlangan, professional va zamonaviy ko'rinish beradi. Iron-free texnologiya bilan.",
    material: "100% Premium Paxta",
    color: "Oq, Och ko'k, Pushti",
    season: "Barcha fasllar",
    recommendation: "Ish uchun, prezentatsiyalar va rasmiy uchrashuvlar uchun mukammal. Professional ko'rinish istagan erkaklar uchun ideal tanlov."
  },
  {
    id: 8,
    name: "Trench Coat",
    brand: "Burberry",
    category: "unisex",
    price: "$1,750",
    priceUZS: "22,000,000 so'm",
    size: "XS, S, M, L, XL",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop",
    description: "Klassik Burberry trench coat. Timeless uslub.",
    fullDescription: "Burberry'ning ikonik trench coat'i. 1856 yildan buyon uslub va sifat ramzi. Suv o'tkazmaydigan mato va klassik dizayn. Avloddan avlodga o'tadigan sifat.",
    material: "100% Paxta (Gabardine)",
    color: "Bej (Honey), Qora, To'q ko'k",
    season: "Kuz, Bahor, Yomg'irli kunlar",
    recommendation: "Kuz va bahor fasli uchun ideal. Klassik va timeless uslubni qadrlagan kishilar uchun. Erkaklar va ayollar uchun mos."
  },
  {
    id: 9,
    name: "Kakyolli Futbolka",
    brand: "Uniqlo",
    category: "unisex",
    price: "$15",
    priceUZS: "190,000 so'm",
    size: "XS, S, M, L, XL, XXL",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    description: "Asosiy kundalik futbolka. Qulay va arzon.",
    fullDescription: "Uniqlo'ning mashhur asosiy futbolkasi. Yumshoq paxta matosi va sodda dizayn. Har qanday kiyim bilan mos keladi. Bir nechta rangda mavjud.",
    material: "100% Paxta",
    color: "Oq, Qora, Kulrang, Ko'k, Qizil, Sariq, Yashil",
    season: "Barcha fasllar",
    recommendation: "Kundalik kiyim uchun asosiy element. Har qanday uslub bilan birlashadi. Har bir garderobda bo'lishi kerak."
  },
  {
    id: 10,
    name: "Puxta Ko'ylak",
    brand: "Mango",
    category: "women",
    price: "$65",
    priceUZS: "820,000 so'm",
    size: "XS, S, M, L, XL",
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop",
    description: "Zamonaviy puxta ko'ylak. Ish va kundalik kiyim uchun.",
    fullDescription: "Mango'ning zamonaviy va qulay ko'ylagi. Yumshoq paxta matosidan tayyorlangan. Ish va kundalik hayot uchun ideal. Har xil jinsi va shim bilan mos keladi.",
    material: "100% Paxta",
    color: "Oq, Qora, Ko'k chiziqli, Pushti",
    season: "Bahor, Yoz, Kuz",
    recommendation: "Ish, uchrashuvlar va kundalik kiyim uchun mos. Har xil uslubda kiyish mumkin - klassik yoki erkin. Versatil tanlov."
  },
  {
    id: 11,
    name: "Charm Parka",
    brand: "The North Face",
    category: "unisex",
    price: "$350",
    priceUZS: "4,400,000 so'm",
    size: "S, M, L, XL, XXL",
    image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=500&fit=crop",
    description: "Qishki issiq parka. Sovuqdan himoya qiladi.",
    fullDescription: "The North Face'ning professional qishki parkasi. 600-fill down insulation bilan sovuq ob-havoda issiqlik ta'minlaydi. Suv va shamol o'tkazmaydigan mato.",
    material: "Nylon, Down Fill",
    color: "Qora, To'q ko'k, Qizil, Yashil",
    season: "Qish",
    recommendation: "Qattiq sovuq qishki kunlar uchun ideal. Outdoor faoliyat va kundalik kiyim uchun. Professional himoya va issiqlik."
  },
  {
    id: 12,
    name: "Yoga Leggings",
    brand: "Lululemon",
    category: "women",
    price: "$98",
    priceUZS: "1,230,000 so'm",
    size: "XS, S, M, L, XL",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop",
    description: "Yuqori sifatli yoga va sport leggings.",
    fullDescription: "Lululemon'ning mashhur Align leggingslari. Naked sensation texnologiyasi ikkinchi teri kabi qulay his beradi. Yoga, Pilates va sport uchun mukammal.",
    material: "81% Nylon, 19% Lycra Elastan",
    color: "Qora, To'q ko'k, Pushti, Kulrang",
    season: "Barcha fasllar",
    recommendation: "Yoga, fitnes, yugurish va sport mashg'ulotlari uchun ideal. Kundalik kiyim sifatida ham qulay. Ayollar uchun eng yaxshi sport kiyim."
  }
];

// ===== GLOBAL O'ZGARUVCHILAR =====
let currentFilter = 'all';

// ===== FUNKSIYALAR =====

// Liboslarni yuklash
function loadClothes() {
  console.log('Liboslar yuklanmoqda...');
  
  const grid = document.getElementById('perfumesGrid'); // HTML da perfumesGrid ishlatilgan
  if (!grid) {
    console.error('perfumesGrid topilmadi!');
    return;
  }
  
  grid.innerHTML = '';
  
  const filteredClothes = currentFilter === 'all' 
    ? clothes 
    : clothes.filter(c => c.category === currentFilter);
  
  console.log(`Filtrlangan liboslar (${currentFilter}):`, filteredClothes.length);
  
  filteredClothes.forEach(cloth => {
    const card = createClothCard(cloth);
    grid.appendChild(card);
  });
}

// Libos kartochkasini yaratish
function createClothCard(cloth) {
  const card = document.createElement('div');
  card.className = 'perfume-card'; // HTML CSS klasslariga moslab
  card.onclick = () => showClothDetail(cloth.id);
  
  const badgeClass = cloth.category === 'women' ? 'badge-women' : 
                     cloth.category === 'men' ? 'badge-men' : 'badge-unisex';
  
  const badgeText = cloth.category === 'women' ? 'Ayollar' : 
                    cloth.category === 'men' ? 'Erkaklar' : 'Uniseks';
  
  card.innerHTML = `
    <div class="perfume-image-wrapper">
      <span class="perfume-badge ${badgeClass}">${badgeText}</span>
      <img src="${cloth.image}" alt="${cloth.name}" class="perfume-card-image" 
           onerror="this.src='https://via.placeholder.com/300x400?text=Kiyim'">
    </div>
    <div class="perfume-card-content">
      <div class="perfume-brand">${cloth.brand}</div>
      <h3 class="perfume-name">${cloth.name}</h3>
      <p class="perfume-description">${cloth.description}</p>
      <div class="perfume-footer">
        <div class="perfume-price">${cloth.priceUZS}</div>
        <div class="perfume-volume">${cloth.size}</div>
      </div>
    </div>
  `;
  
  return card;
}

// Libos tafsilotlarini ko'rsatish
function showClothDetail(id) {
  console.log('Libos tafsilotlari:', id);
  
  const cloth = clothes.find(c => c.id === id);
  if (!cloth) {
    console.error('Libos topilmadi:', id);
    return;
  }
  
  const modal = document.getElementById('perfumeModal'); // HTML da perfumeModal ishlatilgan
  if (!modal) {
    console.error('Modal topilmadi!');
    return;
  }
  
  // Ma'lumotlarni to'ldirish
  document.getElementById('modalName').textContent = cloth.name;
  document.getElementById('modalBrand').textContent = cloth.brand;
  document.getElementById('modalPrice').textContent = `${cloth.priceUZS} (${cloth.price})`;
  document.getElementById('modalVolume').textContent = `O'lcham: ${cloth.size}`;
  document.getElementById('modalDescription').textContent = cloth.fullDescription;
  
  // Parfyum notalarini libos ma'lumotlariga o'zgartirish
  document.getElementById('modalTopNotes').textContent = cloth.material;
  document.getElementById('modalMiddleNotes').textContent = cloth.color;
  document.getElementById('modalBaseNotes').textContent = cloth.season;
  
  document.getElementById('modalRecommendation').textContent = cloth.recommendation;
  
  const modalImage = document.getElementById('modalImage');
  if (modalImage) {
    modalImage.src = cloth.image;
    modalImage.alt = cloth.name;
    modalImage.onerror = function() {
      this.src = 'https://via.placeholder.com/400x500?text=Kiyim';
    };
  }
  
  // Kategoriya badgeini sozlash
  const categoryBadge = document.getElementById('modalCategory');
  if (categoryBadge) {
    categoryBadge.className = 'modal-category';
    
    if (cloth.category === 'women') {
      categoryBadge.classList.add('badge-women');
      categoryBadge.textContent = 'Ayollar uchun';
    } else if (cloth.category === 'men') {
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
  const modal = document.getElementById('perfumeModal'); // HTML da perfumeModal ishlatilgan
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Filtrlash
function filterClothes(category) {
  console.log('Filtr:', category);
  
  currentFilter = category;
  
  // Barcha tugmalardan active klassni olib tashlash
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Bosilgan tugmaga active qo'shish
  event.target.classList.add('active');
  
  // Liboslarni qayta yuklash
  loadClothes();
  
  // Sahifani yuqoriga olib chiqish
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SAHIFA YUKLANGANDA =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('Liboslar sahifasi yuklandi!');
  console.log('Liboslar soni:', clothes.length);
  
  // Liboslarni yuklash
  loadClothes();
  
  // Modal tashqarisiga bosilganda yopish
  const modal = document.getElementById('perfumeModal'); // HTML da perfumeModal ishlatilgan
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