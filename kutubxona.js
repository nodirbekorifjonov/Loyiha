// ===== KITOBLAR MA'LUMOTLARI =====

const books = [
  {
    id: 1,
    name: "Ikki eshik orasi",
    brand: "O'tkir Hoshimov",
    category: "women",
    price: "$12",
    priceUZS: "150,000 so'm",
    size: "350 bet",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=500&fit=crop",
    description: "O'zbek adabiyotining eng mashhur romanlaridan biri. Muhabbat va hayot haqida.",
    fullDescription: "O'tkir Hoshimovning eng mashhur asari. Kitobda inson hayoti, muhabbat, vafodorlik va xiyonat mavzulari chuqur ochib berilgan. Har bir o'zbek o'quvchisi o'qishi kerak bo'lgan asar.",
    material: "Badiiy adabiyot",
    color: "O'zbek tili",
    season: "2010-yil",
    recommendation: "Badiiy adabiyotni yoqtiradigan, hayot va muhabbat haqida o'ylashni yaxshi ko'radigan o'quvchilar uchun mukammal tanlov."
  },
  {
    id: 2,
    name: "1984",
    brand: "George Orwell",
    category: "unisex",
    price: "$15",
    priceUZS: "190,000 so'm",
    size: "328 bet",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=500&fit=crop",
    description: "Distopiya janrining eng mashhur asari. Totalitar tizim haqida.",
    fullDescription: "George Orwell'ning jahon adabiyotidagi eng mashhur asarlaridan biri. Totalitar jamiyat, nazorat, erkinlik va inson huquqlari haqida chuqur fikrlar. XXI asrda ham dolzarb.",
    material: "Fantastika, Distopiya",
    color: "Ingliz tili (tarjima)",
    season: "1949-yil",
    recommendation: "Falsafa, siyosat va ijtimoiy masalalar bilan qiziquvchilar uchun o'qish shart. Zamonaviy dunyo haqida o'ylashga undaydi."
  },
  {
    id: 3,
    name: "Mehrobdan chayon",
    brand: "Abdulla Qodiriy",
    category: "women",
    price: "$10",
    priceUZS: "125,000 so'm",
    size: "280 bet",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=500&fit=crop",
    description: "O'zbek klassik adabiyotining durdonasi. Tarixiy roman.",
    fullDescription: "Abdulla Qodiriyning mashhur tarixiy romani. XIX asr oxirida O'rta Osiyodagi hayot, an'analar, muhabbat va ijtimoiy munosabatlar haqida. O'zbek adabiyotining klassik asari.",
    material: "Tarixiy roman",
    color: "O'zbek tili",
    season: "1929-yil",
    recommendation: "O'zbek tarixi va madaniyatini o'rganmoqchi bo'lganlar uchun ajoyib tanlov. Klassik adabiyotni sevuvchilar uchun ideal."
  },
  {
    id: 4,
    name: "Atomic Habits",
    brand: "James Clear",
    category: "unisex",
    price: "$18",
    priceUZS: "225,000 so'm",
    size: "320 bet",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=500&fit=crop",
    description: "Oddiy odatlar orqali katta muvaffaqiyatlarga erishish haqida.",
    fullDescription: "James Clear'ning bestseller kitobi. Kichik odatlarni qanday qilib hayotingizni o'zgartiradigan kuchga aylantirish mumkinligi haqida. Amaliy maslahatlar va ilmiy yondashuv.",
    material: "O'z-o'zini rivojlantirish",
    color: "Ingliz tili (tarjima)",
    season: "2018-yil",
    recommendation: "Hayotini yaxshilash, yangi odatlar shakllantirish va maqsadlariga erishish istagan har bir kishi uchun. Juda amaliy va foydali."
  },
  {
    id: 5,
    name: "Sapiens",
    brand: "Yuval Noah Harari",
    category: "unisex",
    price: "$20",
    priceUZS: "250,000 so'm",
    size: "512 bet",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=500&fit=crop",
    description: "Insoniyat tarixi haqida ajoyib kitob. 70,000 yillik sayohat.",
    fullDescription: "Yuval Noah Harari'ning mashhur bestselleri. Homo sapiens paydo bo'lishidan tortib, zamonaviy jamiyatgacha bo'lgan insoniyat tarixini qiziqarli va tushunarli tilda bayon etadi.",
    material: "Tarix, Falsafa",
    color: "Ingliz tili (tarjima)",
    season: "2011-yil",
    recommendation: "Insoniyat tarixi, jamiyat rivojlanishi va kelajak haqida o'ylashni yoqtiruvchilar uchun mukammal. Dunyoqarashni o'zgartiradi."
  },
  {
    id: 6,
    name: "Sariq devni minib",
    brand: "Xudoyberdi To'xtaboyev",
    category: "women",
    price: "$8",
    priceUZS: "100,000 so'm",
    size: "200 bet",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=500&fit=crop",
    description: "Bolalar va o'smirlar uchun ajoyib hikoya. Sarguzasht va hayot darslari.",
    fullDescription: "Xudoyberdi To'xtaboyevning mashhur asari. Bolalar va o'smirlar uchun mo'ljallangan, lekin kattalar ham zavq bilan o'qiydi. Hayot, do'stlik va adolat haqida.",
    material: "Bolalar adabiyoti",
    color: "O'zbek tili",
    season: "1970-yil",
    recommendation: "O'smirlar va yoshlar uchun ajoyib tanlov. O'zbek klassik bolalar adabiyotini sevuvchilar uchun ideal kitob."
  },
  {
    id: 7,
    name: "The 7 Habits",
    brand: "Stephen Covey",
    category: "men",
    price: "$16",
    priceUZS: "200,000 so'm",
    size: "381 bet",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=500&fit=crop",
    description: "Samarali odamlarning 7 ta odati. Shaxsiy va professional rivojlanish.",
    fullDescription: "Stephen Covey'ning dunyo bo'ylab 40 million nusxada sotilgan bestselleri. Samarali hayot, muvaffaqiyat va shaxsiy rivojlanish uchun zarur bo'lgan yetti odatni o'rgatadi.",
    material: "Biznes, O'z-o'zini rivojlantirish",
    color: "Ingliz tili (tarjima)",
    season: "1989-yil",
    recommendation: "Karyera va hayotda muvaffaqiyatga erishish istagan, rahbarlik ko'nikmalarini rivojlantirmoqchi bo'lganlar uchun."
  },
  {
    id: 8,
    name: "Kichkina shahzoda",
    brand: "Antoine de Saint-Exupéry",
    category: "unisex",
    price: "$9",
    priceUZS: "115,000 so'm",
    size: "96 bet",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=500&fit=crop",
    description: "Bolalar va kattalar uchun falsafiy ertak. Sevgi va do'stlik haqida.",
    fullDescription: "Dunyoning eng mashhur kitoblaridan biri. Go'yo bolalar uchun yozilgan, lekin aslida kattalar uchun chuqur falsafiy ma'nolar bor. Sevgi, do'stlik va hayot qadriyatlari haqida.",
    material: "Falsafiy ertak",
    color: "Frantsuz tili (tarjima)",
    season: "1943-yil",
    recommendation: "Har qanday yoshdagi o'quvchilar uchun. Hayot ma'nosini izlayotgan, chuqur fikrlarni yoqtiradigan kishilar uchun ideal."
  },
  {
    id: 9,
    name: "Dunyoning ishlash tartibi",
    brand: "Ray Dalio",
    category: "men",
    price: "$22",
    priceUZS: "275,000 so'm",
    size: "558 bet",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=500&fit=crop",
    description: "Muvaffaqiyatli investordan hayot va biznes tamoyillari.",
    fullDescription: "Dunyoning eng muvaffaqiyatli investorlaridan biri Ray Dalio'ning hayot va biznes tamoyillari. Qaror qabul qilish, muammolarni hal qilish va muvaffaqiyatga erishish haqida.",
    material: "Biznes, Iqtisodiyot",
    color: "Ingliz tili (tarjima)",
    season: "2017-yil",
    recommendation: "Biznes, moliya va shaxsiy rivojlanish bilan qiziquvchilar uchun. Strategik fikrlashni o'rganmoqchilar uchun mukammal."
  },
  {
    id: 10,
    name: "O'tkan kunlar",
    brand: "Abdulla Qodiriy",
    category: "women",
    price: "$11",
    priceUZS: "140,000 so'm",
    size: "320 bet",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=500&fit=crop",
    description: "O'zbek adabiyotining boshqa klassik asari. Tarixiy roman.",
    fullDescription: "Abdulla Qodiriyning yana bir buyuk asari. XIX asr Toshkentida sodir bo'lgan voqealar, muhabbat va milliy an'analar haqida. O'zbek adabiyotining noyob durdonasi.",
    material: "Tarixiy roman",
    color: "O'zbek tili",
    season: "1926-yil",
    recommendation: "O'zbek klassik adabiyotini sevuvchilar uchun zarur asar. Tarixiy romanlarni yoqtiradigan o'quvchilar uchun ajoyib."
  },
  {
    id: 11,
    name: "Thinking, Fast and Slow",
    brand: "Daniel Kahneman",
    category: "unisex",
    price: "$19",
    priceUZS: "240,000 so'm",
    size: "499 bet",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    description: "Inson fikrlash jarayoni va qaror qabul qilish psixologiyasi.",
    fullDescription: "Nobel mukofoti sovrindori Daniel Kahneman'ning mashhur kitobi. Inson miyasi qanday ishlaydi, biz qanday qaror qabul qilamiz va xatolardan qanday qochish mumkin.",
    material: "Psixologiya, Ilmiy",
    color: "Ingliz tili (tarjima)",
    season: "2011-yil",
    recommendation: "Psixologiya, iqtisodiyot va qaror qabul qilish jarayonlari bilan qiziquvchilar uchun. O'z fikrlashingizni tushunmoqchilar uchun."
  },
  {
    id: 12,
    name: "Rich Dad Poor Dad",
    brand: "Robert Kiyosaki",
    category: "unisex",
    price: "$14",
    priceUZS: "175,000 so'm",
    size: "336 bet",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=500&fit=crop",
    description: "Moliyaviy savodxonlik va boylikka erishish yo'llari.",
    fullDescription: "Robert Kiyosaki'ning dunyo bo'ylab bestselleri. Pul haqida to'g'ri fikrlash, investitsiya qilish va moliyaviy erkinlikka erishish yo'llari haqida oddiy va tushunarli tilda.",
    material: "Moliya, Biznes",
    color: "Ingliz tili (tarjima)",
    season: "1997-yil",
    recommendation: "Moliyaviy savodxonlikni oshirish, pul bilan to'g'ri munosabatda bo'lishni o'rganish istagan har bir kishi uchun zarur kitob."
  }
];

