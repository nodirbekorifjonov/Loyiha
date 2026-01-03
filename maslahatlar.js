// ===== DATA =====
const lifeTips = [
  "Har kuni ertalab minnatdorlikni aytish odatini hosil qiling.",
  "Vaqtni samarali rejalashtiring, keraksiz chalg‘itadigan narsalardan uzoqlashing.",
  "O‘zingizni rivojlantirishga har kuni 15-30 daqiqa ajrating.",
  "Kichik maqsadlar qo‘yib, ularni bosqichma-bosqich bajaring.",
  "Do‘stlar va oila bilan sifatli vaqt o‘tkazing."
];

const mentalTips = [
  "Har kuni 5 daqiqa meditatsiya qiling.",
  "Chuqur nafas olish mashqlarini bajaring.",
  "Stressli vaziyatlarda o‘zingizni tinchlantirish uchun musiqadan foydalaning.",
  "Salbiy fikrlarni yozib, ijobiy fikrlar bilan almashtiring.",
  "Yotishdan oldin ekranlardan uzoqlashing va dam oling."
];

const supportTips = [
  "Do‘stlaringiz yoki oilangiz bilan his-tuyg‘ularingizni bo‘lishing.",
  "Kerak bo‘lsa, professional yordamdan foydalaning.",
  "Ijobiy odamlar bilan muloqot qilishni ko‘paytiring.",
  "O‘zingizga kichik sovg‘alar qiling va motivatsiyani oshiring.",
  "Qiyin vaziyatlarda sabr va tinchlikni saqlashga harakat qiling."
];

// ===== FUNCTIONS =====

// Show specific section
function showSection(section) {
  // 1. Hide all sections
  document.querySelectorAll('.content-section').forEach(sec => {
    sec.style.display = 'none';
  });
  
  // 2. Hide category grid
  document.querySelector('.category-grid').style.display = 'none';
  
  // 3. Show selected section
  let listId = '';
  if (section === 'life') {
    document.getElementById('lifeSection').style.display = 'block';
    listId = 'lifeList';
    loadTips(lifeTips, 'life', listId);
  } else if (section === 'mental') {
    document.getElementById('mentalSection').style.display = 'block';
    listId = 'mentalList';
    loadTips(mentalTips, 'mental', listId);
  } else if (section === 'support') {
    document.getElementById('supportSection').style.display = 'block';
    listId = 'supportList';
    loadTips(supportTips, 'support', listId);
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

// Load tips into container
function loadTips(tipsArray, sectionName, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = ''; // old content ni tozalash

  tipsArray.forEach((tip, index) => {
    const tipCard = document.createElement('div');
    tipCard.className = 'tip-card';

    const text = (window.i18n) ? (i18n.t(`maslahatlar.${sectionName}.${index}`) || tip) : tip;

    tipCard.innerHTML = `
      <div class="tip-number">${index + 1}</div>
      <p>${text}</p>
    `;

    container.appendChild(tipCard);
  });
}

// Re-render currently visible section when language changes
function refreshVisibleSection() {
  if(!window.i18n || !i18n.getLang) return;
  if (document.getElementById('lifeSection').style.display === 'block') {
    loadTips(lifeTips, 'life', 'lifeList');
  } else if (document.getElementById('mentalSection').style.display === 'block') {
    loadTips(mentalTips, 'mental', 'mentalList');
  } else if (document.getElementById('supportSection').style.display === 'block') {
    loadTips(supportTips, 'support', 'supportList');
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  console.log("Maslahatlar sahifasi ishga tushdi!");
  // re-render tips when language changes
  if(window.i18n && typeof i18n.onChange === 'function'){
    i18n.onChange(() => {
      refreshVisibleSection();
    });
  }
});
