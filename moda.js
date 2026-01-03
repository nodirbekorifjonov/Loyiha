// ===== MODA MA'LUMOTLARI =====
const fashions = [
  {
    id: 1,
    name: "Bahorgi Casual Look",
    season: "spring",
    category: "Casual",
    price: "500 000 – 900 000 so'm",
    style: "Kundalik",
    image: "https://www.stylebysavina.com/wp-content/uploads/2022/03/neutral-outfits-scaled.jpg?w=400",
    description: "Bahor fasli uchun yengil va qulay uslub.",
    clothes: "Kardigan, oq futbolka, jinsi shim",
    colors: "Pastel ranglar, oq, yashil",
    accessories: "Sneaker, mini sumka",
    recommendation: "Bahorda qulay va yengil kiyimlarni tanlang."
  },
  {
    id: 2,
    name: "Bahorgi Pastel Trench Look",
    season: "spring",
    category: "Casual",
    price: "600 000 – 1 000 000 so'm",
    style: "Kundalik",
    image: "https://cdn.diys.com/wp-content/uploads/2018/03/Pastel-Colored-Trenchcoat-with-Cargo-Pants-and-Sneakers.jpg?w=400",
    description: "Pastel rangli trench palto bilan bahorgi qulay look.",
    clothes: "Pastel trench, cargo pants, sneaker",
    colors: "Pastel pushti, oq, krem",
    accessories: "Kichik sumka, quyosh ko'zoynagi",
    recommendation: "Pastel ranglar bahorning ruhini aks ettiradi."
  },
  {
    id: 3,
    name: "Bahorgi Neutral Style",
    season: "spring",
    category: "Casual",
    price: "550 000 – 950 000 so'm",
    style: "Kundalik",
    image: "https://www.datocms-assets.com/109366/1698939865-cover-image-spring-basics.png?w=400",
    description: "Neutrall ranglardagi oddiy va zamonaviy bahorgi uslub.",
    clothes: "Oq bluzka, mom jeans, loafer",
    colors: "Bej, oq, krem",
    accessories: "Katta sumka, minimal zargarlik",
    recommendation: "Neutrallar har doim zamonaviy ko'rinadi."
  },
  {
    id: 4,
    name: "Bahorgi Light Jeans Outfit",
    season: "spring",
    category: "Casual",
    price: "500 000 – 800 000 so'm",
    style: "Kundalik",
    image: "https://keepcalmandchiffon.com/wp-content/uploads/2024/05/lightwashdenimheader.png?w=400",
    description: "Yengil jinsi va pastel aksessuarlar bilan bahorgi look.",
    clothes: "Light wash jeans, pastel sviter, sneaker",
    colors: "Och ko'k, pastel pushti",
    accessories: "Mini ryukzak, soat",
    recommendation: "Yengil jinsilar bahor uchun perfect."
  },
  {
    id: 5,
    name: "Bahorgi Trench va Jeans",
    season: "spring",
    category: "Casual",
    price: "700 000 – 1 100 000 so'm",
    style: "Kundalik",
    image: "https://cdn.diys.com/wp-content/uploads/2018/03/Grey-Trenchcoat-with-Knitted-Sweater-and-High-Waist-Jeans.jpg?w=400",
    description: "Kulrang trench va high-waist jeans bilan klassik bahor.",
    clothes: "Trench palto, sviter, high-waist jeans",
    colors: "Kulrang, oq, qora",
    accessories: "Botinka, sharf",
    recommendation: "Qatlamli kiyim bahor ob-havosiga mos."
  },

  {
    id: 6,
    name: "Yozgi Elegant Style",
    season: "summer",
    category: "Elegant",
    price: "700 000 – 1 200 000 so'm",
    style: "Bayramona",
    image: "https://www.instyle.com/thmb/-vSTO9gLvS0cP62zDP_drlQUmLc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ins-best-summer-dresses-tout-a0f2655260e94b95bdf0a6f0d35f9541.jpg?w=400",
    description: "Yozgi tadbirlar uchun nafis uslub.",
    clothes: "Yengil ko‘ylak, sandallar",
    colors: "Oq, sariq, ko‘k",
    accessories: "Ko‘zoynak, clutch",
    recommendation: "Yozda och ranglar va yengil matolarni tanlang."
  },
  {
    id: 7,
    name: "Yozgi White Sundress",
    season: "summer",
    category: "Elegant",
    price: "600 000 – 1 000 000 so'm",
    style: "Bayramona",
    image: "https://hips.hearstapps.com/hmg-prod/images/guest-is-seen-with-her-bike-wearing-white-dress-outside-7-news-photo-1717606669.jpg?crop=0.88932xw:1xh;center,top&resize=1200:*?w=400",
    description: "Oq sundress bilan yozgi engil va nafis look.",
    clothes: "Oq maxi ko'ylak, sandallar",
    colors: "Oq, krem",
    accessories: "Quyosh ko'zoynagi, somon shlyapa",
    recommendation: "Oq rang yozda salqinlik beradi."
  },
  {
    id: 8,
    name: "Yozgi Bright Dress",
    season: "summer",
    category: "Elegant",
    price: "800 000 – 1 300 000 so'm",
    style: "Bayramona",
    image: "https://www.byrdie.com/thmb/TqErwpjz2G_m-_c8RHNGEBjFNYs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/363300695_1006307450716143_3588859012442480339_n-696dcf98af8545e5bed5242bcbc8904d-14028cbbf0af40f0874472acc9e8fee6.jpg?w=400",
    description: "Yorqin rangli ko'ylak bilan yozgi quvonchli uslub.",
    clothes: "Yorqin ko'ylak, espadrilles",
    colors: "Qizil, sariq, yashil",
    accessories: "Katta sirg'a, clutch",
    recommendation: "Yorqin ranglar yozgi kayfiyatni ko'taradi."
  },
  {
    id: 9,
    name: "Yozgi Long Dress",
    season: "summer",
    category: "Elegant",
    price: "750 000 – 1 200 000 so'm",
    style: "Bayramona",
    image: "https://cdn.shopify.com/s/files/1/2141/1439/files/lyslongdress.jpg?v=1746437857?w=400",
    description: "Uzun yengil ko'ylak bilan elegant yozgi tadbir look.",
    clothes: "Long dress, heels",
    colors: "Ko'k, oq",
    accessories: "Zargarlik, kichik sumka",
    recommendation: "Uzun ko'ylaklar yozgi kechalarga mos."
  },
  {
    id: 10,
    name: "Yozgi Sandal Outfit",
    season: "summer",
    category: "Elegant",
    price: "650 000 – 1 100 000 so'm",
    style: "Bayramona",
    image: "https://cdn.mos.cms.futurecdn.net/ecptVppLMRZMQeSattRkrG.jpg?w=400",
    description: "Oddiy dress va sandal bilan yozgi chic look.",
    clothes: "Midi dress, sandal",
    colors: "Pastel, oq",
    accessories: "Ko'zoynak, minimal sumka",
    recommendation: "Sandal yozning eng qulay aksessuari."
  },

  {
    id: 11,
    name: "Kuzgi Street Style",
    season: "autumn",
    category: "Street",
    price: "800 000 – 1 400 000 so'm",
    style: "Shahar uslubi",
    image: "https://cdn.mos.cms.futurecdn.net/Ld4xFwveLN9AXNfxqaFEH6-1200-80.jpg?w=400",
    description: "Kuzgi salqin kunlar uchun zamonaviy look.",
    clothes: "Palto, sviter, boots",
    colors: "Jigarrang, bej, qora",
    accessories: "Katta sumka, sharf",
    recommendation: "Qatlamli kiyinish kuz uchun ideal."
  },
  {
    id: 12,
    name: "Kuzgi Camel Coat",
    season: "autumn",
    category: "Street",
    price: "900 000 – 1 500 000 so'm",
    style: "Shahar uslubi",
    image: "https://lavandamichelle.com/wp-content/uploads/2025/09/1-25-1024x614.png?w=400",
    description: "Camel palto bilan klassik kuzgi street style.",
    clothes: "Camel coat, jeans, boots",
    colors: "Camel, bej, oq",
    accessories: "Sharf, katta sumka",
    recommendation: "Camel rang kuzning asosiy rangi."
  },
  {
    id: 13,
    name: "Kuzgi Earth Tones",
    season: "autumn",
    category: "Street",
    price: "750 000 – 1 300 000 so'm",
    style: "Shahar uslubi",
    image: "https://stylefixstudio.com/wp-content/uploads/2023/11/Nadya-ProFrofs-COVER-800.jpg?w=400",
    description: "Yer ranglari bilan cozy kuzgi look.",
    clothes: "Sviter, palto, ankle boots",
    colors: "Jigarrang, zaytun, krem",
    accessories: "Sharf, qo'lqop",
    recommendation: "Earth tones kuzgi tabiatga mos keladi."
  },
  {
    id: 14,
    name: "Kuzgi Beige Wool Coat",
    season: "autumn",
    category: "Street",
    price: "1 000 000 – 1 600 000 so'm",
    style: "Shahar uslubi",
    image: "https://cdn.shopify.com/s/files/1/0695/9428/4322/files/outdoor-fashion-portrait-glamour-sensual-young-stylish-black-lady-wearing-trendy-fall-outfit-grey-velvet-sweater-beige-wool-coat_480x480.jpg?v=1698967088?w=400",
    description: "Bej jun palto bilan elegant street look.",
    clothes: "Beige coat, velvet sviter, pants",
    colors: "Bej, kulrang",
    accessories: "Katta sumka, botinka",
    recommendation: "Jun palto salqin kuz kunlari uchun."
  },
  {
    id: 15,
    name: "Kuzgi Knit va Boots",
    season: "autumn",
    category: "Street",
    price: "800 000 – 1 400 000 so'm",
    style: "Shahar uslubi",
    image: "https://assets.vogue.com/photos/68f14613fa1f8e41996518f6/master/w_2560%2Cc_limit/collagefallclassics.jpg?w=400",
    description: "Knit sviter va boots bilan zamonaviy kuz.",
    clothes: "Knit sviter, palto, boots",
    colors: "Qora, jigarrang, oq",
    accessories: "Sharf, zargarlik",
    recommendation: "Knit matolar issiqlik beradi."
  },

  {
    id: 16,
    name: "Qishki Classic Look",
    season: "winter",
    category: "Classic",
    price: "1 200 000 – 2 000 000 so'm",
    style: "Rasmiy",
    image: "https://cdn.mos.cms.futurecdn.net/j5hU3JpTTVYa3kJvfgUCcZ.jpg?w=400",
    description: "Qish fasli uchun klassik va issiq uslub.",
    clothes: "Qalin palto, botinka",
    colors: "Qora, kulrang",
    accessories: "Charm qo‘lqop, sharf",
    recommendation: "Issiqlik va klassikani uyg‘unlashtiring."
  },
  {
    id: 17,
    name: "Qishki Black Coat Outfit",
    season: "winter",
    category: "Classic",
    price: "1 300 000 – 2 100 000 so'm",
    style: "Rasmiy",
    image: "https://blog.vionicshoes.com/wp-content/uploads/2024/11/Fall-24-Fallbrook-Black-Lifestyle_3b5fa46f-low.jpg?w=400",
    description: "Qora palto va botinka bilan timeless qishki look.",
    clothes: "Black coat, sweater, boots",
    colors: "Qora, kulrang",
    accessories: "Sharf, qo'lqop",
    recommendation: "Qora rang har doim elegant."
  },
  {
    id: 18,
    name: "Qishki Old Money Style",
    season: "winter",
    category: "Classic",
    price: "1 400 000 – 2 200 000 so'm",
    style: "Rasmiy",
    image: "http://cocktailglow.com/wp-content/uploads/2025/09/maxresdefault-1-1024x576.jpg?w=400",
    description: "Old money uslubidagi qishki klassik kiyim.",
    clothes: "Wool coat, turtleneck, pants",
    colors: "Kulrang, qora, krem",
    accessories: "Charm sumka, sharf",
    recommendation: "Klassik kesimlar abadiy."
  },
  {
    id: 19,
    name: "Qishki Belted Coat",
    season: "winter",
    category: "Classic",
    price: "1 200 000 – 2 000 000 so'm",
    style: "Rasmiy",
    image: "https://fashion-note.me/wp-content/uploads/2025/12/curvy-winter-outfits-belted-wrap-coat-jeans-ankle-boots.jpeg?w=400",
    description: "Beltli wrap palto bilan qishki polished look.",
    clothes: "Wrap coat, jeans, ankle boots",
    colors: "Qora, bej",
    accessories: "Sharf, kamar",
    recommendation: "Belt figura ni ta'kidlaydi."
  },
  {
    id: 20,
    name: "Qishki Chic Winter",
    season: "winter",
    category: "Classic",
    price: "1 500 000 – 2 300 000 so'm",
    style: "Rasmiy",
    image: "https://cdn.mos.cms.futurecdn.net/v9zaug7spCrnzqaoW278gY.jpg?w=400",
    description: "Zamonaviy qishki outfit bilan issiq va stylish bo'ling.",
    clothes: "Long coat, boots, scarf",
    colors: "Kulrang, qora",
    accessories: "Qo'lqop, shlyapa",
    recommendation: "Uzun palto qishning sovug'idan himoya qiladi."
  }
];

