(function () {
    // Simple i18n for this small static site.
    const translations = {
        uz: {
            title: 'Raqamli avlod qizlari',
            logo: 'Raqamli Avlod Qizlari',
            hero_title: 'Qizlar uchun raqamli va zamonaviy hayot',
            hero_sub: '50 000+ dan ortiq ayol-qizlarni raqamli rovjlantiramiz!',
            card_oshxona_title: 'Oshxona+',
            card_oshxona_desc: 'Zamonaviy taomlar va pazandalik sirlar',
            card_parfumeriya_title: 'Parfumeriya',
            card_parfumeriya_desc: 'Atirlar, hidlar va brendlar olami',
            card_liboslar_title: 'Liboslar',
            card_liboslar_desc: 'Did va uslubga mos kiyinish',
            card_kutubxona_title: 'Kutubxona',
            card_kutubxona_desc: 'Foydali kitoblar va maqolalar',
            card_raqamli_title: "Biz IT ni o'rganamiz",
            card_raqamli_desc: 'Raqamli kasblar va texnologiyalar',
            card_guzallik_title: "Go'zallik saloni",
            card_guzallik_desc: "Parvarish va go'zallik maslahatlari",
            card_maslahatlar_title: "Qizlar uchun maslahat",
            card_maslahatlar_desc: "Hayotiy va ruhiy qo'llab-quvvatlash",
            card_moda_title: 'Mavsumiy moda',
            card_moda_desc: 'Trendlar va fasllarga mos uslub',
            card_salomatlik_title: 'Salomatlik & Psixologiya',
            card_salomatlik_desc: 'Ruhiy va jismoniy sog\'lomlik',
            card_aloqa_title: 'Biz bilan bog\'laning',
            card_aloqa_desc: 'Aloqa va hamkorlik',
            footer_about_title: 'Loyiha haqida',
            footer_about_desc: 'Qizlar uchun zamonaviy va raqamli platforma',
            footer_menus_title: 'Menyular',
            footer_menu_1: "Yo'nalishlar",
            footer_menu_2: 'Maslahatlar',
            footer_menu_3: 'IT ta\'lim',
            footer_contact_title: 'Aloqa',
            footer_email: 'Email: info@raqamlilodqizlari.uz',
            footer_year: '2025-yil',
            maslahatlar: {
                life: [
                    "Har kuni ertalab minnatdorlikni aytish odatini hosil qiling.",
                    "Vaqtni samarali rejalashtiring, keraksiz chalg'itadigan narsalardan uzoqlashing.",
                    "O'zingizni rivojlantirishga har kuni 15-30 daqiqa ajrating.",
                    "Kichik maqsadlar qo'yib, ularni bosqichma-bosqich bajaring.",
                    "Do'stlar va oila bilan sifatli vaqt o'tkazing."
                ],
                mental: [
                    "Har kuni 5 daqiqa meditatsiya qiling.",
                    "Chuqur nafas olish mashqlarini bajaring.",
                    "Stressli vaziyatlarda o'zingizni tinchlantirish uchun musiqadan foydalaning.",
                    "Salbiy fikrlarni yozib, ijobiy fikrlar bilan almashtiring.",
                    "Yotishdan oldin ekranlardan uzoqlashing va dam oling."
                ],
                support: [
                    "Do'stlaringiz yoki oilangiz bilan his-tuyg'ularingizni bo'lishing.",
                    "Kerak bo'lsa, professional yordamdan foydalaning.",
                    "Ijobiy odamlar bilan muloqot qilishni ko'paytiring.",
                    "O'zingizga kichik sovg'alar qiling va motivatsiyani oshiring.",
                    "Qiyin vaziyatlarda sabr va tinchlikni saqlashga harakat qiling."
                ]
            },
            kasblar: {
                category: {
                    women: 'Texnik',
                    men: 'Kreativ',
                    unisex: 'Biznes'
                },
                categoryLabel: {
                    women: 'Texnik kasb',
                    men: 'Kreativ kasb',
                    unisex: 'Biznes kasb'
                },
                learnPrefix: "O'rganish: ",
                1: {
                    name: 'Frontend Developer',
                    brand: 'Web Development',
                    description: "Veb-saytlarning ko'rinadigan qismini yaratish. HTML, CSS, JavaScript.",
                    fullDescription: "Frontend Developer veb-saytlarning foydalanuvchi ko'radigan qismini yaratadi. Dizaynni kodga aylantiradi va interaktiv, chiroyli veb-saytlar yaratadi. React, Vue.js, Angular kabi zamonaviy texnologiyalardan foydalanadi.",
                    material: 'HTML, CSS, JavaScript, React, Git',
                    color: 'VS Code, Figma, Chrome DevTools',
                    season: 'Junior → Middle → Senior → Team Lead',
                    recommendation: "Vizual va kreativ fikrlashni yoqtiradigan, dizayn va kodlash kombinatsiyasini qiziqarli deb hisoblaydigan kishilar uchun ideal.",
                    priceUZS: "20-40 mln so'm/yil",
                    price: "$1,500-3,000",
                    size: '6-12 oy'
                },
                2: {
                    name: 'UX/UI Designer',
                    brand: 'Design',
                    description: 'Foydalanuvchi tajribasi va interfeys dizayni. Chiroyli va qulay ilovalar.',
                    fullDescription: "UX/UI Designer foydalanuvchilar uchun qulay va chiroyli interfeys yaratadi. Foydalanuvchi tajribasini o'rganadi, wireframe va prototip tayyorlaydi. Dizayn va psixologiya kombinatsiyasi.",
                    material: 'Dizayn asoslari, Tipografiya, Ranglar, UX principles',
                    color: 'Figma, Adobe XD, Sketch, Photoshop',
                    season: 'Junior Designer → Middle → Senior → Lead Designer',
                    recommendation: 'Kreativ fikrlaydigan, estetikani qadrlagan va odamlarning ehtiyojlarini tushunishni yoqtirgan kishilar uchun mukammal kasb.',
                    priceUZS: "15-35 mln so'm/yil",
                    price: "$1,200-2,500",
                    size: '4-8 oy'
                },
                3: {
                    name: 'Python Developer',
                    brand: 'Backend Development',
                    description: "Server dasturlash, ma'lumotlar bazasi, AI/ML. Python tili.",
                    fullDescription: "Python Developer server tomonidagi mantiqni yozadi. Veb-ilovalar backend qismini, ma'lumotlar bazalarini boshqaradi. Python - AI, ML va Data Science uchun eng mashhur til.",
                    material: 'Python, Django/Flask, SQL, APIs, Linux',
                    color: 'PyCharm, VS Code, PostgreSQL, Docker',
                    season: 'Junior → Middle → Senior → Tech Lead',
                    recommendation: "Mantiqiy masalalarni yechishni, ma'lumotlar bilan ishlashni va murakkab tizimlar yaratishni yoqtirgan texnik fikrlovchilar uchun.",
                    priceUZS: "25-45 mln so'm/yil",
                    price: "$1,800-3,500",
                    size: '8-14 oy'
                },
                4: {
                    name: 'Digital Marketing',
                    brand: 'Marketing',
                    description: "Raqamli marketing, SMM, SEO, kontentni boshqarish.",
                    fullDescription: "Digital Marketing mutaxassisi mahsulot va brendlarni internetda targ'ib qiladi. Ijtimoiy tarmoqlar, Google Ads, SEO orqali mijozlar topadi. Kreativlik va analitika kombinatsiyasi.",
                    material: 'SMM, SEO, Google Ads, Content Strategy, Analytics',
                    color: 'Google Analytics, Facebook Ads, Canva, Hootsuite',
                    season: 'SMM Manager → Marketing Manager → CMO',
                    recommendation: "Muloqotchan, kreativ, odamlar psixologiyasini tushunuvchi va biznes bilan qiziquvchi kishilar uchun ajoyib tanlov.",
                    priceUZS: "10-25 mln so'm/yil",
                    price: "$800-2,000",
                    size: '3-6 oy'
                },
                5: {
                    name: 'Data Analyst',
                    brand: 'Data Science',
                    description: "Ma'lumotlarni tahlil qilish, statistika, vizualizatsiya va prognozlash.",
                    fullDescription: "Data Analyst ma'lumotlardan qimmatli xulosalar chiqaradi. Katta hajmdagi ma'lumotlarni tahlil qiladi, grafiklar yaratadi va biznes qarorlar qabul qilishda yordam beradi.",
                    material: 'Excel, SQL, Python/R, Statistika, Vizualizatsiya',
                    color: 'Python, Tableau, Power BI, SQL, Jupyter',
                    season: 'Junior Analyst → Analyst → Senior → Data Scientist',
                    recommendation: "Raqamlar bilan ishlashni yoqtirgan, analitik fikrlovchi va mantiqiy masalalarni yechish qiziqarli bo'lgan kishilar uchun.",
                    priceUZS: "20-40 mln so'm/yil",
                    price: "$1,500-3,000",
                    size: '6-10 oy'
                },
                6: {
                    name: 'Mobile Developer',
                    brand: 'Mobile Development',
                    description: "Mobil ilovalar yaratish. Android va iOS platformalari.",
                    fullDescription: "Mobile Developer smartfonlar uchun ilovalar yaratadi. Android (Java/Kotlin), iOS (Swift) yoki cross-platform (Flutter, React Native) texnologiyalaridan foydalanadi.",
                    material: 'Kotlin/Swift, Flutter/React Native, UI/UX, APIs',
                    color: 'Android Studio, Xcode, Flutter, Firebase',
                    season: 'Junior → Middle → Senior → Mobile Architect',
                    recommendation: "Mobil texnologiyalarni yoqtirgan, foydalanuvchi tajribasiga e'tibor beruvchi va doimiy o'rganishga tayyor bo'lgan dasturchilar uchun.",
                    priceUZS: "25-50 mln so'm/yil",
                    price: "$2,000-4,000",
                    size: '8-14 oy'
                },
                7: {
                    name: 'Product Manager',
                    brand: 'Product Management',
                    description: "Mahsulot strategiyasi, jamoani boshqarish, biznes va texnikani birlashtirish.",
                    fullDescription: "Product Manager mahsulot rivojlanishini boshqaradi. Biznes maqsadlari va texnik imkoniyatlarni muvozanatlaydi. Dasturchilar, dizaynerlar va marketing jamoasi bilan ishlaydi.",
                    material: 'Product Strategy, Agile/Scrum, Analytics, Communication',
                    color: 'Jira, Figma, Google Analytics, Notion, Miro',
                    season: 'Associate PM → PM → Senior PM → VP Product',
                    recommendation: "Rahbarlik qobiliyati, strategik fikrlash, texnik va biznes tushunchasi bo'lgan, jamoada ishlashni yaxshi ko'rgan kishilar uchun.",
                    priceUZS: "30-60 mln so'm/yil",
                    price: "$2,500-5,000",
                    size: '12-18 oy'
                },
                8: {
                    name: 'Video Editor',
                    brand: 'Content Creation',
                    description: "Video montaj, animatsiya, vizual effektlar va storytelling.",
                    fullDescription: "Video Editor videolarni tahrirlaydi va chiroyli hikoyalar yaratadi. YouTube, TikTok, Instagram uchun kontentlar, reklama videolar va ko'proq. Kreativlik va texnik ko'nikmalar kombinatsiyasi.",
                    material: 'Montaj asoslari, Color grading, Animatsiya, Storytelling',
                    color: 'Adobe Premiere Pro, After Effects, DaVinci Resolve',
                    season: 'Junior Editor → Editor → Senior → Creative Director',
                    recommendation: "Kreativ, storytelling va vizual san'atni yoqtiradigan, videolar orqali his-tuyg'ularni ifodalashni xohlaydigan kishilar uchun ideal.",
                    priceUZS: "10-25 mln so'm/yil",
                    price: "$800-2,000",
                    size: '3-6 oy'
                },
                9: {
                    name: 'DevOps Engineer',
                    brand: 'Infrastructure',
                    description: "Server boshqaruvi, avtomatlashtirish, cloud texnologiyalar.",
                    fullDescription: "DevOps Engineer dasturlarni serverga joylashtirish va ishlashini ta'minlaydi. AWS, Docker, Kubernetes ishlatadi. Development va Operations ni birlashtiradi.",
                    material: 'Linux, Docker, Kubernetes, AWS/Azure, CI/CD',
                    color: 'Jenkins, GitLab, Terraform, Ansible, Prometheus',
                    season: 'Junior → DevOps Engineer → Senior → Architect',
                    recommendation: "Tizimli fikrlash, avtomatlashtirish va muammolarni hal qilishni yaxshi ko'rgan texnik mutaxassislar uchun yuqori daromadli kasb.",
                    priceUZS: "30-55 mln so'm/yil",
                    price: "$2,500-4,500",
                    size: '10-16 oy'
                },
                10: {
                    name: 'Cybersecurity Specialist',
                    brand: 'Security',
                    description: "Kiberhavfsizlik, tizimlarni himoya qilish, xavflarni aniqlash.",
                    fullDescription: "Cybersecurity Specialist tizim va ma'lumotlarni himoya qiladi. Xakerlik hujumlarini oldini oladi, xavfsizlik testlari o'tkazadi. Juda talabgir va yuqori daromadli soha.",
                    material: 'Network Security, Ethical Hacking, Cryptography, Risk Management',
                    color: 'Kali Linux, Wireshark, Metasploit, Burp Suite',
                    season: 'Security Analyst → Specialist → Senior → CISO',
                    recommendation: "Texnik fikrlovchi, tafsilotlarga e'tibor beruvchi, muammolarni hal qilishni yaxshi ko'rgan va axborot xavfsizligi bilan qiziquvchilar uchun.",
                    priceUZS: "25-50 mln so'm/yil",
                    price: "$2,000-4,000",
                    size: '10-18 oy'
                },
                11: {
                    name: 'AI/ML Engineer',
                    brand: 'Artificial Intelligence',
                    description: "Sun'iy intellekt va mashinani o'rgatish. Kelajak texnologiyasi.",
                    fullDescription: "AI/ML Engineer sun'iy intellekt modellari yaratadi. ChatGPT kabi tizimlar orqasida shunday mutaxassislar turadi. Eng yuqori daromadli IT kasblaridan biri.",
                    material: 'Python, TensorFlow, PyTorch, Mathematics, Deep Learning',
                    color: 'Python, Jupyter, TensorFlow, Google Colab',
                    season: 'ML Engineer → Senior → AI Researcher → AI Architect',
                    recommendation: "Matematika va dasturlashni yaxshi biladigan, ilmiy tadqiqot va innovatsiya bilan qiziquvchi, yuqori darajali texnik ko'nikmalarga ega kishilar uchun.",
                    priceUZS: "40-75 mln so'm/yil",
                    price: "$3,000-6,000",
                    size: '12-24 oy'
                },
                12: {
                    name: 'Graphic Designer',
                    brand: 'Design',
                    description: "Grafik dizayn, brending, logotip, reklama materiallari yaratish.",
                    fullDescription: "Graphic Designer vizual kontentlar yaratadi - logotiplar, posterlar, brending materiallari. Adobe Photoshop, Illustrator ishlatadi. Kreativlik va texnik ko'nikmalar talab etiladi.",
                    material: 'Adobe Photoshop, Illustrator, InDesign, Typography, Color Theory',
                    color: 'Photoshop, Illustrator, Figma, Canva',
                    season: 'Junior Designer → Designer → Senior → Art Director',
                    recommendation: "Kreativ, vizual san'atni sevadigan, ranglar va kompozitsiya hissi bo'lgan, brendlar uchun vizual identifikatsiya yaratishni yoqtiradigan kishilar uchun.",
                    priceUZS: "8-20 mln so'm/yil",
                    price: "$600-1,500",
                    size: '3-5 oy'
                }
            },
            kutubxona: {
                category: {
                    women: 'Badiiy',
                    men: 'Biznes',
                    unisex: 'Universal'
                },
                categoryLabel: {
                    women: 'Badiiy adabiyot',
                    men: 'Biznes kitoblar',
                    unisex: 'Universal'
                },
                pagesPrefix: 'Sahifalar: ',
                1: { name: "Ikki eshik orasi", brand: "O'tkir Hoshimov", description: "O'zbek adabiyotining eng mashhur romanlaridan biri. Muhabbat va hayot haqida.", fullDescription: "O'tkir Hoshimovning eng mashhur asari. Kitobda inson hayoti, muhabbat, vafodorlik va xiyonat mavzulari chuqur ochib berilgan. Har bir o'zbek o'quvchisi o'qishi kerak bo'lgan asar.", material: 'Badiiy adabiyot', color: "O'zbek tili", season: '2010-yil', recommendation: "Badiiy adabiyotni yoqtiradigan, hayot va muhabbat haqida o'ylashni yaxshi ko'radigan o'quvchilar uchun mukammal tanlov.", price: "$12", priceUZS: "150,000 so'm", size: '350 bet' },
                2: { name: '1984', brand: 'George Orwell', description: 'Distopiya janrining eng mashhur asari. Totalitar tizim haqida.', fullDescription: "George Orwell'ning jahon adabiyotidagi eng mashhur asarlaridan biri. Totalitar jamiyat, nazorat, erkinlik va inson huquqlari haqida chuqur fikrlar. XXI asrda ham dolzarb.", material: 'Fantastika, Distopiya', color: "Ingliz tili (tarjima)", season: '1949-yil', recommendation: "Falsafa, siyosat va ijtimoiy masalalar bilan qiziquvchilar uchun o'qish shart. Zamonaviy dunyo haqida o'ylashga undaydi.", price: "$15", priceUZS: "190,000 so'm", size: '328 bet' },
                3: { name: 'Mehrobdan chayon', brand: 'Abdulla Qodiriy', description: "O'zbek klassik adabiyotining durdonasi. Tarixiy roman", fullDescription: "Abdulla Qodiriyning mashhur tarixiy romani. XIX asr oxirida O'rta Osiyodagi hayot, an'analar, muhabbat va ijtimoiy munosabatlar haqida. O'zbek adabiyotining klassik asari.", material: 'Tarixiy roman', color: "O'zbek tili", season: '1929-yil', recommendation: "O'zbek tarixi va madaniyatini o'rganmoqchi bo'lganlar uchun ajoyib tanlov. Klassik adabiyotni sevuvchilar uchun ideal.", price: "$10", priceUZS: "125,000 so'm", size: '280 bet' },
                4: { name: 'Atomic Habits', brand: 'James Clear', description: 'Oddiy odatlar orqali katta muvaffaqiyatlarga erishish haqida.', fullDescription: "James Clear'ning bestseller kitobi. Kichik odatlarni qanday qilib hayotingizni o'zgartiradigan kuchga aylantirish mumkinligi haqida. Amaliy maslahatlar va ilmiy yondashuv.", material: "O'z-o'zini rivojlantirish", color: "Ingliz tili (tarjima)", season: '2018-yil', recommendation: "Hayotini yaxshilash, yangi odatlar shakllantirish va maqsadlariga erishish istagan har bir kishi uchun. Juda amaliy va foydali.", price: "$18", priceUZS: "225,000 so'm", size: '320 bet' },
                5: { name: 'Sapiens', brand: 'Yuval Noah Harari', description: 'Insoniyat tarixi haqida ajoyib kitob. 70,000 yillik sayohat.', fullDescription: "Yuval Noah Harari'ning mashhur bestselleri. Homo sapiens paydo bo'lishidan tortib, zamonaviy jamiyatgacha bo'lgan insoniyat tarixini qiziqarli va tushunarli tilda bayon etadi.", material: 'Tarix, Falsafa', color: "Ingliz tili (tarjima)", season: '2011-yil', recommendation: "Insoniyat tarixi, jamiyat rivojlanishi va kelajak haqida o'ylashni yoqtiruvchilar uchun mukammal. Dunyoqarashni o'zgartiradi.", price: "$20", priceUZS: "250,000 so'm", size: '512 bet' },
                6: { name: "Sariq devni minib", brand: "Xudoyberdi To'xtaboyev", description: "Bolalar va o'smirlar uchun ajoyib hikoya. Sarguzasht va hayot darslari.", fullDescription: "Xudoyberdi To'xtaboyevning mashhur asari. Bolalar va o'smirlar uchun mo'ljallangan, lekin kattalar ham zavq bilan o'qiydi. Hayot, do'stlik va adolat haqida.", material: 'Bolalar adabiyoti', color: "O'zbek tili", season: '1970-yil', recommendation: "O'smirlar va yoshlar uchun ajoyib tanlov. O'zbek klassik bolalar adabiyotini sevuvchilar uchun ideal kitob.", price: "$8", priceUZS: "100,000 so'm", size: '200 bet' },
                7: { name: 'The 7 Habits', brand: 'Stephen Covey', description: 'Samarali odamlarning 7 ta odati. Shaxsiy va professional rivojlanish.', fullDescription: "Stephen Covey'ning dunyo bo'ylab 40 million nusxada sotilgan bestselleri. Samarali hayot, muvaffaqiyat va shaxsiy rivojlanish uchun zarur bo'lgan yetti odatni o'rgatadi.", material: "Biznes, O'z-o'zini rivojlantirish", color: "Ingliz tili (tarjima)", season: '1989-yil', recommendation: "Karyera va hayotda muvaffaqiyatga erishish istagan, rahbarlik ko'nikmalarini rivojlantirmoqchi bo'lganlar uchun.", price: "$16", priceUZS: "200,000 so'm", size: '381 bet' },
                8: { name: 'Kichkina shahzoda', brand: 'Antoine de Saint-Exupéry', description: "Bolalar va kattalar uchun falsafiy ertak. Sevgi va do'stlik haqida.", fullDescription: "Dunyoning eng mashhur kitoblaridan biri. Go'yo bolalar uchun yozilgan, lekin aslida kattalar uchun chuqur falsafiy ma'nolar bor. Sevgi, do'stlik va hayot qadriyatlari haqida.", material: 'Falsafiy ertak', color: "Frantsuz tili (tarjima)", season: '1943-yil', recommendation: "Har qanday yoshdagi o'quvchilar uchun. Hayot ma'nosini izlayotgan, chuqur fikrlarni yoqtiradigan kishilar uchun ideal.", price: "$9", priceUZS: "115,000 so'm", size: '96 bet' },
                9: { name: 'Dunyoning ishlash tartibi', brand: 'Ray Dalio', description: 'Muvaffaqiyatli investordan hayot va biznes tamoyillari.', fullDescription: "Dunyoning eng muvaffaqiyatli investorlaridan biri Ray Dalio'ning hayot va biznes tamoyillari. Qaror qabul qilish, muammolarni hal qilish va muvaffaqiyatga erishish haqida.", material: 'Biznes, Iqtisodiyot', color: "Ingliz tili (tarjima)", season: '2017-yil', recommendation: "Biznes, moliya va shaxsiy rivojlanish bilan qiziquvchilar uchun. Strategik fikrlashni o'rganmoqchilar uchun mukammal.", price: "$22", priceUZS: "275,000 so'm", size: '558 bet' },
                10: { name: "O'tkan kunlar", brand: 'Abdulla Qodiriy', description: "O'zbek adabiyotining boshqa klassik asari. Tarixiy roman.", fullDescription: "Abdulla Qodiriyning yana bir buyuk asari. XIX asr Toshkentida sodir bo'lgan voqealar, muhabbat va milliy an'analar haqida. O'zbek adabiyotining noyob durdonasi.", material: 'Tarixiy roman', color: "O'zbek tili", season: '1926-yil', recommendation: "O'zbek klassik adabiyotini sevuvchilar uchun zarur asar. Tarixiy romanlarni yoqtiradigan o'quvchilar uchun ajoyib.", price: "$11", priceUZS: "140,000 so'm", size: '320 bet' },
                11: { name: 'Thinking, Fast and Slow', brand: 'Daniel Kahneman', description: 'Inson fikrlash jarayoni va qaror qabul qilish psixologiyasi.', fullDescription: "Nobel mukofoti sovrindori Daniel Kahneman'ning mashhur kitobi. Inson miyasi qanday ishlaydi, biz qanday qaror qabul qilamiz va xatolardan qanday qochish mumkin.", material: 'Psixologiya, Ilmiy', color: "Ingliz tili (tarjima)", season: '2011-yil', recommendation: "Psixologiya, iqtisodiyot va qaror qabul qilish jarayonlari bilan qiziquvchilar uchun. O'z fikrlashingizni tushunmoqchilar uchun.", price: "$19", priceUZS: "240,000 so'm", size: '499 bet' },
                12: { name: 'Rich Dad Poor Dad', brand: 'Robert Kiyosaki', description: "Moliyaviy savodxonlik va boylikka erishish yo'llari.", fullDescription: "Robert Kiyosaki'ning dunyo bo'ylab bestselleri. Pul haqida to'g'ri fikrlash, investitsiya qilish va moliyaviy erkinlikka erishish yo'llari haqida oddiy va tushunarli tilda.", material: 'Moliya, Biznes', color: "Ingliz tili (tarjima)", season: '1997-yil', recommendation: "Moliyaviy savodxonlikni oshirish, pul bilan to'g'ri munosabatda bo'lishni o'rganish istagan har bir kishi uchun zarur kitob.", price: "$14", priceUZS: "175,000 so'm", size: '336 bet' }
            }
        },
        ru: {
            title: 'Цифровое поколение девушек',
            logo: 'Цифровое Поколение Девушек',
            hero_title: 'Цифровая и современная жизнь для девушек',
            hero_sub: 'Мы обучаем цифровым навыкам более 50 000 девушек!',
            card_oshxona_title: 'Кухня+',
            card_oshxona_desc: 'Современные блюда и секреты кулинарии',
            card_parfumeriya_title: 'Парфюмерия',
            card_parfumeriya_desc: 'Мир ароматов, духов и брендов',
            card_liboslar_title: 'Одежда',
            card_liboslar_desc: 'Стильная и подходящая одежда',
            card_kutubxona_title: 'Библиотека',
            card_kutubxona_desc: 'Полезные книги и статьи',
            card_raqamli_title: 'Мы изучаем IT',
            card_raqamli_desc: 'Цифровые профессии и технологии',
            card_guzallik_title: 'Салон красоты',
            card_guzallik_desc: 'Уход и советы по красоте',
            card_maslahatlar_title: 'Советы для девушек',
            card_maslahatlar_desc: 'Жизненная и психологическая поддержка',
            card_moda_title: 'Сезонная мода',
            card_moda_desc: 'Тренды и стиль по сезонам',
            card_salomatlik_title: 'Здоровье и психология',
            card_salomatlik_desc: 'Психическое и физическое здоровье',
            card_aloqa_title: 'Связаться с нами',
            card_aloqa_desc: 'Контакты и сотрудничество',
            footer_about_title: 'О проекте',
            footer_about_desc: 'Современная цифровая платформа для девушек',
            footer_menus_title: 'Меню',
            footer_menu_1: 'Направления',
            footer_menu_2: 'Советы',
            footer_menu_3: 'IT образование',
            footer_contact_title: 'Контакты',
            footer_email: 'Email: info@raqamlilodqizlari.uz',
            footer_year: '2025',
            maslahatlar: {
                life: [
                    "Каждое утро создавайте привычку быть благодарным.",
                    "Эффективно планируйте время, избегайте ненужных отвлечений.",
                    "Уделяйте 15-30 минут в день саморазвитию.",
                    "Ставьте небольшие цели и выполняйте их постепенно.",
                    "Проводите качественное время с друзьями и семьей."
                ],
                mental: [
                    "Медитируйте 5 минут каждый день.",
                    "Выполняйте упражнения на глубокое дыхание.",
                    "В стрессовых ситуациях используйте музыку для успокоения.",
                    "Записывайте негативные мысли и заменяйте их позитивными.",
                    "Перед сном избегайте экранов и отдыхайте."
                ],
                support: [
                    "Делитесь своими чувствами с друзьями или семьей.",
                    "При необходимости обращайтесь за профессиональной помощью.",
                    "Увеличьте общение с позитивными людьми.",
                    "Делайте себе небольшие подарки и повышайте мотивацию.",
                    "В трудных ситуациях старайтесь сохранять терпение и спокойствие."
                ]
            },
            kasblar: {
                category: {
                    women: 'Технические',
                    men: 'Креативные',
                    unisex: 'Бизнес'
                },
                categoryLabel: {
                    women: 'Техническая профессия',
                    men: 'Креативная профессия',
                    unisex: 'Бизнес профессия'
                },
                learnPrefix: "Обучение: ",
                1: {
                    name: 'Frontend разработчик',
                    brand: 'Веб-разработка',
                    description: "Создание видимой части веб-сайтов. HTML, CSS, JavaScript.",
                    fullDescription: "Frontend разработчик создает видимую пользователю часть веб-сайтов. Превращает дизайн в код и создает интерактивные, красивые веб-сайты. Использует современные технологии такие как React, Vue.js, Angular.",
                    material: 'HTML, CSS, JavaScript, React, Git',
                    color: 'VS Code, Figma, Chrome DevTools',
                    season: 'Junior → Middle → Senior → Team Lead',
                    recommendation: "Идеально для тех, кто любит визуальное и креативное мышление, находит интересной комбинацию дизайна и программирования.",
                    priceUZS: "20-40 млн сум/год",
                    price: "$1,500-3,000",
                    size: '6-12 месяцев'
                },
                2: {
                    name: 'UX/UI Дизайнер',
                    brand: 'Дизайн',
                    description: 'Пользовательский опыт и дизайн интерфейса. Красивые и удобные приложения.',
                    fullDescription: "UX/UI дизайнер создает удобный и красивый интерфейс для пользователей. Изучает пользовательский опыт, готовит wireframe и прототипы. Комбинация дизайна и психологии.",
                    material: 'Основы дизайна, Типографика, Цвета, UX принципы',
                    color: 'Figma, Adobe XD, Sketch, Photoshop',
                    season: 'Junior Designer → Middle → Senior → Lead Designer',
                    recommendation: 'Идеальная профессия для креативно мыслящих, ценящих эстетику и понимающих потребности людей.',
                    priceUZS: "15-35 млн сум/год",
                    price: "$1,200-2,500",
                    size: '4-8 месяцев'
                },
                3: {
                    name: 'Python разработчик',
                    brand: 'Backend разработка',
                    description: "Серверное программирование, база данных, AI/ML. Язык Python.",
                    fullDescription: "Python разработчик пишет серверную логику. Управляет backend частью веб-приложений, базами данных. Python - самый популярный язык для AI, ML и Data Science.",
                    material: 'Python, Django/Flask, SQL, APIs, Linux',
                    color: 'PyCharm, VS Code, PostgreSQL, Docker',
                    season: 'Junior → Middle → Senior → Tech Lead',
                    recommendation: "Для технических мыслителей, любящих решать логические задачи, работать с данными и создавать сложные системы.",
                    priceUZS: "25-45 млн сум/год",
                    price: "$1,800-3,500",
                    size: '8-14 месяцев'
                },
                4: {
                    name: 'Цифровой маркетинг',
                    brand: 'Маркетинг',
                    description: "Цифровой маркетинг, SMM, SEO, управление контентом.",
                    fullDescription: "Специалист по цифровому маркетингу продвигает продукты и бренды в интернете. Находит клиентов через социальные сети, Google Ads, SEO. Комбинация креативности и аналитики.",
                    material: 'SMM, SEO, Google Ads, Контент-стратегия, Аналитика',
                    color: 'Google Analytics, Facebook Ads, Canva, Hootsuite',
                    season: 'SMM Manager → Marketing Manager → CMO',
                    recommendation: "Отличный выбор для коммуникабельных, креативных, понимающих психологию людей и интересующихся бизнесом.",
                    priceUZS: "10-25 млн сум/год",
                    price: "$800-2,000",
                    size: '3-6 месяцев'
                },
                5: {
                    name: 'Аналитик данных',
                    brand: 'Data Science',
                    description: "Анализ данных, статистика, визуализация и прогнозирование.",
                    fullDescription: "Аналитик данных извлекает ценные выводы из данных. Анализирует большие объемы данных, создает графики и помогает в принятии бизнес-решений.",
                    material: 'Excel, SQL, Python/R, Статистика, Визуализация',
                    color: 'Python, Tableau, Power BI, SQL, Jupyter',
                    season: 'Junior Analyst → Analyst → Senior → Data Scientist',
                    recommendation: "Для любящих работать с цифрами, аналитически мыслящих и интересующихся решением логических задач.",
                    priceUZS: "20-40 млн сум/год",
                    price: "$1,500-3,000",
                    size: '6-10 месяцев'
                },
                6: {
                    name: 'Мобильный разработчик',
                    brand: 'Мобильная разработка',
                    description: "Создание мобильных приложений. Платформы Android и iOS.",
                    fullDescription: "Мобильный разработчик создает приложения для смартфонов. Использует Android (Java/Kotlin), iOS (Swift) или кросс-платформенные технологии (Flutter, React Native).",
                    material: 'Kotlin/Swift, Flutter/React Native, UI/UX, APIs',
                    color: 'Android Studio, Xcode, Flutter, Firebase',
                    season: 'Junior → Middle → Senior → Mobile Architect',
                    recommendation: "Для любящих мобильные технологии, обращающих внимание на пользовательский опыт и готовых к постоянному обучению программистов.",
                    priceUZS: "25-50 млн сум/год",
                    price: "$2,000-4,000",
                    size: '8-14 месяцев'
                },
                7: {
                    name: 'Продакт-менеджер',
                    brand: 'Управление продуктом',
                    description: "Стратегия продукта, управление командой, объединение бизнеса и технологий.",
                    fullDescription: "Продакт-менеджер управляет развитием продукта. Балансирует бизнес-цели и технические возможности. Работает с программистами, дизайнерами и маркетинговой командой.",
                    material: 'Product Strategy, Agile/Scrum, Analytics, Communication',
                    color: 'Jira, Figma, Google Analytics, Notion, Miro',
                    season: 'Associate PM → PM → Senior PM → VP Product',
                    recommendation: "Для обладающих лидерскими качествами, стратегическим мышлением, техническим и бизнес-пониманием, любящих работать в команде.",
                    priceUZS: "30-60 млн сум/год",
                    price: "$2,500-5,000",
                    size: '12-18 месяцев'
                },
                8: {
                    name: 'Видеоредактор',
                    brand: 'Создание контента',
                    description: "Видеомонтаж, анимация, визуальные эффекты и сторителлинг.",
                    fullDescription: "Видеоредактор редактирует видео и создает красивые истории. Контент для YouTube, TikTok, Instagram, рекламные видео и многое другое. Комбинация креативности и технических навыков.",
                    material: 'Основы монтажа, Color grading, Анимация, Сторителлинг',
                    color: 'Adobe Premiere Pro, After Effects, DaVinci Resolve',
                    season: 'Junior Editor → Editor → Senior → Creative Director',
                    recommendation: "Идеально для креативных, любящих сторителлинг и визуальное искусство, желающих выражать эмоции через видео.",
                    priceUZS: "10-25 млн сум/год",
                    price: "$800-2,000",
                    size: '3-6 месяцев'
                },
                9: {
                    name: 'DevOps инженер',
                    brand: 'Инфраструктура',
                    description: "Управление серверами, автоматизация, облачные технологии.",
                    fullDescription: "DevOps инженер размещает программы на сервере и обеспечивает их работу. Использует AWS, Docker, Kubernetes. Объединяет Development и Operations.",
                    material: 'Linux, Docker, Kubernetes, AWS/Azure, CI/CD',
                    color: 'Jenkins, GitLab, Terraform, Ansible, Prometheus',
                    season: 'Junior → DevOps Engineer → Senior → Architect',
                    recommendation: "Высокооплачиваемая профессия для технических специалистов, любящих системное мышление, автоматизацию и решение проблем.",
                    priceUZS: "30-55 млн сум/год",
                    price: "$2,500-4,500",
                    size: '10-16 месяцев'
                },
                10: {
                    name: 'Специалист по кибербезопасности',
                    brand: 'Безопасность',
                    description: "Кибербезопасность, защита систем, выявление угроз.",
                    fullDescription: "Специалист по кибербезопасности защищает системы и данные. Предотвращает хакерские атаки, проводит тесты безопасности. Очень востребованная и высокооплачиваемая область.",
                    material: 'Network Security, Ethical Hacking, Cryptography, Risk Management',
                    color: 'Kali Linux, Wireshark, Metasploit, Burp Suite',
                    season: 'Security Analyst → Specialist → Senior → CISO',
                    recommendation: "Для технически мыслящих, внимательных к деталям, любящих решать проблемы и интересующихся информационной безопасностью.",
                    priceUZS: "25-50 млн сум/год",
                    price: "$2,000-4,000",
                    size: '10-18 месяцев'
                },
                11: {
                    name: 'AI/ML инженер',
                    brand: 'Искусственный интеллект',
                    description: "Искусственный интеллект и машинное обучение. Технология будущего.",
                    fullDescription: "AI/ML инженер создает модели искусственного интеллекта. Такие специалисты стоят за системами вроде ChatGPT. Одна из самых высокооплачиваемых IT-профессий.",
                    material: 'Python, TensorFlow, PyTorch, Mathematics, Deep Learning',
                    color: 'Python, Jupyter, TensorFlow, Google Colab',
                    season: 'ML Engineer → Senior → AI Researcher → AI Architect',
                    recommendation: "Для хорошо знающих математику и программирование, интересующихся научными исследованиями и инновациями, обладающих высокими техническими навыками.",
                    priceUZS: "40-75 млн сум/год",
                    price: "$3,000-6,000",
                    size: '12-24 месяца'
                },
                12: {
                    name: 'Графический дизайнер',
                    brand: 'Дизайн',
                    description: "Графический дизайн, брендинг, логотип, создание рекламных материалов.",
                    fullDescription: "Графический дизайнер создает визуальный контент - логотипы, постеры, брендинговые материалы. Использует Adobe Photoshop, Illustrator. Требуются креативность и технические навыки.",
                    material: 'Adobe Photoshop, Illustrator, InDesign, Typography, Color Theory',
                    color: 'Photoshop, Illustrator, Figma, Canva',
                    season: 'Junior Designer → Designer → Senior → Art Director',
                    recommendation: "Для креативных, любящих визуальное искусство, обладающих чувством цвета и композиции, желающих создавать визуальную идентификацию для брендов.",
                    priceUZS: "8-20 млн сум/год",
                    price: "$600-1,500",
                    size: '3-5 месяцев'
                }
            },
            kutubxona: {
                category: {
                    women: 'Художественная',
                    men: 'Бизнес',
                    unisex: 'Универсальная'
                },
                categoryLabel: {
                    women: 'Художественная литература',
                    men: 'Бизнес книги',
                    unisex: 'Универсальная'
                },
                pagesPrefix: 'Страниц: ',
                1: { name: "Между двумя дверьми", brand: "Уткир Хошимов", description: "Один из самых известных романов узбекской литературы. О любви и жизни.", fullDescription: "Самое известное произведение Уткира Хошимова. В книге глубоко раскрываются темы человеческой жизни, любви, верности и измены. Произведение, которое должен прочитать каждый узбекский читатель.", material: 'Художественная литература', color: "Узбекский язык", season: '2010 год', recommendation: "Отличный выбор для любящих художественную литературу, любящих размышлять о жизни и любви.", price: "$12", priceUZS: "150,000 сум", size: '350 стр' },
                2: { name: '1984', brand: 'Джордж Оруэлл', description: 'Самое известное произведение жанра антиутопии. О тоталитарной системе.', fullDescription: "Одно из самых известных произведений Джорджа Оруэлла в мировой литературе. Глубокие мысли о тоталитарном обществе, контроле, свободе и правах человека. Актуально и в XXI веке.", material: 'Фантастика, Антиутопия', color: "Английский язык (перевод)", season: '1949 год', recommendation: "Обязательно к прочтению для интересующихся философией, политикой и социальными вопросами. Заставляет задуматься о современном мире.", price: "$15", priceUZS: "190,000 сум", size: '328 стр' },
                3: { name: 'Минувшие дни', brand: 'Абдулла Кадыри', description: 'Жемчужина узбекской классической литературы. Исторический роман.', fullDescription: "Знаменитый исторический роман Абдуллы Кадыри. О жизни, традициях, любви и социальных отношениях в Центральной Азии конца XIX века. Классическое произведение узбекской литературы.", material: 'Исторический роман', color: "Узбекский язык", season: '1929 год', recommendation: "Отличный выбор для желающих изучить узбекскую историю и культуру. Идеально для любителей классической литературы.", price: "$10", priceUZS: "125,000 сум", size: '280 стр' },
                4: { name: 'Атомные привычки', brand: 'Джеймс Клир', description: 'О достижении больших успехов через простые привычки.', fullDescription: "Книга-бестселлер Джеймса Клира. О том, как превратить маленькие привычки в силу, меняющую вашу жизнь. Практические советы и научный подход.", material: "Саморазвитие", color: "Английский язык (перевод)", season: '2018 год', recommendation: "Для каждого, кто хочет улучшить свою жизнь, сформировать новые привычки и достичь своих целей. Очень практично и полезно.", price: "$18", priceUZS: "225,000 сум", size: '320 стр' },
                5: { name: 'Sapiens', brand: 'Юваль Ной Харари', description: 'Удивительная книга об истории человечества. Путешествие длиной 70,000 лет.', fullDescription: "Знаменитый бестселлер Юваля Ноя Харари. Излагает историю человечества от появления Homo sapiens до современного общества в интересной и понятной форме.", material: 'История, Философия', color: "Английский язык (перевод)", season: '2011 год', recommendation: "Отлично для любящих размышлять об истории человечества, развитии общества и будущем. Меняет мировоззрение.", price: "$20", priceUZS: "250,000 сум", size: '512 стр' },
                6: { name: "Верхом на желтом верблюде", brand: "Худойберди Тухтабоев", description: "Замечательная история для детей и подростков. Приключения и жизненные уроки.", fullDescription: "Знаменитое произведение Худойберди Тухтабоева. Предназначено для детей и подростков, но взрослые тоже читают с удовольствием. О жизни, дружбе и справедливости.", material: 'Детская литература', color: "Узбекский язык", season: '1970 год', recommendation: "Отличный выбор для подростков и молодежи. Идеальная книга для любителей узбекской классической детской литературы.", price: "$8", priceUZS: "100,000 сум", size: '200 стр' },
                7: { name: '7 навыков', brand: 'Стивен Кови', description: '7 навыков эффективных людей. Личное и профессиональное развитие.', fullDescription: "Бестселлер Стивена Кови, проданный тиражом 40 миллионов экземпляров по всему миру. Обучает семи навыкам, необходимым для эффективной жизни, успеха и личного развития.", material: "Бизнес, Саморазвитие", color: "Английский язык (перевод)", season: '1989 год', recommendation: "Для желающих достичь успеха в карьере и жизни, развить лидерские качества.", price: "$16", priceUZS: "200,000 сум", size: '381 стр' },
                8: { name: 'Маленький принц', brand: 'Антуан де Сент-Экзюпери', description: 'Философская сказка для детей и взрослых. О любви и дружбе.', fullDescription: "Одна из самых известных книг в мире. Как будто написана для детей, но на самом деле содержит глубокий философский смысл для взрослых. О любви, дружбе и жизненных ценностях.", material: 'Философская сказка', color: "Французский язык (перевод)", season: '1943 год', recommendation: "Для читателей любого возраста. Идеально для ищущих смысл жизни, любящих глубокие мысли.", price: "$9", priceUZS: "115,000 сум", size: '96 стр' },
                9: { name: 'Принципы', brand: 'Рэй Далио', description: 'Жизненные и бизнес-принципы от успешного инвестора.', fullDescription: "Жизненные и бизнес-принципы Рэя Далио, одного из самых успешных инвесторов мира. О принятии решений, решении проблем и достижении успеха.", material: 'Бизнес, Экономика', color: "Английский язык (перевод)", season: '2017 год', recommendation: "Для интересующихся бизнесом, финансами и личным развитием. Отлично для желающих научиться стратегическому мышлению.", price: "$22", priceUZS: "275,000 сум", size: '558 стр' },
                10: { name: "Минувшие дни", brand: 'Абдулла Кадыри', description: "Другое классическое произведение узбекской литературы. Исторический роман.", fullDescription: "Еще одно великое произведение Абдуллы Кадыри. О событиях, любви и национальных традициях в Ташкенте XIX века. Уникальная жемчужина узбекской литературы.", material: 'Исторический роман', color: "Узбекский язык", season: '1926 год', recommendation: "Необходимое произведение для любителей узбекской классической литературы. Отлично для любящих исторические романы.", price: "$11", priceUZS: "140,000 сум", size: '320 стр' },
                11: { name: 'Думай медленно... Решай быстро', brand: 'Даниэль Канеман', description: 'Процесс человеческого мышления и психология принятия решений.', fullDescription: "Знаменитая книга лауреата Нобелевской премии Даниэля Канемана. Как работает человеческий мозг, как мы принимаем решения и как избежать ошибок.", material: 'Психология, Научная', color: "Английский язык (перевод)", season: '2011 год', recommendation: "Для интересующихся психологией, экономикой и процессами принятия решений. Для желающих понять свое мышление.", price: "$19", priceUZS: "240,000 сум", size: '499 стр' },
                12: { name: 'Богатый папа, бедный папа', brand: 'Роберт Кийосаки', description: 'Финансовая грамотность и пути к богатству.', fullDescription: "Мировой бестселлер Роберта Кийосаки. О правильном мышлении о деньгах, инвестировании и путях к финансовой свободе простым и понятным языком.", material: 'Финансы, Бизнес', color: "Английский язык (перевод)", season: '1997 год', recommendation: "Необходимая книга для каждого, кто хочет повысить финансовую грамотность, научиться правильным отношениям с деньгами.", price: "$14", priceUZS: "175,000 сум", size: '336 стр' }
            }
        },
        en: {
            title: 'Digital Generation Girls',
            logo: 'Digital Generation Girls',
            hero_title: 'Digital and modern life for girls',
            hero_sub: 'We empower 50,000+ girls with digital skills!',
            card_oshxona_title: 'Kitchen+',
            card_oshxona_desc: 'Modern recipes and cooking secrets',
            card_parfumeriya_title: 'Perfumery',
            card_parfumeriya_desc: 'A world of scents, perfumes and brands',
            card_liboslar_title: 'Clothing',
            card_liboslar_desc: 'Style and dressing for taste',
            card_kutubxona_title: 'Library',
            card_kutubxona_desc: 'Useful books and articles',
            card_raqamli_title: 'We learn IT',
            card_raqamli_desc: 'Digital professions and technologies',
            card_guzallik_title: 'Beauty Salon',
            card_guzallik_desc: 'Care and beauty tips',
            card_maslahatlar_title: 'Advice for girls',
            card_maslahatlar_desc: 'Life and mental support',
            card_moda_title: 'Seasonal fashion',
            card_moda_desc: 'Trends and seasonal styles',
            card_salomatlik_title: 'Health & Psychology',
            card_salomatlik_desc: 'Mental and physical wellbeing',
            card_aloqa_title: 'Contact Us',
            card_aloqa_desc: 'Contact and collaboration',
            footer_about_title: 'About the project',
            footer_about_desc: 'A modern digital platform for girls',
            footer_menus_title: 'Menus',
            footer_menu_1: 'Directions',
            footer_menu_2: 'Advice',
            footer_menu_3: 'IT education',
            footer_contact_title: 'Contact',
            footer_email: 'Email: info@raqamlilodqizlari.uz',
            footer_year: '2025',
            maslahatlar: {
                life: [
                    "Create a habit of expressing gratitude every morning.",
                    "Plan your time effectively, avoid unnecessary distractions.",
                    "Dedicate 15-30 minutes daily to self-development.",
                    "Set small goals and accomplish them step by step.",
                    "Spend quality time with friends and family."
                ],
                mental: [
                    "Meditate for 5 minutes every day.",
                    "Practice deep breathing exercises.",
                    "Use music to calm yourself in stressfulsituations.",
                    "Write down negative thoughts and replace them with positive ones.",
                    "Avoid screens before bed and rest."
                ],
                support: [
                    "Share your feelings with friends or family.",
                    "Seek professional help if needed.",
                    "Increase communication with positive people.",
                    "Give yourself small gifts and boost motivation.",
                    "Try to maintain patience and calmness in difficult situations."
                ]
            },
            kasblar: {
                category: {
                    women: 'Technical',
                    men: 'Creative',
                    unisex: 'Business'
                },
                categoryLabel: {
                    women: 'Technical profession',
                    men: 'Creative profession',
                    unisex: 'Business profession'
                },
                learnPrefix: "Learning: ",
                1: {
                    name: 'Frontend Developer',
                    brand: 'Web Development',
                    description: "Creating the visible part of websites. HTML, CSS, JavaScript.",
                    fullDescription: "Frontend Developer creates the user-facing part of websites. Turns design into code and creates interactive, beautiful websites. Uses modern technologies like React, Vue.js, Angular.",
                    material: 'HTML, CSS, JavaScript, React, Git',
                    color: 'VS Code, Figma, Chrome DevTools',
                    season: 'Junior → Middle → Senior → Team Lead',
                    recommendation: "Ideal for those who enjoy visual and creative thinking, find the combination of design and coding interesting.",
                    priceUZS: "20-40 million UZS/year",
                    price: "$1,500-3,000",
                    size: '6-12 months'
                },
                2: {
                    name: 'UX/UI Designer',
                    brand: 'Design',
                    description: 'User experience and interface design. Beautiful and convenient applications.',
                    fullDescription: "UX/UI Designer creates convenient and beautiful interfaces for users. Studies user experience, prepares wireframes and prototypes. Combination of design and psychology.",
                    material: 'Design basics, Typography, Colors, UX principles',
                    color: 'Figma, Adobe XD, Sketch, Photoshop',
                    season: 'Junior Designer → Middle → Senior → Lead Designer',
                    recommendation: "Perfect profession for creative thinkers who appreciate aesthetics and understand people's needs.",
                    priceUZS: "15-35 million UZS/year",
                    price: "$1,200-2,500",
                    size: '4-8 months'
                },
                3: {
                    name: 'Python Developer',
                    brand: 'Backend Development',
                    description: "Server programming, database, AI/ML. Python language.",
                    fullDescription: "Python Developer writes server-side logic. Manages backend of web applications, databases. Python - the most popular language for AI, ML and Data Science.",
                    material: 'Python, Django/Flask, SQL, APIs, Linux',
                    color: 'PyCharm, VS Code, PostgreSQL, Docker',
                    season: 'Junior → Middle → Senior → Tech Lead',
                    recommendation: "For technical thinkers who enjoy solving logical problems, working with data and creating complex systems.",
                    priceUZS: "25-45 million UZS/year",
                    price: "$1,800-3,500",
                    size: '8-14 months'
                },
                4: {
                    name: 'Digital Marketing',
                    brand: 'Marketing',
                    description: "Digital marketing, SMM, SEO, content management.",
                    fullDescription: "Digital Marketing specialist promotes products and brands online. Finds clients through social media, Google Ads, SEO. Combination of creativity and analytics.",
                    material: 'SMM, SEO, Google Ads, Content Strategy, Analytics',
                    color: 'Google Analytics, Facebook Ads, Canva, Hootsuite',
                    season: 'SMM Manager → Marketing Manager → CMO',
                    recommendation: "Great choice for communicative, creative people who understand human psychology and are interested in business.",
                    priceUZS: "10-25 million UZS/year",
                    price: "$800-2,000",
                    size: '3-6 months'
                },
                5: {
                    name: 'Data Analyst',
                    brand: 'Data Science',
                    description: "Data analysis, statistics, visualization and forecasting.",
                    fullDescription: "Data Analyst extracts valuable insights from data. Analyzes large volumes of data, creates charts and helps in business decision-making.",
                    material: 'Excel, SQL, Python/R, Statistics, Visualization',
                    color: 'Python, Tableau, Power BI, SQL, Jupyter',
                    season: 'Junior Analyst → Analyst → Senior → Data Scientist',
                    recommendation: "For those who enjoy working with numbers, analytical thinking and find solving logical problems interesting.",
                    priceUZS: "20-40 million UZS/year",
                    price: "$1,500-3,000",
                    size: '6-10 months'
                },
                6: {
                    name: 'Mobile Developer',
                    brand: 'Mobile Development',
                    description: "Creating mobile applications. Android and iOS platforms.",
                    fullDescription: "Mobile Developer creates applications for smartphones. Uses Android (Java/Kotlin), iOS (Swift) or cross-platform technologies (Flutter, React Native).",
                    material: 'Kotlin/Swift, Flutter/React Native, UI/UX, APIs',
                    color: 'Android Studio, Xcode, Flutter, Firebase',
                    season: 'Junior → Middle → Senior → Mobile Architect',
                    recommendation: "For developers who love mobile technologies, pay attention to user experience and are ready for continuous learning.",
                    priceUZS: "25-50 million UZS/year",
                    price: "$2,000-4,000",
                    size: '8-14 months'
                },
                7: {
                    name: 'Product Manager',
                    brand: 'Product Management',
                    description: "Product strategy, team management, combining business and technology.",
                    fullDescription: "Product Manager manages product development. Balances business goals and technical capabilities. Works with developers, designers and marketing team.",
                    material: 'Product Strategy, Agile/Scrum, Analytics, Communication',
                    color: 'Jira, Figma, Google Analytics, Notion, Miro',
                    season: 'Associate PM → PM → Senior PM → VP Product',
                    recommendation: "For those with leadership skills, strategic thinking, technical and business understanding, who love working in teams.",
                    priceUZS: "30-60 million UZS/year",
                    price: "$2,500-5,000",
                    size: '12-18 months'
                },
                8: {
                    name: 'Video Editor',
                    brand: 'Content Creation',
                    description: "Video editing, animation, visual effects and storytelling.",
                    fullDescription: "Video Editor edits videos and creates beautiful stories. Content for YouTube, TikTok, Instagram, advertising videos and more. Combination of creativity and technical skills.",
                    material: 'Editing basics, Color grading, Animation, Storytelling',
                    color: 'Adobe Premiere Pro, After Effects, DaVinci Resolve',
                    season: 'Junior Editor → Editor → Senior → Creative Director',
                    recommendation: "Ideal for creative people who love storytelling and visual art, want to express emotions through videos.",
                    priceUZS: "10-25 million UZS/year",
                    price: "$800-2,000",
                    size: '3-6 months'
                },
                9: {
                    name: 'DevOps Engineer',
                    brand: 'Infrastructure',
                    description: "Server management, automation, cloud technologies.",
                    fullDescription: "DevOps Engineer deploys programs to servers and ensures their operation. Uses AWS, Docker, Kubernetes. Combines Development and Operations.",
                    material: 'Linux, Docker, Kubernetes, AWS/Azure, CI/CD',
                    color: 'Jenkins, GitLab, Terraform, Ansible, Prometheus',
                    season: 'Junior → DevOps Engineer → Senior → Architect',
                    recommendation: "High-paying profession for technical specialists who love systematic thinking, automation and problem solving.",
                    priceUZS: "30-55 million UZS/year",
                    price: "$2,500-4,500",
                    size: '10-16 months'
                },
                10: {
                    name: 'Cybersecurity Specialist',
                    brand: 'Security',
                    description: "Cybersecurity, system protection, threat detection.",
                    fullDescription: "Cybersecurity Specialist protects systems and data. Prevents hacker attacks, conducts security tests. Very demanding and high-paying field.",
                    material: 'Network Security, Ethical Hacking, Cryptography, Risk Management',
                    color: 'Kali Linux, Wireshark, Metasploit, Burp Suite',
                    season: 'Security Analyst → Specialist → Senior → CISO',
                    recommendation: "For technical thinkers, detail-oriented, who love problem solving and are interested in information security.",
                    priceUZS: "25-50 million UZS/year",
                    price: "$2,000-4,000",
                    size: '10-18 months'
                },
                11: {
                    name: 'AI/ML Engineer',
                    brand: 'Artificial Intelligence',
                    description: "Artificial intelligence and machine learning. Future technology.",
                    fullDescription: "AI/ML Engineer creates artificial intelligence models. Such specialists stand behind systems like ChatGPT. One of the highest-paying IT professions.",
                    material: 'Python, TensorFlow, PyTorch, Mathematics, Deep Learning',
                    color: 'Python, Jupyter, TensorFlow, Google Colab',
                    season: 'ML Engineer → Senior → AI Researcher → AI Architect',
                    recommendation: "For those who know mathematics and programming well, interested in scientific research and innovation, with high-level technical skills.",
                    priceUZS: "40-75 million UZS/year",
                    price: "$3,000-6,000",
                    size: '12-24 months'
                },
                12: {
                    name: 'Graphic Designer',
                    brand: 'Design',
                    description: "Graphic design, branding, logo, creating advertising materials.",
                    fullDescription: "Graphic Designer creates visual content - logos, posters, branding materials. Uses Adobe Photoshop, Illustrator. Creativity and technical skills required.",
                    material: 'Adobe Photoshop, Illustrator, InDesign, Typography, Color Theory',
                    color: 'Photoshop, Illustrator, Figma, Canva',
                    season: 'Junior Designer → Designer → Senior → Art Director',
                    recommendation: "For creative people who love visual art, have a sense of colors and composition, want to create visual identification for brands.",
                    priceUZS: "8-20 million UZS/year",
                    price: "$600-1,500",
                    size: '3-5 months'
                }
            },
            kutubxona: {
                category: {
                    women: 'Fiction',
                    men: 'Business',
                    unisex: 'Universal'
                },
                categoryLabel: {
                    women: 'Fiction',
                    men: 'Business books',
                    unisex: 'Universal'
                },
                pagesPrefix: 'Pages: ',
                1: { name: "Between Two Doors", brand: "O'tkir Hoshimov", description: "One of the most famous novels of Uzbek literature. About love and life.", fullDescription: "O'tkir Hoshimov's most famous work. The book deeply reveals themes of human life, love, loyalty and betrayal. A work that every Uzbek reader should read.", material: 'Fiction', color: "Uzbek language", season: '2010', recommendation: "Perfect choice for those who enjoy fiction and love thinking about life and love.", price: "$12", priceUZS: "150,000 UZS", size: '350 pages' },
                2: { name: '1984', brand: 'George Orwell', description: 'The most famous work of the dystopian genre. About totalitarian system.', fullDescription: "One of George Orwell's most famous works in world literature. Deep thoughts about totalitarian society, control, freedom and human rights. Still relevant in the 21st century.", material: 'Fiction, Dystopia', color: "English (translation)", season: '1949', recommendation: "Must-read for those interested in philosophy, politics and social issues. Makes you think about the modern world.", price: "$15", priceUZS: "190,000 UZS", size: '328 pages' },
                3: { name: 'Bygone Days', brand: 'Abdulla Qodiriy', description: 'A gem of Uzbek classical literature. Historical novel.', fullDescription: "Abdulla Qodiriy's famous historical novel. About life, traditions, love and social relations in Central Asia in the late 19th century. A classic work of Uzbek literature.", material: 'Historical novel', color: "Uzbek language", season: '1929', recommendation: "Great choice for those wanting to learn about Uzbek history and culture. Ideal for lovers of classical literature.", price: "$10", priceUZS: "125,000 UZS", size: '280 pages' },
                4: { name: 'Atomic Habits', brand: 'James Clear', description: 'About achieving great success through simple habits.', fullDescription: "James Clear's bestseller. About how to turn small habits into a force that changes your life. Practical advice and scientific approach.", material: "Self-development", color: "English (translation)", season: '2018', recommendation: "For everyone who wants to improve their life, form new habits and achieve their goals. Very practical and useful.", price: "$18", priceUZS: "225,000 UZS", size: '320 pages' },
                5: { name: 'Sapiens', brand: 'Yuval Noah Harari', description: 'Amazing book about human history. A 70,000-year journey.', fullDescription: "Yuval Noah Harari's famous bestseller. Presents human history from the emergence of Homo sapiens to modern society in an interesting and understandable way.", material: 'History, Philosophy', color: "English (translation)", season: '2011', recommendation: "Perfect for those who love thinking about human history, societal development and the future. Changes worldview.", price: "$20", priceUZS: "250,000 UZS", size: '512 pages' },
                6: {
                    name: "Riding the Yellow Camel", brand: "Xudoyberdi To'xtaboyev", description: "Wonderful story for children and teenagers. Adventure and life lessons.", fullDescription: "Xudoyberdi To'xtaboyev's famous work. Intended for children and teenagers, but adults also read with pleasure. About life, friendship and justice.", material: "Children's literature", color: "Uzbek language", season: '1970', recommendation: "Great choice for teenagers and youth. Ideal book for lovers of Uzbek classical children's literature.", price: "$8", priceUZS: "100,000 UZS", size: '200 pages'
                },
                7: { name: 'The 7 Habits', brand: 'Stephen Covey', description: '7 habits of effective people. Personal and professional development.', fullDescription: "Stephen Covey's bestseller, sold 40 million copies worldwide. Teaches seven habits necessary for effective life, success and personal development.", material: "Business, Self-development", color: "English (translation)", season: '1989', recommendation: "For those wanting to achieve success in career and life, develop leadership skills.", price: "$16", priceUZS: "200,000 UZS", size: '381 pages' },
                8: { name: 'The Little Prince', brand: 'Antoine de Saint-Exupéry', description: 'Philosophical tale for children and adults. About love and friendship.', fullDescription: "One of the most famous books in the world. Seemingly written for children, but actually contains deep philosophical meaning for adults. About love, friendship and life values.", material: 'Philosophical tale', color: "French (translation)", season: '1943', recommendation: "For readers of any age. Ideal for those seeking life's meaning, loving deep thoughts.", price: "$9", priceUZS: "115,000 UZS", size: '96 pages' },
                9: { name: 'Principles', brand: 'Ray Dalio', description: 'Life and business principles from a successful investor.', fullDescription: "Life and business principles of Ray Dalio, one of the world's most successful investors. About decision-making, problem solving and achieving success.", material: 'Business, Economics', color: "English (translation)", season: '2017', recommendation: "For those interested in business, finance and personal development. Perfect for those wanting to learn strategic thinking.", price: "$22", priceUZS: "275,000 UZS", size: '558 pages' },
                10: { name: "Bygone Days", brand: 'Abdulla Qodiriy', description: "Another classic work of Uzbek literature. Historical novel.", fullDescription: "Another great work by Abdulla Qodiriy. About events, love and national traditions in 19th century Tashkent. A unique gem of Uzbek literature.", material: 'Historical novel', color: "Uzbek language", season: '1926', recommendation: "Essential work for lovers of Uzbek classical literature. Great for those who enjoy historical novels.", price: "$11", priceUZS: "140,000 UZS", size: '320 pages' },
                11: { name: 'Thinking, Fast and Slow', brand: 'Daniel Kahneman', description: 'Human thinking process and psychology of decision-making.', fullDescription: "Famous book by Nobel Prize winner Daniel Kahneman. How the human brain works, how we make decisions and how to avoid mistakes.", material: 'Psychology, Scientific', color: "English (translation)", season: '2011', recommendation: "For those interested in psychology, economics and decision-making processes. For those wanting to understand their thinking.", price: "$19", priceUZS: "240,000 UZS", size: '499 pages' },
                12: { name: 'Rich Dad Poor Dad', brand: 'Robert Kiyosaki', description: 'Financial literacy and paths to wealth.', fullDescription: "Robert Kiyosaki's worldwide bestseller. About right thinking about money, investing and paths to financial freedom in simple and understandable language.", material: 'Finance, Business', color: "English (translation)", season: '1997', recommendation: "Essential book for everyone wanting to increase financial literacy, learn proper relationship with money.", price: "$14", priceUZS: "175,000 UZS", size: '336 pages' }
            }
        }
    };
    // listeners called on language change
    const listeners = new Set();
    function getSavedLang() {
        try {
            return localStorage.getItem('lang');
        } catch (e) {
            return null;
        }
    }
    function saveLang(lang) {
        try { localStorage.setItem('lang', lang); } catch (e) { }
    }
    function getDefaultLang() {
        const docLang = document.documentElement && document.documentElement.lang;
        return docLang || 'uz';
    }
    function getCurrentLang() {
        return getSavedLang() || getDefaultLang() || 'uz';
    }
    function applyTranslations() {
        const lang = getCurrentLang();
        const map = translations[lang] || translations['uz'];
        // elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (!key) return;
            const text = map[key];
            if (typeof text !== 'undefined') {
                if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
                    el.placeholder = text;
                } else {
                    el.textContent = text;
                }
            }
        });
        // update document.title if needed
        const titleEl = document.querySelector('title[data-i18n]');
        if (titleEl) {
            const key = titleEl.getAttribute('data-i18n');
            if (key && map[key]) document.title = map[key];
        }
        updateActiveLangButton();
    }
    function notifyChange() {
        listeners.forEach(fn => {
            try { fn(getCurrentLang()); } catch (e) { }
        });
    }
    function updateActiveLangButton() {
        const lang = getCurrentLang();
        document.querySelectorAll('.lang-switch [data-lang]').forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }
    function setLang(lang) {
        saveLang(lang);
        applyTranslations();
    }
    function t(key) {
        if (!key) return '';
        const lang = getCurrentLang();
        const map = translations[lang] || translations['uz'];
        // support nested keys with dot
        const parts = key.split('.');
        let cur = map;
        for (const p of parts) {
            if (cur && typeof cur === 'object' && p in cur) cur = cur[p];
            else { cur = undefined; break; }
        }
        return (typeof cur === 'string') ? cur : '';
    }
    function onChange(fn) {
        if (typeof fn === 'function') listeners.add(fn);
        return () => listeners.delete(fn);
    }
    // attach to DOM ready
    document.addEventListener('DOMContentLoaded', function () {
        // attach listeners to lang buttons
        document.querySelectorAll('.lang-switch [data-lang]').forEach(btn => {
            btn.addEventListener('click', function (e) {
                const chosen = btn.getAttribute('data-lang');
                if (chosen) {
                    saveLang(chosen);
                    applyTranslations();
                    notifyChange();
                }
            });
        });

        // apply translations on load and notify listeners
        applyTranslations();
        notifyChange();
    });

    // expose public API
    window.i18n = {
        t,
        setLang: (l) => { saveLang(l); applyTranslations(); notifyChange(); },
        getLang: getCurrentLang,
        onChange,
        translations
    };

})();
