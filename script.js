/* =========================================================
   TURKISH FOOD — COMPLETE INTERACTIVE APPLICATION LOGIC
   ========================================================= */

// 1. 35 AUTHENTIC TURKISH DISHES WITH UNIQUE MATCHING IMAGES
const dishesData = [
  {
    id: 1,
    name: "Turkish Doner",
    category: "kebab",
    price: 48000,
    rating: 4.9,
    description: "Maxsus ziravorlarda marinadlangan va vertikal cho‘g‘da pishirilgan yupqa mol va qo‘y go‘shtli klassik doner.",
    image: "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Adana Kebab",
    category: "kebab",
    price: 78000,
    rating: 5.0,
    description: "Qo‘lda chopilgan qo‘y go‘shti, qizil bulg‘or qalampiri va achchiq ziravorlar bilan keng sixda pishirilgan mashhur Adana kabobi.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Urfa Kebab",
    category: "kebab",
    price: 76000,
    rating: 4.9,
    description: "Achchiqsiz, mayin va shirali qiymalangan qo‘y go‘shtidan pista ko‘mirida pishirilgan an’anaviy Urfa kabobi.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Iskender Kebab",
    category: "kebab",
    price: 89000,
    rating: 5.0,
    description: "Qarsildoq pide noni ustida yupqa doner go‘shti, maxsus pomidor sousi, eritilgan sariyog‘ va suzma qatiq.",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Shish Kebab",
    category: "kebab",
    price: 82000,
    rating: 4.8,
    description: "Zaytun yog‘i va tog‘ giyohlarida marinadlangan yumshoq qo‘y go‘shti bo‘laklari, sabzavotlar bilan sixda pishirilgan.",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Lahmacun",
    category: "bakery",
    price: 32000,
    rating: 4.9,
    description: "Yupqa xamir ustiga maydalangan mol go‘shti, pomidor, petrushka va ziravorlar surtib tosh pechda pishirilgan turk pitsasi.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Pide",
    category: "bakery",
    price: 54000,
    rating: 4.8,
    description: "Qayiqcha shaklidagi yumshoq xamir ichida pishloq, qiyma go‘sht va sariyog‘ bilan tandirda pishirilgan Kiymali Pide.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Turkish Pizza",
    category: "bakery",
    price: 62000,
    rating: 4.7,
    description: "Sucuk (turk kolbasasi), kashar pishlog‘i, zaytun va qizil qalampir bilan pishirilgan maxsus turk pitsasi.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 9,
    name: "Menemen",
    category: "breakfast_snack",
    price: 36000,
    rating: 4.8,
    description: "Sopol idishda pomidor, yashil qalampir, sariyog‘ va ziravorlar bilan pishirilgan mashhur turk tuxumli taomi.",
    image: "https://images.unsplash.com/photo-1590412227229-9751959e2d74?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 10,
    name: "Manti",
    category: "soup_main",
    price: 52000,
    rating: 4.9,
    description: "Mayda tugilgan Kayseri mantilari, sarimsoqli qatiq, qizil qalampirli eritilgan sariyog‘ va yalpiz bilan tortiladi.",
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 11,
    name: "Borek",
    category: "bakery",
    price: 38000,
    rating: 4.7,
    description: "Yupqa yufka qatlamlaridan pishloq va ismaloq solib tayyorlangan qarsildoq Su Boregi.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 12,
    name: "Gozleme",
    category: "bakery",
    price: 35000,
    rating: 4.8,
    description: "Qo‘lda yoyilgan yupqa xamir ichida pishloq, kartoshka yoki ko‘katlar bilan saj ustida pishirilgan an’anaviy gozleme.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 13,
    name: "Kofte",
    category: "kebab",
    price: 68000,
    rating: 4.9,
    description: "Maxsus turk ziravorlari va ko‘katlar bilan yo‘g‘rilib cho‘g‘da qovurilgan Izgara Kofte.",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 14,
    name: "Kokorec",
    category: "kebab",
    price: 64000,
    rating: 4.6,
    description: "Cho‘g‘da aylanib pishirilgan, kekik va qizil qalampir bilan maydalangan mashhur Istanbul ko‘cha taomi.",
    image: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 15,
    name: "Tantuni",
    category: "kebab",
    price: 49000,
    rating: 4.8,
    description: "Mersin usulida paxta yog‘ida qovurilgan mayda go‘sht bo‘laklari, piyoz, pomidor va lavashga o‘ralgan tantuni.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 16,
    name: "Hunkar Begendi",
    category: "soup_main",
    price: 92000,
    rating: 5.0,
    description: "Usmonli sultonlari taomi: dudlangan baqlajon va pishloqli mayin pyure ustida sekin pishirilgan qo‘y go‘shti.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 17,
    name: "Imam Bayildi",
    category: "soup_main",
    price: 46000,
    rating: 4.7,
    description: "Zaytun yog‘ida pishirilgan butun baqlajon ichida pomidor, piyoz, sarimsoq va rayhonli shohona sabzavotli taom.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 18,
    name: "Dolma",
    category: "soup_main",
    price: 45000,
    rating: 4.8,
    description: "Guruch, ziravorlar, qarag‘at va zaytun yog‘i bilan to‘ldirilgan shirin bulg‘or qalampiri do‘lmasi.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 19,
    name: "Sarma",
    category: "soup_main",
    price: 44000,
    rating: 4.9,
    description: "Mayin uzum barglariga o‘ralgan limonli va zaytun yog‘li an’anaviy Yaprak Sarma.",
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 20,
    name: "Mercimek Corbasi",
    category: "soup_main",
    price: 28000,
    rating: 4.9,
    description: "Qizil yasmiqdan tayyorlangan mayin krem-sho‘rva, limon bo‘lagi va qizil qalampirli sariyog‘ bilan tortiladi.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 21,
    name: "Ezogelin Corbasi",
    category: "soup_main",
    price: 30000,
    rating: 4.8,
    description: "Qizil yasmiq, bulg‘or yormasi, guruch, yalpiz va tomat sousidan tayyorlangan to‘yimli turk sho‘rvasi.",
    image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 22,
    name: "Turkish Pilaf",
    category: "soup_main",
    price: 34000,
    rating: 4.7,
    description: "Sariyog‘da qovurilgan arpa shahriya (vermishel) va no‘xat bilan donador pishirilgan turk guruch palovi.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 23,
    name: "Kumpir",
    category: "breakfast_snack",
    price: 42000,
    rating: 4.8,
    description: "Pechda pishirilgan yirik kartoshka ichida sariyog‘, eritilgan pishloq, makkajo‘xori, zaytun va salatlar.",
    image: "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 24,
    name: "Cig Kofte",
    category: "breakfast_snack",
    price: 33000,
    rating: 4.8,
    description: "Mayda bulg‘or, isot qalampiri, yong‘oq va anor sousi bilan yo‘g‘rilgan, salat bargi va limon bilan tortiladigan gazak.",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 25,
    name: "Tavuk Sis",
    category: "kebab",
    price: 65000,
    rating: 4.8,
    description: "Qatiq, tomat va maxsus ziravorlarda marinadlanib ko‘mirda pishirilgan yumshoq tovuq shashligi.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 26,
    name: "Kunefe",
    category: "dessert",
    price: 55000,
    rating: 5.0,
    description: "Issiq qarsildoq kadayif xamiri orasida cho‘ziluvchan Hatay pishlog‘i, shirin qiyom va maydalangan Antep pistasi.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 27,
    name: "Baklava",
    category: "dessert",
    price: 52000,
    rating: 5.0,
    description: "40 qavat yupqa xamir, sof sariyog‘ va ko‘p miqdorda Gaziantep pistasi bilan pishirilgan shohona turk paxlavasi.",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 28,
    name: "Sutlac",
    category: "dessert",
    price: 32000,
    rating: 4.8,
    description: "Sopol idishda usti qizartirib pechda pishirilgan mayin sutli guruch pudingi (Firin Sutlac), funduk bilan.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 29,
    name: "Turkish Delight",
    category: "dessert",
    price: 38000,
    rating: 4.9,
    description: "Atirgul suvi, anor va Antep pistasi bilan tayyorlangan yumshoq va xushbo‘y Usmonli lokumi.",
    image: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 30,
    name: "Revani",
    category: "dessert",
    price: 34000,
    rating: 4.7,
    description: "Manniy yormasidan pishirilib, limonli shirin qiyom shimdirilgan va kokos qirindisi sepilgan mayin pirog.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 31,
    name: "Sekerpare",
    category: "dessert",
    price: 33000,
    rating: 4.8,
    description: "Og‘izda eriydigan bodomli pechenye, ustida funduk yong‘og‘i va xushbo‘y qiyom bilan.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 32,
    name: "Tavuk Gogsu",
    category: "dessert",
    price: 36000,
    rating: 4.7,
    description: "Usmonli saroy oshxonasining noyob shirinligi — mayin sutli puding, ustiga dolchin sepib tortiladi.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 33,
    name: "Dondurma",
    category: "dessert",
    price: 35000,
    rating: 4.9,
    description: "Kahramanmarashning mashhur cho‘ziluvchan echki suti va salep ildizidan tayyorlangan pista muzqaymog‘i.",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 34,
    name: "Simit",
    category: "breakfast_snack",
    price: 16000,
    rating: 4.9,
    description: "Uzum shinnisiga botirilib, qovurilgan kunjutga belangan issiq va qarsildoq Istanbul simiti.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 35,
    name: "Turkish Breakfast",
    category: "breakfast_snack",
    price: 95000,
    rating: 5.0,
    description: "Shohona Serpme Kahvalti: 4 xil pishloq, zaytun, qaymoq, asal, murabbo, menemen, simit va cheksiz turk choyi.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=700&q=85"
  }
];