// ===== GLOBAL =====
let currentFilter = "all";

// ===== MODANI YUKLASH =====
function loadFashion() {
  const grid = document.getElementById("perfumesGrid");
  grid.innerHTML = "";

  const filtered =
    currentFilter === "all"
      ? fashions
      : fashions.filter(f => f.season === currentFilter);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "perfume-card";
    card.onclick = () => openModal(item);

    card.innerHTML = `
      <div class="perfume-image-wrapper">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="perfume-card-content">
        <h3 class="perfume-name">${item.name}</h3>
        <p class="perfume-description">${item.description}</p>
        <div class="perfume-footer">
          <div class="perfume-price">${item.price}</div>
          <div class="perfume-volume">${item.style}</div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== FILTER =====
function filterFashion(season) {
  currentFilter = season;

  document.querySelectorAll(".filter-btn").forEach(btn =>
    btn.classList.remove("active")
  );
  event.target.classList.add("active");

  loadFashion();
}

// ===== MODAL =====
function openModal(item) {
  document.getElementById("modalImage").src = item.image;
  document.getElementById("modalName").textContent = item.name;
  document.getElementById("modalBrand").textContent = item.season.toUpperCase();
  document.getElementById("modalCategory").textContent = item.category;
  document.getElementById("modalPrice").textContent = item.price;
  document.getElementById("modalVolume").textContent = item.style;
  document.getElementById("modalDescription").textContent = item.description;

  document.getElementById("modalTopNotes").textContent = item.clothes;
  document.getElementById("modalMiddleNotes").textContent = item.colors;
  document.getElementById("modalBaseNotes").textContent = item.accessories;
  document.getElementById("modalRecommendation").textContent =
    item.recommendation;

  document.getElementById("perfumeModal").style.display = "flex";
  document.body.style.overflow = "hidden";
}

// ===== MODALNI YOPISH =====
function closeModal() {
  document.getElementById("perfumeModal").style.display = "none";
  document.body.style.overflow = "auto";
}

// ===== START =====
document.addEventListener("DOMContentLoaded", loadFashion);