// ===== GLOBAL O'ZGARUVCHILAR =====
let currentFilter = 'all';

// ===== FUNKSIYALAR =====

// Kitoblarni yuklash
function loadBooks() {
  console.log('Kitoblar yuklanmoqda...');
  
  const grid = document.getElementById('perfumesGrid');
  if (!grid) {
    console.error('perfumesGrid topilmadi!');
    return;
  }
  
  grid.innerHTML = '';
  
  const filteredBooks = currentFilter === 'all' 
    ? books 
    : books.filter(b => b.category === currentFilter);
  
  console.log(`Filtrlangan kitoblar (${currentFilter}):`, filteredBooks.length);
  
  filteredBooks.forEach(book => {
    const card = createBookCard(book);
    grid.appendChild(card);
  });
}

// Kitob kartochkasini yaratish
function createBookCard(book) {
  const card = document.createElement('div');
  card.className = 'perfume-card';
  card.onclick = () => showBookDetail(book.id);
  
  const badgeClass = book.category === 'women' ? 'badge-women' : 
                     book.category === 'men' ? 'badge-men' : 'badge-unisex';
  
  const badgeText = (window.i18n) ? (i18n.t(`kutubxona.category.${book.category}`) || (book.category === 'women' ? 'Badiiy' : book.category === 'men' ? 'Biznes' : 'Universal')) : (book.category === 'women' ? 'Badiiy' : book.category === 'men' ? 'Biznes' : 'Universal');

  card.innerHTML = `
    <div class="perfume-image-wrapper">
      <span class="perfume-badge ${badgeClass}">${badgeText}</span>
      <img src="${book.image}" alt="${book.name}" class="perfume-card-image" 
           onerror="this.src='https://via.placeholder.com/300x400?text=Kitob'">
    </div>
    <div class="perfume-card-content">
      <div class="perfume-brand">${(window.i18n) ? (i18n.t(`kutubxona.${book.id}.brand`) || book.brand) : book.brand}</div>
      <h3 class="perfume-name">${(window.i18n) ? (i18n.t(`kutubxona.${book.id}.name`) || book.name) : book.name}</h3>
      <p class="perfume-description">${(window.i18n) ? (i18n.t(`kutubxona.${book.id}.description`) || book.description) : book.description}</p>
      <div class="perfume-footer">
        <div class="perfume-price">${(window.i18n) ? (i18n.t(`kutubxona.${book.id}.priceUZS`) || book.priceUZS) : book.priceUZS}</div>
        <div class="perfume-volume">${(window.i18n) ? (i18n.t(`kutubxona.${book.id}.size`) || book.size) : book.size}</div>
      </div>
    </div>
  `;
  
  return card;
}

