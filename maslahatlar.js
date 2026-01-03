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
    loadTips(lifeTips, listId);
  } else if (section === 'mental') {
    document.getElementById('mentalSection').style.display = 'block';
    listId = 'mentalList';
    loadTips(mentalTips, listId);
  } else if (section === 'support') {
    document.getElementById('supportSection').style.display = 'block';
    listId = 'supportList';
    loadTips(supportTips, listId);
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
function loadTips(tipsArray, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = ''; // old content ni tozalash
  
  tipsArray.forEach((tip, index) => {
    const tipCard = document.createElement('div');
    tipCard.className = 'tip-card';
    
    tipCard.innerHTML = `
      <div class="tip-number">${index + 1}</div>
      <p>${tip}</p>
    `;
    
    container.appendChild(tipCard);
  });
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  console.log("Maslahatlar sahifasi ishga tushdi!");
});