// Fallback image handler in case network drops any external photo
const FALLBACK_DISH_IMAGE = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80";

// 2. APPLICATION STATE (WITH LOCALSTORAGE PERSISTENCE)
let cart = JSON.parse(localStorage.getItem("turkish_food_cart")) || [];
let favorites = JSON.parse(localStorage.getItem("turkish_food_favs")) || [];
let registeredUser = JSON.parse(localStorage.getItem("turkish_food_user")) || null;
let currentCategory = "all";
let searchQuery = "";
let sortBy = "default";
let discountRate = 0;
let appliedPromoCode = "";

// 3. DOM ELEMENTS
const preloader = document.getElementById("preloader");
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("navLinks");
const mobileToggle = document.getElementById("mobileToggle");
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sortSelect = document.getElementById("sortSelect");
const categoryTabs = document.getElementById("categoryTabs");
const resultsCount = document.getElementById("resultsCount");

// Cart Drawer Elements
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartCount = document.getElementById("cartCount");
const cartTotalItems = document.getElementById("cartTotalItems");
const cartTotalPrice = document.getElementById("cartTotalPrice");
const discountRow = document.getElementById("discountRow");
const cartDiscountAmount = document.getElementById("cartDiscountAmount");
const promoCodeInput = document.getElementById("promoCodeInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoStatusMsg = document.getElementById("promoStatusMsg");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

// Favorites Elements
const favCount = document.getElementById("favCount");
const openFavoritesBtn = document.getElementById("openFavoritesBtn");

// Register Modal Elements
const registerModal = document.getElementById("registerModal");
const openRegisterBtn = document.getElementById("openRegisterBtn");
const closeRegisterBtn = document.getElementById("closeRegisterBtn");
const registerForm = document.getElementById("registerForm");
const userNavLabel = document.getElementById("userNavLabel");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");

// Checkout Modal Elements
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const modalTotalPrice = document.getElementById("modalTotalPrice");

// 4. HELPER FUNCTIONS
function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function showToast(message, iconClass = "fa-circle-check") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(30px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function saveCart() {
  localStorage.setItem("turkish_food_cart", JSON.stringify(cart));
}

function saveFavorites() {
  localStorage.setItem("turkish_food_favs", JSON.stringify(favorites));
}

// 5. RENDER MENU (35 DISHES + FILTERING + SORTING + SEARCH)
function getFilteredDishes() {
  let filtered = [...dishesData];

  if (currentCategory === "favorites") {
    filtered = filtered.filter((dish) => favorites.includes(dish.id));
  } else if (currentCategory !== "all") {
    filtered = filtered.filter((dish) => dish.category === currentCategory);
  }

  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (dish) =>
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q)
    );
  }

  switch (sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      filtered.sort((a, b) => a.id - b.id);
  }

  return filtered;
}

