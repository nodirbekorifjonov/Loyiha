// ===== RAQAMLI KASBLAR MA'LUMOTLARI =====

const careers = [
  {
    id: 1,
    name: "Frontend Developer",
    brand: "Web Development",
    category: "women",
    price: "$1,500-3,000",
    priceUZS: "20-40 mln so'm/yil",
    size: "6-12 oy",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=500&fit=crop",
    description: "Veb-saytlarning ko'rinadigan qismini yaratish. HTML, CSS, JavaScript.",
    fullDescription: "Frontend Developer veb-saytlarning foydalanuvchi ko'radigan qismini yaratadi. Dizaynni kodga aylantiradi va interaktiv, chiroyli veb-saytlar yaratadi. React, Vue.js, Angular kabi zamonaviy texnologiyalardan foydalanadi.",
    material: "HTML, CSS, JavaScript, React, Git",
    color: "VS Code, Figma, Chrome DevTools",
    season: "Junior → Middle → Senior → Team Lead",
    recommendation: "Vizual va kreativ fikrlashni yoqtiradigan, dizayn va kodlash kombinatsiyasini qiziqarli deb hisoblaydigan kishilar uchun ideal."
  },
  {
    id: 2,
    name: "UX/UI Designer",
    brand: "Design",
    category: "men",
    price: "$1,200-2,500",
    priceUZS: "15-35 mln so'm/yil",
    size: "4-8 oy",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=500&fit=crop",
    description: "Foydalanuvchi tajribasi va interfeys dizayni. Chiroyli va qulay ilovalar.",
    fullDescription: "UX/UI Designer foydalanuvchilar uchun qulay va chiroyli interfeys yaratadi. Foydalanuvchi tajribasini o'rganadi, wireframe va prototip tayyorlaydi. Dizayn va psixologiya kombinatsiyasi.",
    material: "Dizayn asoslari, Tipografiya, Ranglar, UX principles",
    color: "Figma, Adobe XD, Sketch, Photoshop",
    season: "Junior Designer → Middle → Senior → Lead Designer",
    recommendation: "Kreativ fikrlaydigan, estetikani qadrlagan va odamlarning ehtiyojlarini tushunishni yoqtirgan kishilar uchun mukammal kasb."
  },
  {
    id: 3,
    name: "Python Developer",
    brand: "Backend Development",
    category: "women",
    price: "$1,800-3,500",
    priceUZS: "25-45 mln so'm/yil",
    size: "8-14 oy",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=500&fit=crop",
    description: "Server dasturlash, ma'lumotlar bazasi, AI/ML. Python tili.",
    fullDescription: "Python Developer server tomonidagi mantiqni yozadi. Veb-ilovalar backend qismini, ma'lumotlar bazalarini boshqaradi. Python - AI, ML va Data Science uchun eng mashhur til.",
    material: "Python, Django/Flask, SQL, APIs, Linux",
    color: "PyCharm, VS Code, PostgreSQL, Docker",
    season: "Junior → Middle → Senior → Tech Lead",
    recommendation: "Mantiqiy masalalarni yechishni, ma'lumotlar bilan ishlashni va murakkab tizimlar yaratishni yoqtirgan texnik fikrlovchilar uchun."
  },
  {
    id: 4,
    name: "Digital Marketing",
    brand: "Marketing",
    category: "unisex",
    price: "$800-2,000",
    priceUZS: "10-25 mln so'm/yil",
    size: "3-6 oy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=500&fit=crop",
    description: "Raqamli marketing, SMM, SEO, kontentni boshqarish.",
    fullDescription: "Digital Marketing mutaxassisi mahsulot va brendlarni internetda targ'ib qiladi. Ijtimoiy tarmoqlar, Google Ads, SEO orqali mijozlar topadi. Kreativlik va analitika kombinatsiyasi.",
    material: "SMM, SEO, Google Ads, Content Strategy, Analytics",
    color: "Google Analytics, Facebook Ads, Canva, Hootsuite",
    season: "SMM Manager → Marketing Manager → CMO",
    recommendation: "Muloqotchan, kreativ, odamlar psixologiyasini tushunuvchi va biznes bilan qiziquvchi kishilar uchun ajoyib tanlov."
  },
  {
    id: 5,
    name: "Data Analyst",
    brand: "Data Science",
    category: "unisex",
    price: "$1,500-3,000",
    priceUZS: "20-40 mln so'm/yil",
    size: "6-10 oy",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop",
    description: "Ma'lumotlarni tahlil qilish, statistika, vizualizatsiya va prognozlash.",
    fullDescription: "Data Analyst ma'lumotlardan qimmatli xulosalar chiqaradi. Katta hajmdagi ma'lumotlarni tahlil qiladi, grafiklar yaratadi va biznes qarorlar qabul qilishda yordam beradi.",
    material: "Excel, SQL, Python/R, Statistika, Vizualizatsiya",
    color: "Python, Tableau, Power BI, SQL, Jupyter",
    season: "Junior Analyst → Analyst → Senior → Data Scientist",
    recommendation: "Raqamlar bilan ishlashni yoqtirgan, analitik fikrlovchi va mantiqiy masalalarni yechish qiziqarli bo'lgan kishilar uchun."
  },
  {
    id: 6,
    name: "Mobile Developer",
    brand: "Mobile Development",
    category: "women",
    price: "$2,000-4,000",
    priceUZS: "25-50 mln so'm/yil",
    size: "8-14 oy",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=500&fit=crop",
    description: "Mobil ilovalar yaratish. Android va iOS platformalari.",
    fullDescription: "Mobile Developer smartfonlar uchun ilovalar yaratadi. Android (Java/Kotlin), iOS (Swift) yoki cross-platform (Flutter, React Native) texnologiyalaridan foydalanadi.",
    material: "Kotlin/Swift, Flutter/React Native, UI/UX, APIs",
    color: "Android Studio, Xcode, Flutter, Firebase",
    season: "Junior → Middle → Senior → Mobile Architect",
    recommendation: "Mobil texnologiyalarni yoqtirgan, foydalanuvchi tajribasiga e'tibor beruvchi va doimiy o'rganishga tayyor bo'lgan dasturchilar uchun."
  },
  {
    id: 7,
    name: "Product Manager",
    brand: "Product Management",
    category: "unisex",
    price: "$2,500-5,000",
    priceUZS: "30-60 mln so'm/yil",
    size: "12-18 oy",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop",
    description: "Mahsulot strategiyasi, jamoani boshqarish, biznes va texnikani birlashtirish.",
    fullDescription: "Product Manager mahsulot rivojlanishini boshqaradi. Biznes maqsadlari va texnik imkoniyatlarni muvozanatlaydi. Dasturchilar, dizaynerlar va marketing jamoasi bilan ishlaydi.",
    material: "Product Strategy, Agile/Scrum, Analytics, Communication",
    color: "Jira, Figma, Google Analytics, Notion, Miro",
    season: "Associate PM → PM → Senior PM → VP Product",
    recommendation: "Rahbarlik qobiliyati, strategik fikrlash, texnik va biznes tushunchasi bo'lgan, jamoada ishlashni yaxshi ko'rgan kishilar uchun."
  },
  {
    id: 8,
    name: "Video Editor",
    brand: "Content Creation",
    category: "men",
    price: "$800-2,000",
    priceUZS: "10-25 mln so'm/yil",
    size: "3-6 oy",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=500&fit=crop",
    description: "Video montaj, animatsiya, vizual effektlar va storytelling.",
    fullDescription: "Video Editor videolarni tahrirlaydi va chiroyli hikoyalar yaratadi. YouTube, TikTok, Instagram uchun kontentlar, reklama videolar va ko'proq. Kreativlik va texnik ko'nikmalar kombinatsiyasi.",
    material: "Montaj asoslari, Color grading, Animatsiya, Storytelling",
    color: "Adobe Premiere Pro, After Effects, DaVinci Resolve",
    season: "Junior Editor → Editor → Senior → Creative Director",
    recommendation: "Kreativ, storytelling va vizual san'atni yoqtiradigan, videolar orqali his-tuyg'ularni ifodalashni xohlaydigan kishilar uchun ideal."
  },
  {
    id: 9,
    name: "DevOps Engineer",
    brand: "Infrastructure",
    category: "women",
    price: "$2,500-4,500",
    priceUZS: "30-55 mln so'm/yil",
    size: "10-16 oy",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=500&fit=crop",
    description: "Server boshqaruvi, avtomatlashtirish, cloud texnologiyalar.",
    fullDescription: "DevOps Engineer dasturlarni serverga joylashtirish va ishlashini ta'minlaydi. AWS, Docker, Kubernetes ishlatadi. Development va Operations ni birlashtiradi.",
    material: "Linux, Docker, Kubernetes, AWS/Azure, CI/CD",
    color: "Jenkins, GitLab, Terraform, Ansible, Prometheus",
    season: "Junior → DevOps Engineer → Senior → Architect",
    recommendation: "Tizimli fikrlash, avtomatlashtirish va muammolarni hal qilishni yaxshi ko'rgan texnik mutaxassislar uchun yuqori daromadli kasb."
  },
  {
    id: 10,
    name: "Cybersecurity Specialist",
    brand: "Security",
    category: "women",
    price: "$2,000-4,000",
    priceUZS: "25-50 mln so'm/yil",
    size: "10-18 oy",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=500&fit=crop",
    description: "Kiberhavfsizlik, tizimlarni himoya qilish, xavflarni aniqlash.",
    fullDescription: "Cybersecurity Specialist tizim va ma'lumotlarni himoya qiladi. Xakerlik hujumlarini oldini oladi, xavfsizlik testlari o'tkazadi. Juda talabgir va yuqori daromadli soha.",
    material: "Network Security, Ethical Hacking, Cryptography, Risk Management",
    color: "Kali Linux, Wireshark, Metasploit, Burp Suite",
    season: "Security Analyst → Specialist → Senior → CISO",
    recommendation: "Texnik fikrlovchi, tafsilotlarga e'tibor beruvchi, muammolarni hal qilishni yaxshi ko'rgan va axborot xavfsizligi bilan qiziquvchilar uchun."
  },
  {
    id: 11,
    name: "AI/ML Engineer",
    brand: "Artificial Intelligence",
    category: "unisex",
    price: "$3,000-6,000",
    priceUZS: "40-75 mln so'm/yil",
    size: "12-24 oy",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=500&fit=crop",
    description: "Sun'iy intellekt va mashinani o'rgatish. Kelajak texnologiyasi.",
    fullDescription: "AI/ML Engineer sun'iy intellekt modellari yaratadi. ChatGPT kabi tizimlar orqasida shunday mutaxassislar turadi. Eng yuqori daromadli IT kasblaridan biri.",
    material: "Python, TensorFlow, PyTorch, Mathematics, Deep Learning",
    color: "Python, Jupyter, TensorFlow, Google Colab",
    season: "ML Engineer → Senior → AI Researcher → AI Architect",
    recommendation: "Matematika va dasturlashni yaxshi biladigan, ilmiy tadqiqot va innovatsiya bilan qiziquvchi, yuqori darajali texnik ko'nikmalarga ega kishilar uchun."
  },
  {
    id: 12,
    name: "Graphic Designer",
    brand: "Design",
    category: "men",
    price: "$600-1,500",
    priceUZS: "8-20 mln so'm/yil",
    size: "3-5 oy",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=500&fit=crop",
    description: "Grafik dizayn, brending, logotip, reklama materiallari yaratish.",
    fullDescription: "Graphic Designer vizual kontentlar yaratadi - logotiplar, posterlar, brending materiallari. Adobe Photoshop, Illustrator ishlatadi. Kreativlik va texnik ko'nikmalar talab etiladi.",
    material: "Adobe Photoshop, Illustrator, InDesign, Typography, Color Theory",
    color: "Photoshop, Illustrator, Figma, Canva",
    season: "Junior Designer → Designer → Senior → Art Director",
    recommendation: "Kreativ, vizual san'atni sevadigan, ranglar va kompozitsiya hissi bo'lgan, brendlar uchun vizual identifikatsiya yaratishni yoqtiradigan kishilar uchun."
  }
];