// Kitob tafsilotlarini ko'rsatish
function showBookDetail(id) {
  console.log('Kitob tafsilotlari:', id);
  
  const book = books.find(b => b.id === id);
  if (!book) {
    console.error('Kitob topilmadi:', id);
    return;
  }
  
  const modal = document.getElementById('perfumeModal');
  if (!modal) {
    console.error('Modal topilmadi!');
    return;
  }
  
  // Ma'lumotlarni to'ldirish (i18n qo'llab-quvvatlanadi)
  const modalName = document.getElementById('modalName');
  const modalBrand = document.getElementById('modalBrand');
  const modalPrice = document.getElementById('modalPrice');
  const modalVolume = document.getElementById('modalVolume');
  const modalDescription = document.getElementById('modalDescription');

  if(modalName) modalName.textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.name`) || book.name) : book.name;
  if(modalBrand) modalBrand.textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.brand`) || book.brand) : book.brand;
  if(modalPrice) modalPrice.textContent = (window.i18n) ? ((i18n.t(`kutubxona.${book.id}.priceUZS`) || book.priceUZS) + ' (' + (i18n.t(`kutubxona.${book.id}.price`) || book.price) + ')' ) : `${book.priceUZS} (${book.price})`;
  if(modalVolume) modalVolume.textContent = (window.i18n) ? ((i18n.t('kutubxona.pagesPrefix') || 'Sahifalar: ') + (i18n.t(`kutubxona.${book.id}.size`) || book.size)) : `Sahifalar: ${book.size}`;
  if(modalDescription) modalDescription.textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.fullDescription`) || book.fullDescription) : book.fullDescription;

  // Kitob ma'lumotlari
  if(document.getElementById('modalTopNotes')) document.getElementById('modalTopNotes').textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.material`) || book.material) : book.material;
  if(document.getElementById('modalMiddleNotes')) document.getElementById('modalMiddleNotes').textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.color`) || book.color) : book.color;
  if(document.getElementById('modalBaseNotes')) document.getElementById('modalBaseNotes').textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.season`) || book.season) : book.season;

  if(document.getElementById('modalRecommendation')) document.getElementById('modalRecommendation').textContent = (window.i18n) ? (i18n.t(`kutubxona.${book.id}.recommendation`) || book.recommendation) : book.recommendation;
  
  const modalImage = document.getElementById('modalImage');
  if (modalImage) {
    modalImage.src = book.image;
    modalImage.alt = book.name;
    modalImage.onerror = function() {
      this.src = 'https://via.placeholder.com/400x500?text=Kitob';
    };
  }
  
  // Kategoriya badgeini sozlash
  const categoryBadge = document.getElementById('modalCategory');
  if (categoryBadge) {
    categoryBadge.className = 'modal-category';
    
    if (book.category === 'women') {
      categoryBadge.classList.add('badge-women');
      categoryBadge.textContent = (window.i18n) ? (i18n.t('kutubxona.categoryLabel.women') || 'Badiiy adabiyot') : 'Badiiy adabiyot';
    } else if (book.category === 'men') {
      categoryBadge.classList.add('badge-men');
      categoryBadge.textContent = (window.i18n) ? (i18n.t('kutubxona.categoryLabel.men') || 'Biznes kitoblar') : 'Biznes kitoblar';
    } else {
      categoryBadge.classList.add('badge-unisex');
      categoryBadge.textContent = (window.i18n) ? (i18n.t('kutubxona.categoryLabel.unisex') || 'Universal') : 'Universal';
    }
  }
  
  // Modalni ko'rsatish
  modal.setAttribute('data-current-id', id);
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
function filterBooks(category) {
  console.log('Filtr:', category);
  
  currentFilter = category;
  
  // Barcha tugmalardan active klassni olib tashlash
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Bosilgan tugmaga active qo'shish
  const activeBtn = document.querySelector(`.filter-btn[data-category="${category}"]`);
  if(activeBtn) activeBtn.classList.add('active');
  
  // Kitoblarni qayta yuklash
  loadBooks();
  
  // Sahifani yuqoriga olib chiqish
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SAHIFA YUKLANGANDA =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('Kutubxona sahifasi yuklandi!');
  console.log('Kitoblar soni:', books.length);
  
  // Kitoblarni yuklash
  loadBooks();
  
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

  // re-render on language change
  if (window.i18n && typeof i18n.onChange === 'function'){
    i18n.onChange(() => {
      loadBooks();
      const modal = document.getElementById('perfumeModal');
      if (modal && modal.style.display === 'flex'){
        const currentId = modal.getAttribute('data-current-id');
        if(currentId) showBookDetail(parseInt(currentId,10));
      }
    });
  }
});