function renderMenu() {
  const list = getFilteredDishes();
  resultsCount.textContent = `Jami ${list.length} ta taom ko‘rsatilmoqda`;

  if (list.length === 0) {
    menuGrid.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-utensils"></i>
        <h3>Taom topilmadi</h3>
        <p>Qidiruv so‘zini o‘zgartirib ko‘ring yoki boshqa kategoriyani tanlang.</p>
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = list
    .map((dish) => {
      const isFav = favorites.includes(dish.id);
      return `
        <article class="dish-card">
          <div class="dish-img-wrap">
            <img
              src="${dish.image}"
              alt="${dish.name}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${FALLBACK_DISH_IMAGE}';"
            />
            <span class="dish-number">#${String(dish.id).padStart(2, "0")}</span>
            <span class="dish-rating"><i class="fa-solid fa-star"></i> ${dish.rating.toFixed(1)}</span>
            <button
              class="fav-toggle ${isFav ? "active" : ""}"
              onclick="toggleFavorite(${dish.id})"
              title="${isFav ? "Sevimlilardan olish" : "Sevimlilarga qo‘shish"}"
              aria-label="Sevimli"
            >
              <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
            </button>
          </div>
          <div class="dish-body">
            <h3 class="dish-title">${dish.name}</h3>
            <p class="dish-desc">${dish.description}</p>
            <div class="dish-footer">
              <div class="dish-price">
                <span class="price-label">Narxi</span>
                <span class="price-value">${formatPrice(dish.price)}</span>
              </div>
              <button class="btn-buy" onclick="addToCart(${dish.id})">
                <i class="fa-solid fa-cart-plus"></i> Sotib olish
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// 6. FAVORITES SYSTEM
function toggleFavorite(dishId) {
  const dish = dishesData.find((d) => d.id === dishId);
  if (!dish) return;

  const index = favorites.indexOf(dishId);
  if (index === -1) {
    favorites.push(dishId);
    showToast(`${dish.name} sevimlilarga qo‘shildi!`, "fa-heart");
  } else {
    favorites.splice(index, 1);
    showToast(`${dish.name} sevimlilardan olib tashlandi.`, "fa-heart-crack");
  }

  saveFavorites();
  updateFavBadge();
  renderMenu();
}

function updateFavBadge() {
  favCount.textContent = favorites.length;
}

// 7. SHOPPING CART SYSTEM
function addToCart(dishId) {
  const dish = dishesData.find((d) => d.id === dishId);
  if (!dish) return;

  const existing = cart.find((item) => item.id === dishId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`«${dish.name}» savatchaga qo‘shildi! 🛒`);
}

function changeQty(dishId, delta) {
  const item = cart.find((i) => i.id === dishId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== dishId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(dishId) {
  const item = cart.find((i) => i.id === dishId);
  cart = cart.filter((i) => i.id !== dishId);
  saveCart();
  renderCart();
  if (item) {
    showToast(`«${item.name}» savatchadan o‘chirildi.`, "fa-trash-can");
  }
}

function calculateTotals() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.round(subtotal * discountRate);
  const finalTotal = Math.max(0, subtotal - discount);
  return { totalQty, subtotal, discount, finalTotal };
}

function renderCart() {
  const { totalQty, discount, finalTotal } = calculateTotals();

  cartCount.textContent = totalQty;
  cartTotalItems.textContent = `${totalQty} dona`;
  cartTotalPrice.textContent = formatPrice(finalTotal);
  modalTotalPrice.textContent = formatPrice(finalTotal);

  if (discount > 0) {
    discountRow.style.display = "flex";
    cartDiscountAmount.textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.style.display = "none";
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>Savatchangiz hozircha bo‘sh</h4>
        <p>Menyudan mazali turk taomlarini tanlang!</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img
          src="${item.image}"
          alt="${item.name}"
          onerror="this.onerror=null;this.src='${FALLBACK_DISH_IMAGE}';"
        />
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Kamaytirish">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Oshirish">+</button>
          </div>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="O‘chirish" aria-label="O‘chirish">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

// 8. PROMO CODE LOGIC
applyPromoBtn.addEventListener("click", () => {
  const code = promoCodeInput.value.trim().toUpperCase();
  if (!code) {
    promoStatusMsg.textContent = "Iltimos, promo-kodni kiriting.";
    return;
  }

  if (code === "ISTANBUL25") {
    discountRate = 0.25;
    appliedPromoCode = code;
    promoStatusMsg.textContent = "✅ ISTANBUL25 kodi qo‘llandi: 25% chegirma!";
    showToast("25% chegirma muvaffaqiyatli qo‘llandi!");
  } else if (code === "SABAH20") {
    discountRate = 0.20;
    appliedPromoCode = code;
    promoStatusMsg.textContent = "✅ SABAH20 kodi qo‘llandi: 20% chegirma!";
    showToast("20% chegirma muvaffaqiyatli qo‘llandi!");
  } else if (code === "KUNEFEFREE") {
    const kunefe = dishesData.find((d) => d.name === "Kunefe");
    if (kunefe && !cart.some((i) => i.id === kunefe.id)) {
      addToCart(kunefe.id);
    }
    promoStatusMsg.textContent = "✅ Kunefe savatchangizga qo‘shildi!";
  } else {
    discountRate = 0;
    promoStatusMsg.textContent = "❌ Noto‘g‘ri promo-kod (ISTANBUL25 yoki SABAH20 sinab ko‘ring).";
  }

  renderCart();
});

// Promo section quick buttons
document.querySelectorAll(".btn-promo").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dishName = btn.getAttribute("data-promo-dish");
    const dish = dishesData.find((d) => d.name === dishName);
    if (dish) {
      addToCart(dish.id);
      openCart();
    }
  });
});

// 9. REGISTRATION MODAL & VALIDATION
function updateUserUI() {
  if (registeredUser && registeredUser.fullName) {
    const firstName = registeredUser.fullName.split(" ")[0];
    userNavLabel.textContent = firstName;
  }
}

openRegisterBtn.addEventListener("click", () => {
  registerModal.classList.add("open");
});

closeRegisterBtn.addEventListener("click", () => {
  registerModal.classList.remove("open");
});

registerModal.addEventListener("click", (e) => {
  if (e.target === registerModal) registerModal.classList.remove("open");
});

togglePasswordBtn.addEventListener("click", () => {
  const passInput = document.getElementById("regPassword");
  const icon = togglePasswordBtn.querySelector("i");
  if (passInput.type === "password") {
    passInput.type = "text";
    icon.className = "fa-regular fa-eye-slash";
  } else {
    passInput.type = "password";
    icon.className = "fa-regular fa-eye";
  }
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullName = document.getElementById("regFullName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;

  const errFullName = document.getElementById("errFullName");
  const errPhone = document.getElementById("errPhone");
  const errEmail = document.getElementById("errEmail");
  const errPassword = document.getElementById("errPassword");

  errFullName.textContent = "";
  errPhone.textContent = "";
  errEmail.textContent = "";
  errPassword.textContent = "";

  let isValid = true;

  if (fullName.length < 3) {
    errFullName.textContent = "Ism va familiya kamida 3 ta harfdan iborat bo‘lishi kerak.";
    isValid = false;
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 9) {
    errPhone.textContent = "To‘g‘ri telefon raqamini kiriting (masalan: +998 90 123 45 67).";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errEmail.textContent = "Yaroqli email manzilini kiriting.";
    isValid = false;
  }

  if (password.length < 6) {
    errPassword.textContent = "Parol kamida 6 ta belgidan iborat bo‘lishi shart.";
    isValid = false;
  }

  if (!isValid) return;

  registeredUser = { fullName, phone, email };
  localStorage.setItem("turkish_food_user", JSON.stringify(registeredUser));
  updateUserUI();

  registerForm.reset();
  registerModal.classList.remove("open");
  showToast(`Xush kelibsiz, ${fullName}! Ro‘yxatdan muvaffaqiyatli o‘tdingiz.`);
});

// 10. CHECKOUT FLOW
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Savatchangiz bo‘sh! Avval taom tanlang.", "fa-circle-exclamation");
    return;
  }

  if (registeredUser) {
    document.getElementById("orderName").value = registeredUser.fullName || "";
    document.getElementById("orderPhone").value = registeredUser.phone || "";
  }

  closeCart();
  checkoutModal.classList.add("open");
});

closeCheckoutBtn.addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});

checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) checkoutModal.classList.remove("open");
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const customerName = document.getElementById("orderName").value.trim();

  cart = [];
  discountRate = 0;
  appliedPromoCode = "";
  promoCodeInput.value = "";
  promoStatusMsg.textContent = "";
  saveCart();
  renderCart();

  checkoutForm.reset();
  checkoutModal.classList.remove("open");
  showToast(`Rahmat, ${customerName}! Buyurtmangiz qabul qilindi va tayyorlanmoqda! 🔥`);
});

clearCartBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  discountRate = 0;
  promoStatusMsg.textContent = "";
  saveCart();
  renderCart();
  showToast("Savatcha tozalandi.", "fa-broom");
});

// 11. SEARCH, CATEGORY TABS, SORT & NAVIGATION EVENTS
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  clearSearchBtn.classList.toggle("visible", searchQuery.length > 0);
  renderMenu();
});

clearSearchBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.classList.remove("visible");
  renderMenu();
});

sortSelect.addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderMenu();
});

categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;

  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentCategory = btn.getAttribute("data-category");
  renderMenu();
});

openFavoritesBtn.addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  document.querySelectorAll(".cat-btn").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-category") === "favorites");
  });
  currentCategory = "favorites";
  renderMenu();
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

// Mobile Menu Toggle
mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = mobileToggle.querySelector("i");
  icon.className = navLinks.classList.contains("active")
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileToggle.querySelector("i").className = "fa-solid fa-bars";
  });
});

// Contact & Newsletter Forms
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  showToast("Xabaringiz yuborildi! Administratorimiz tez orada bog‘lanadi.");
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  showToast("Obuna uchun rahmat! Chegirmalar emailingizga yuboriladi.");
});

// Navbar scroll effect & Scroll Reveal animations
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);

  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + 140;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
    if (navLink && scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      navLink.classList.add("active");
    }
  });
});

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// 12. INITIALIZE APP
window.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderCart();
  updateFavBadge();
  updateUserUI();
  initScrollReveal();

  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 650);
});