// ===== GLOBAL O'ZGARUVCHILAR =====
let currentFilter = 'all';

// ===== FUNKSIYALAR =====

// Kasblarni yuklash
function loadCareers() {
  console.log('Kasblar yuklanmoqda...');
  
  const grid = document.getElementById('perfumesGrid');
  if (!grid) {
    console.error('perfumesGrid topilmadi!');
    return;
  }
  
  grid.innerHTML = '';
  
  const filteredCareers = currentFilter === 'all' 
    ? careers 
    : careers.filter(c => c.category === currentFilter);
  
  console.log(`Filtrlangan kasblar (${currentFilter}):`, filteredCareers.length);
  
  filteredCareers.forEach(career => {
    const card = createCareerCard(career);
    grid.appendChild(card);
  });
}

// Kasb kartochkasini yaratish
function createCareerCard(career) {
  const card = document.createElement('div');
  card.className = 'perfume-card';
  card.onclick = () => showCareerDetail(career.id);
  
  const badgeClass = career.category === 'women' ? 'badge-women' : 
                     career.category === 'men' ? 'badge-men' : 'badge-unisex';

  const badgeText = (window.i18n) ? (
    i18n.t(`kasblar.category.${career.category}`) || (career.category === 'women' ? 'Texnik' : career.category === 'men' ? 'Kreativ' : 'Biznes')
  ) : (career.category === 'women' ? 'Texnik' : career.category === 'men' ? 'Kreativ' : 'Biznes');
  
  card.innerHTML = `
    <div class="perfume-image-wrapper">
      <span class="perfume-badge ${badgeClass}">${badgeText}</span>
      <img src="${career.image}" alt="${career.name}" class="perfume-card-image" 
           onerror="this.src='https://via.placeholder.com/300x400?text=Kasb'">
    </div>
    <div class="perfume-card-content">
      <div class="perfume-brand">${(window.i18n) ? (i18n.t(`kasblar.${career.id}.brand`) || career.brand) : career.brand}</div>
      <h3 class="perfume-name">${(window.i18n) ? (i18n.t(`kasblar.${career.id}.name`) || career.name) : career.name}</h3>
      <p class="perfume-description">${(window.i18n) ? (i18n.t(`kasblar.${career.id}.description`) || career.description) : career.description}</p>
      <div class="perfume-footer">
        <div class="perfume-price">${(window.i18n) ? (i18n.t(`kasblar.${career.id}.priceUZS`) || career.priceUZS) : career.priceUZS}</div>
        <div class="perfume-volume">${(window.i18n) ? (i18n.t(`kasblar.${career.id}.size`) || career.size) : career.size}</div>
      </div>
    </div>
  `;
  
  return card;
}

// Kasb tafsilotlarini ko'rsatish
function showCareerDetail(id) {
  console.log('Kasb tafsilotlari:', id);
  
  const career = careers.find(c => c.id === id);
  if (!career) {
    console.error('Kasb topilmadi:', id);
    return;
  }
  
  const modal = document.getElementById('perfumeModal');
  if (!modal) {
    console.error('Modal topilmadi!');
    return;
  }
  
  // Ma'lumotlarni to'ldirish (i18n qo'llab-quvvatlanadi)
  document.getElementById('modalName').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.name`) || career.name) : career.name;
  document.getElementById('modalBrand').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.brand`) || career.brand) : career.brand;
  document.getElementById('modalPrice').textContent = (window.i18n) ? ( (i18n.t(`kasblar.${career.id}.priceUZS`) || career.priceUZS) + ' (' + (i18n.t(`kasblar.${career.id}.price`) || career.price) + ')' ) : `${career.priceUZS} (${career.price})`;
  document.getElementById('modalVolume').textContent = (window.i18n) ? ( (i18n.t(`kasblar.${career.id}.size`) || career.size) ? (i18n.t(`kasblar.learnPrefix`) || "O'rganish: ") + (i18n.t(`kasblar.${career.id}.size`) || career.size) : career.size ) : `O'rganish: ${career.size}`;
  document.getElementById('modalDescription').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.fullDescription`) || career.fullDescription) : career.fullDescription;
  
  // Kasb ma'lumotlari
  document.getElementById('modalTopNotes').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.material`) || career.material) : career.material;
  document.getElementById('modalMiddleNotes').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.color`) || career.color) : career.color;
  document.getElementById('modalBaseNotes').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.season`) || career.season) : career.season;
  
  document.getElementById('modalRecommendation').textContent = (window.i18n) ? (i18n.t(`kasblar.${career.id}.recommendation`) || career.recommendation) : career.recommendation;
  
  const modalImage = document.getElementById('modalImage');
  if (modalImage) {
    modalImage.src = career.image;
    modalImage.alt = career.name;
    modalImage.onerror = function() {
      this.src = 'https://via.placeholder.com/400x500?text=Kasb';
    };
  }
  
  // Kategoriya badgeini sozlash
  const categoryBadge = document.getElementById('modalCategory');
  if (categoryBadge) {
    categoryBadge.className = 'modal-category';
    
    if (career.category === 'women') {
      categoryBadge.classList.add('badge-women');
      categoryBadge.textContent = (window.i18n) ? (i18n.t('kasblar.categoryLabel.women') || 'Texnik kasb') : 'Texnik kasb';
    } else if (career.category === 'men') {
      categoryBadge.classList.add('badge-men');
      categoryBadge.textContent = (window.i18n) ? (i18n.t('kasblar.categoryLabel.men') || 'Kreativ kasb') : 'Kreativ kasb';
    } else {
      categoryBadge.classList.add('badge-unisex');
      categoryBadge.textContent = (window.i18n) ? (i18n.t('kasblar.categoryLabel.unisex') || 'Biznes kasb') : 'Biznes kasb';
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
function filterCareers(category) {
  console.log('Filtr:', category);
  
  currentFilter = category;
  
  // Barcha tugmalardan active klassni olib tashlash
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Bosilgan tugmaga active qo'shish (data-category atributiga qarab)
  const activeBtn = document.querySelector(`.filter-btn[data-category="${category}"]`);
  if(activeBtn) activeBtn.classList.add('active');
  
  // Kasblarni qayta yuklash
  loadCareers();
  
  // Sahifani yuqoriga olib chiqish
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SAHIFA YUKLANGANDA =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('Kasblar sahifasi yuklandi!');
  console.log('Kasblar soni:', careers.length);
  
  // Kasblarni yuklash
  loadCareers();

  // re-render when language changes
  if (window.i18n && typeof i18n.onChange === 'function') {
    i18n.onChange(() => {
      loadCareers();
      // if modal is open, refresh its content
      const modal = document.getElementById('perfumeModal');
      if (modal && modal.style.display === 'flex') {
        const currentId = modal.getAttribute('data-current-id');
        if (currentId) showCareerDetail(parseInt(currentId, 10));
      }
    });
  }
  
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