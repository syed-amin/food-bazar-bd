"use strict";
/* Food Bazar BD — Bangladeshi · Chinese · Indian food delivery */
const CUISINES = {
  bangladeshi: { label: "Bangladeshi", flag: "🇧🇩", bg: "linear-gradient(150deg,#e8f5e9,#c8e6c9)", main: "#f9a825", sub: "#6d4c00" },
  chinese:     { label: "Chinese",     flag: "🥢", bg: "linear-gradient(150deg,#ffebee,#ffcdd2)", main: "#c62828", sub: "#7f0000" },
  indian:      { label: "Indian",      flag: "🪔", bg: "linear-gradient(150deg,#f3e5f5,#e1bee7)", main: "#ad1457", sub: "#560027" }
};
/* [name, price, oldPrice(0=none), rating, time, spicy 0-3, veg, badge, description, img] */
const RAW = {
bangladeshi: [
["Kacchi Biryani",420,520,4.9,"35-45 min",2,0,"Popular","Fragrant basmati layered with tender mutton, potato & saffron — Dhaka's most loved biryani.","https://passportplate.com/img/recipes/kacchi-biryani-1600.webp"],
["Morog Polao",350,0,4.8,"30-40 min",1,0,"Chef Special","Golden polao rice with a whole spiced chicken leg, egg & crispy onions.","https://dekchibiriyani.com/cdn/shop/files/Shahi-morog-polao-combo-1-1.jpg?v=1732137830&width=533"],
["Beef Tehari",320,380,4.7,"30-40 min",3,0,"Popular","Old Dhaka style tehari — small-grain rice cooked with spicy beef cubes & mustard oil.","https://chefakrecipes.com/recipe-images/tehari.jpg"],
["Ilish Bhaja",550,650,4.9,"25-35 min",1,0,"Chef Special","Crispy fried hilsa, the king of Bangladeshi fish, served with onion & green chilli.","https://helenfood.ca/__l5e/assets-v1/770040f6-3513-4848-b67c-e8ebce0d461e/Ilish_Bhaja.webp"],
["Shorshe Ilish",580,0,4.8,"30-40 min",2,0,"","Hilsa simmered in pungent mustard gravy — a true Bengali delicacy.","https://www.chittaranjanpark.com/images/recipes/shorshe-ilish.png"],
["Beef Bhuna",380,450,4.8,"35-45 min",3,0,"Popular","Slow-cooked beef in thick, dark, spicy bhuna gravy. Perfect with rice or paratha.","https://passportplate.com/img/recipes/gorur-mangsho-bhuna-960.webp"],
["Chicken Roast",340,0,4.7,"30-40 min",2,0,"","Wedding-style chicken roast in rich onion-yogurt gravy with a hint of sweetness.","https://miscateringbd.com/wp-content/uploads/2023/09/IMG_6193-950x950.jpg"],
["Fuchka (12 pcs)",150,180,4.8,"15-25 min",3,1,"Popular","Crispy shells filled with spiced potato, chickpea & tangy tamarind water.","https://chicknnest.nbg1.your-objectstorage.com/dishroute.com/images/recipes/fuchka/hero.jpg"],
["Chotpoti",130,0,4.6,"15-25 min",3,1,"","Spicy chickpea-potato chaat with egg, onion, coriander & tamarind sauce.","https://rosuii.com/storage/recipes/chotpoti-recipe.webp"],
["Haleem",220,260,4.7,"20-30 min",2,0,"Offer","Slow-cooked lentil, wheat & beef haleem topped with ginger, lemon & fried onion.","https://nutriscan.app/calories-nutrition/images/haleem-d3d56.webp"],
["Khichuri & Beef",300,0,4.6,"25-35 min",2,0,"","Rainy-day favourite: soft moong dal khichuri with spicy beef bhuna.","https://sagarathome.com/cdn/shop/files/BR10_AachariBeefKhichuri_B_1800x.png?v=1707546896"],
["Rui Fish Curry",320,0,4.5,"25-35 min",2,0,"","Rohu fish in light tomato-onion curry with fresh coriander.","https://flavorsofb-a883aac4ebb917e6-endpoint.azureedge.net/blobflavorsofbdb4cee0fa9/wp-content/uploads/2024/04/Rui-Kalia_sm-1.jpg"],
["Shutki Bhuna",280,330,4.4,"25-35 min",3,0,"Chef Special","Dry fish bhuna with garlic, chilli & onion — bold Sylheti flavour.","https://swadeshiofood.com/uploads/media/blog-loitta-shutki-bhuna-recipe-cover.webp"],
["Aloo Bhorta & Rice",180,0,4.5,"20-30 min",2,1,"","Mashed potato with mustard oil, onion & chilli, served with steamed rice & dal.","https://indiancaloriestorage.blob.core.windows.net/food-images-public/recipes/india/aloo-bharta-bengali-west/step-6-taste-adjust-salt-spices-needed-e9b43bd8.webp"],
["Begun Bhaja Thali",240,280,4.4,"20-30 min",1,1,"Offer","Fried brinjal, dal, rice & salad — a comforting Bengali thali.","https://pipingpotcurry.com/wp-content/uploads/2023/03/BEGUN-BHAJA-Playful-Cooking-e1680816072779.jpg"],
["Mutton Rezala",480,560,4.8,"35-45 min",2,0,"Chef Special","Mutton in silky white yogurt-poppy gravy, mildly spiced & aromatic.","https://www.bindcatering.com/assets/menu/mutton-rezala.webp"],
["Jhalmuri Special",100,0,4.5,"10-20 min",3,1,"","Puffed rice tossed with mustard oil, onion, chilli, chanachur & lemon.","https://www.quicklly.com/upload_images/product/1698774458-jhal-muri.jpg"],
["Doi Fuchka",180,220,4.7,"15-25 min",2,1,"Offer","Fuchka topped with sweet yogurt, tamarind & crunchy sev.","https://www.babycafeny.com/airo-assets/images/menu/fuchka"]
],
chinese: [
["Hakka Noodles",280,340,4.7,"20-30 min",2,0,"Popular","Wok-tossed noodles with chicken, egg, crunchy vegetables & smoky sauce.","https://www.midwaytreat-itarsi.in/assets/images/Veg%20Hakka%20Noodles.jpeg"],
["Chicken Fried Rice",260,0,4.6,"20-30 min",1,0,"Popular","Classic egg & chicken fried rice with spring onion and peas.","https://m.yatribhojan.com/Uploads/21052026152020.jpeg"],
["Chicken Manchurian",340,400,4.8,"25-35 min",2,0,"Chef Special","Crispy chicken balls glazed in garlic-soy Manchurian sauce.","https://chillichopsticks.ca/wp-content/uploads/2026/11/cnc-manchurian-chicken-rice.webp"],
["Dim Sum (8 pcs)",300,360,4.8,"20-30 min",1,0,"Popular","Steamed chicken dumplings with chilli-garlic dipping sauce.","https://cdn.myportfolio.com/bdafc4de-fa45-4bcb-a13d-69f2c3d57549/8f542396-8ac0-4a05-9512-da9d0a3ed26a_rw_1920.jpg?h=3055923edb62307e9c050c26ab2e2d30"],
["Hot & Sour Soup",200,0,4.5,"15-25 min",3,0,"","Tangy, peppery soup with chicken, mushroom, tofu & egg ribbons.","https://thecheflock.com/wp-content/uploads/2026/08/cheflock-chinese-hot-and-sour-soup-1024x1024.webp"],
["Beef Chow Mein",360,420,4.7,"25-35 min",2,0,"Offer","Stir-fried noodles with tender beef strips & capsicum in dark soy sauce.","https://www.easypeasyfoodie.com/wp-content/uploads/2025/03/Easy-Beef-Chow-Mein-Chinese-Takeaway-Copycat-14.jpg"],
["Sweet & Sour Chicken",330,0,4.6,"25-35 min",1,0,"","Crispy chicken in glossy sweet-sour sauce with pineapple & peppers.","https://assets.touch2success.com/static/eb19121190fdde07d665fe051717fee6/img/1697048572phptiEPUI.jpg"],
["Kung Pao Chicken",370,440,4.8,"25-35 min",3,0,"Chef Special","Spicy Sichuan chicken with peanuts, dried chillies & Sichuan pepper.","https://cdn2.clevup.in/474920/be55ac8c-dd56-44d1-9b34-598b6d9f0842-1780900524771.png?format=webp"],
["Spring Rolls (6 pcs)",180,220,4.5,"15-25 min",1,1,"Offer","Golden crispy vegetable spring rolls with sweet chilli dip.","https://madblikket.dk/_next/image?url=%2Fimages%2Fopskrifter%2Fcodex-corpus%2F0385-ovnsproede-vegetariske-foraarsruller.png&w=3840&q=75&dpl=dpl_AKHeYaaupDh9A6LiiqyqU8XzF6yw"],
["Wonton Soup",240,0,4.6,"20-30 min",1,0,"","Silky chicken wontons in clear ginger broth with spring onion.","https://www.china-thai-roesrath.de/data/kat/36.webp"],
["Chilli Garlic Prawns",520,620,4.9,"25-35 min",3,0,"Chef Special","Juicy prawns wok-tossed with chilli, garlic & spring onion.","https://chefcandies.com/wp-content/uploads/2026/01/4-20.webp"],
["Schezwan Fried Rice",300,350,4.6,"20-30 min",3,0,"","Fiery Schezwan rice with chicken, egg & crunchy vegetables.","https://cdn2.clevup.in/474920/vegschezwanfredrice-1771769347914.png?width=1200&format=webp"],
["Vegetable Manchurian",260,0,4.4,"20-30 min",2,1,"","Veggie dumplings in garlic Manchurian sauce — a veg favourite.","https://vibe.filesafe.space/1774915308397713846/assets/76dc9b5c-82e6-4ce6-b5ac-1c55bf37c219.png"],
["Chicken Lollipop",320,380,4.7,"25-35 min",2,0,"Popular","Frenched chicken wings in spicy glaze, served with schezwan dip.","https://b.zmtcdn.com/data/dish_photos/f55/ac603321f069134ff183b3d660a8bf55.jpeg"],
["Egg Drop Soup",170,0,4.3,"15-20 min",0,1,"","Comforting corn & egg drop soup, light and silky.","https://us.noranosh.com/2025/11/image-143.webp"],
["Beef in Black Bean Sauce",450,520,4.8,"30-40 min",2,0,"Chef Special","Tender beef, peppers & onion in savoury black bean sauce.","https://www.kitchensanctuary.com/wp-content/uploads/2023/07/Beef-in-black-bean-sauce-square-FS.jpg"],
["Chowmein Veg",220,260,4.4,"20-30 min",2,1,"Offer","Street-style veg chowmein with cabbage, carrot & chilli sauce.","https://pub-863ef00e7a5f45a892803d4befa874c3.r2.dev/1787896482521-917866221.jpg"],
["Honey Chilli Potato",210,0,4.5,"15-25 min",2,1,"Popular","Crispy potato fingers tossed in honey-chilli sesame glaze.","https://lh3.googleusercontent.com/O76_dy4G2v5wGTq7L7ZjGqjgC_bw_c52QcVM4E_6yngRaRUeZdScRRaaTCWA5Mh7Eas0vTQjwWZXmwchtv-eEOX2NxzdCXZsjumTft54=s0-rw"]
],
indian: [
["Butter Chicken",450,540,4.9,"30-40 min",2,0,"Popular","Tandoori chicken folded into creamy tomato-butter makhani gravy.","https://cravebitefoodhub.vercel.app/img/butter-chicken.png"],
["Chicken Tikka Masala",430,0,4.8,"30-40 min",3,0,"Popular","Char-grilled tikka simmered in spiced onion-tomato masala.","https://cazolita.com/img/recipes/sc-pollo-tikka-masala.webp"],
["Hyderabadi Biryani",460,550,4.9,"35-45 min",3,0,"Chef Special","Dum-cooked basmati with mutton, saffron, mint & fried onions.","https://krishnammaruchulu.com/images/hyderabad/hyderabadi-dum-biryani.jpg"],
["Paneer Butter Masala",380,450,4.7,"25-35 min",2,1,"Popular","Soft paneer cubes in rich, creamy makhani sauce.","https://buchibabubiryani.com/src/img/products/paneer_butter_masala.png"],
["Butter Naan (2 pcs)",120,0,4.6,"10-20 min",0,1,"","Pillow-soft tandoor naan brushed with melted butter.","https://cloverstatic.com/menu-assets/items/WKN08HBK6JY0E.jpeg"],
["Masala Dosa",260,310,4.7,"20-30 min",2,1,"Offer","Crispy golden dosa with spiced potato, sambar & coconut chutney.","https://b.zmtcdn.com/data/dish_photos/761/be29a86c23cb263e76ffd8f14e052761.jpg"],
["Chicken Biryani",380,450,4.8,"30-40 min",3,0,"Popular","Layered chicken biryani with raita & mirchi ka salan.","https://b.zmtcdn.com/data/dish_photos/bce/9a66b286e719b6c31269e8002887dbce.jpeg"],
["Palak Paneer",350,0,4.5,"25-35 min",1,1,"","Paneer in smooth spinach gravy with garlic & cream.","https://i.pinimg.com/originals/66/6a/d2/666ad2c5232df77203934f7704840958.png"],
["Mutton Rogan Josh",520,620,4.8,"35-45 min",3,0,"Chef Special","Kashmiri-style mutton curry, deep red & aromatic.","https://thesouthernspice.com/wp-content/uploads/2026/04/Spl-goat-curry-e1777396623168.png"],
["Dal Makhani",280,330,4.6,"25-35 min",1,1,"Offer","Black lentils simmered overnight with butter & cream.","https://www.picknsave.co.uk/storage/blog/75e7611d-df7b-417a-ad3a-d5b6b1a3663b.webp"],
["Chicken Korma",420,0,4.7,"30-40 min",1,0,"","Mild, royal korma with cashew-yogurt gravy & kewra.","https://asiatiskarecept.se/indien/korma.webp"],
["Pani Puri (10 pcs)",160,190,4.7,"15-25 min",3,1,"Popular","Crisp puris with spiced mint water, potato & chickpea.","https://b.zmtcdn.com/data/pictures/chains/1/21169621/a6f085f0d3bf9123e7613857d5478a4a.jpg?output-format=webp"],
["Samosa (4 pcs)",140,0,4.5,"15-20 min",2,1,"","Flaky pastry with spiced potato-pea filling & tamarind chutney.","https://chillaxrestaurant.co.nz/wp-content/uploads/2024/01/pexels-satyam-verma-4449068-1-scaled-600x900.jpg"],
["Tandoori Chicken (Half)",480,560,4.8,"30-40 min",3,0,"Chef Special","Clay-oven roasted chicken with smoky spices & lemon onion.","https://fitzcurrycafe.com.au/wp-content/uploads/2026/08/tandoori_chicken_copper_plate.webp"],
["Chole Bhature",270,320,4.6,"20-30 min",2,1,"Offer","Spicy chickpea curry with fluffy fried bhature.","https://listahan.co/_astro/chole-bhature.CdXCtkgA_1zGq5a.webp"],
["Fish Curry Goan Style",460,0,4.7,"30-40 min",3,0,"","Tangy coconut-kokum fish curry from the Goan coast.","https://www.msc.org/images/default-source/msc-english/content-banner/recipes-500x500/goan-fish-curry.jpg"],
["Veg Biryani",300,350,4.4,"25-35 min",2,1,"","Garden vegetables & paneer layered with saffron basmati.","https://banjaraindianbistro.com/wp-content/uploads/2026/09/Veg-Biryani.png"],
["Gulab Jamun (4 pcs)",150,180,4.8,"10-20 min",0,1,"Popular","Warm, soft milk dumplings soaked in rose-cardamom syrup.","https://punguskitchen.com/wp-content/uploads/2024/10/Gulab-Jamun.jpg"]
]};
const DISHES = [];
Object.entries(RAW).forEach(([cuisine, list]) => list.forEach((d, i) => DISHES.push({
  id: cuisine + "-" + i, cuisine, name: d[0], price: d[1], old: d[2], rating: d[3],
  time: d[4], spicy: d[5], veg: !!d[6], badge: d[7], desc: d[8], img: d[9] || "",
  orders: 900 - i * 37 + Math.round(d[3] * 40)
})));

const state = { cuisine: "all", veg: "all", sort: "popular", q: "", wishOnly: false };
const cart = new Map();       // key: id|spice -> {dish, spice, qty}
const wishlist = new Set(JSON.parse(localStorage.getItem("fbbd-wish") || "[]"));
const $ = s => document.querySelector(s);
const money = n => "৳" + n.toLocaleString("en-IN");
const DELIVERY = 60, FREE_OVER = 999;

function dishSVG(d, big) {
  const c = CUISINES[d.cuisine];
  const hues = ["#f9a825","#ef6c00","#c62828","#6a1b9a","#2e7d32","#ad1457","#00838f","#5d4037"];
  const food = hues[[...d.name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % hues.length];
  return `<svg viewBox="0 0 140 140" role="img" aria-label="${d.name}">
    <circle cx="70" cy="74" r="56" fill="#fff" stroke="#e8d5c4" stroke-width="3"/>
    <circle cx="70" cy="74" r="44" fill="#fdf3e7" stroke="#f0ddc9" stroke-width="2"/>
    <path d="M38 82a34 26 0 0 1 64 0 34 14 0 0 1-64 0z" fill="${food}"/>
    <path d="M46 72a26 18 0 0 1 48 0 26 10 0 0 1-48 0z" fill="${food}" opacity=".75"/>
    <circle cx="56" cy="66" r="5" fill="#fff3e0"/><circle cx="78" cy="60" r="6" fill="#ffe0b2"/>
    <circle cx="90" cy="74" r="4.5" fill="#c8e6c9"/><circle cx="64" cy="80" r="4" fill="#ffcdd2"/>
    <path d="M52 58q4-6 10-4M78 52q5-5 10-2" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M56 34c-3 5 3 6 0 11M72 30c-3 5 3 6 0 11M88 34c-3 5 3 6 0 11" stroke="${c.main}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
    <ellipse cx="70" cy="126" rx="34" ry="5" fill="rgba(120,53,0,.14)"/>
  </svg>`;
}

function dishPhoto(d, big) {
  if (!d.img) return dishSVG(d, big);
  return `<span class="dish-photo">${dishSVG(d, big)}<img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.remove()"></span>`;
}
const spicyIcons = n => n === 0 ? "No spice" : "🌶️".repeat(n);

function visibleDishes() {
  let list = DISHES.filter(d =>
    (state.cuisine === "all" || d.cuisine === state.cuisine) &&
    (state.veg === "all" || (state.veg === "veg") === d.veg) &&
    (!state.wishOnly || wishlist.has(d.id)) &&
    (d.name + " " + d.desc + " " + CUISINES[d.cuisine].label).toLowerCase().includes(state.q));
  const by = {
    popular: (a, b) => b.orders - a.orders,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating
  };
  return list.sort(by[state.sort]);
}

function render() {
  const list = visibleDishes();
  $("#resultInfo").textContent = list.length + " dishes" +
    (state.cuisine !== "all" ? " · " + CUISINES[state.cuisine].label : " · All cuisines") +
    (state.wishOnly ? " · Wishlist" : "");
  $("#emptyMsg").hidden = list.length > 0;
  $("#dishGrid").innerHTML = list.map((d, i) => {
    const off = d.old ? Math.round((1 - d.price / d.old) * 100) : 0;
    const badgeCls = d.badge === "Offer" ? "offer" : d.badge === "Chef Special" ? "chef" : "";
    return `<article class="card" style="animation-delay:${Math.min(i * 45, 500)}ms">
      <div class="card-visual" style="background:${CUISINES[d.cuisine].bg}">
        ${d.badge ? `<span class="dish-badge ${badgeCls}">${d.badge}</span>` : ""}
        <button class="wish ${wishlist.has(d.id) ? "on" : ""}" data-wish="${d.id}" aria-label="Wishlist ${d.name}">${wishlist.has(d.id) ? "❤️" : "🤍"}</button>
        <span class="veg-dot ${d.veg ? "" : "nonveg"}" title="${d.veg ? "Veg" : "Non-Veg"}"></span>
        ${dishPhoto(d)}
      </div>
      <div class="card-body">
        <div class="card-top"><h3>${d.name}</h3><span class="rating">${d.rating} ★</span></div>
        <p class="meta">${CUISINES[d.cuisine].flag} ${CUISINES[d.cuisine].label} · 🕐 ${d.time} · <span class="spicy" title="Spice level">${spicyIcons(d.spicy)}</span></p>
        <p class="desc">${d.desc}</p>
        <button class="quick-link" data-quick="${d.id}">Quick view →</button>
        <div class="card-foot">
          <div><span class="price">${d.old ? `<del>${money(d.old)}</del>` : ""}${money(d.price)}</span>
          ${off ? `<span class="off">${off}% OFF</span>` : ""}</div>
          <button class="add-btn" data-add="${d.id}">ADD +</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

/* ---------- Cart ---------- */
function cartCount() { let n = 0; cart.forEach(i => n += i.qty); return n; }
function cartSubtotal() { let s = 0; cart.forEach(i => s += i.qty * i.dish.price); return s; }
function addToCart(dish, spice, qty) {
  const key = dish.id + "|" + spice;
  const cur = cart.get(key) || { dish, spice, qty: 0 };
  cur.qty += qty; cart.set(key, cur);
  updateCartUI();
  toast(`✅ ${dish.name} (${spice}) added to cart`);
  const btn = $("#cartBtn"); btn.animate([{ transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 300 });
}
function updateCartUI() {
  $("#cartCount").textContent = cartCount();
  const box = $("#cartItems"), foot = $("#cartFoot");
  if (!cart.size) {
    box.innerHTML = `<div class="cart-empty"><span>🍽️</span>Your cart is empty.<br>Add something delicious!</div>`;
    foot.innerHTML = ""; return;
  }
  box.innerHTML = [...cart.entries()].map(([key, i]) => `
    <div class="cart-item">
      <div class="thumb" style="background:${CUISINES[i.dish.cuisine].bg}">${dishSVG(i.dish)}</div>
      <div style="flex:1"><h4>${i.dish.name}</h4>
        <small>${i.spice} · ${money(i.dish.price)}</small>
        <div style="margin-top:.35rem"><span class="qty">
          <button data-dec="${key}" aria-label="Decrease">−</button>${i.qty}<button data-inc="${key}" aria-label="Increase">+</button>
        </span></div>
      </div>
      <div style="text-align:right"><strong>${money(i.qty * i.dish.price)}</strong><br>
        <button class="remove" data-remove="${key}" aria-label="Remove">🗑️</button></div>
    </div>`).join("");
  const sub = cartSubtotal(), del = sub >= FREE_OVER ? 0 : DELIVERY;
  foot.innerHTML = `
    <div class="bill-row"><span>Subtotal</span><span>${money(sub)}</span></div>
    <div class="bill-row"><span>Delivery charge</span><span>${del === 0 ? '<span class="free">FREE 🎉</span>' : money(del)}</span></div>
    ${del ? `<div class="bill-row" style="font-size:.85rem"><span>Add ${money(FREE_OVER - sub)} more for FREE delivery</span></div>` : ""}
    <div class="bill-row total"><span>Total</span><span>${money(sub + del)}</span></div>
    <button class="checkout-btn" id="checkoutBtn">Checkout → ${money(sub + del)}</button>`;
  $("#checkoutBtn").onclick = openCheckout;
}
function openCart() { $("#cartWrap").hidden = false; document.body.style.overflow = "hidden"; updateCartUI(); }
function closeCart() { $("#cartWrap").hidden = true; document.body.style.overflow = ""; }

/* ---------- Quick view ---------- */
let quickDish = null, quickSpice = "Medium", quickQty = 1;
function openQuick(id) {
  quickDish = DISHES.find(d => d.id === id); quickSpice = "Medium"; quickQty = 1;
  const d = quickDish, off = d.old ? Math.round((1 - d.price / d.old) * 100) : 0;
  $("#quickContent").innerHTML = `
    <div class="quick-visual" style="background:${CUISINES[d.cuisine].bg}">${dishPhoto(d, true)}</div>
    <div class="card-top"><h2 style="font-size:1.45rem">${d.name}</h2><span class="rating">${d.rating} ★</span></div>
    <p class="meta">${CUISINES[d.cuisine].flag} ${CUISINES[d.cuisine].label} · 🕐 ${d.time} · ${d.veg ? "🟢 Veg" : "🔴 Non-Veg"} · <span class="spicy">${spicyIcons(d.spicy)}</span></p>
    <p style="color:#7a5a44">${d.desc}</p>
    <p style="margin-top:.7rem"><span class="price" style="font-size:1.4rem">${d.old ? `<del>${money(d.old)}</del>` : ""}${money(d.price)}</span>
    ${off ? `<span class="off" style="display:inline">${off}% OFF</span>` : ""}</p>
    <p style="font-weight:800;margin-top:1rem">Spice level</p>
    <div class="spice-row">${["Mild", "Medium", "Extra Hot"].map(s =>
      `<button class="spice-btn ${s === quickSpice ? "active" : ""}" data-spice="${s}">${s === "Mild" ? "🙂" : s === "Medium" ? "🌶️" : "🔥"} ${s}</button>`).join("")}</div>
    <div class="qty-row"><strong>Quantity</strong>
      <span class="qty"><button id="qDec">−</button><span id="qQty">1</span><button id="qInc">+</button></span>
    </div>
    <button class="checkout-btn" id="quickAdd">Add to Cart · <span id="quickTotal">${money(d.price)}</span></button>`;
  $("#quickModal").hidden = false; document.body.style.overflow = "hidden";
  document.querySelectorAll("[data-spice]").forEach(b => b.onclick = () => {
    quickSpice = b.dataset.spice;
    document.querySelectorAll("[data-spice]").forEach(x => x.classList.toggle("active", x === b));
  });
  const sync = () => { $("#qQty").textContent = quickQty; $("#quickTotal").textContent = money(d.price * quickQty); };
  $("#qInc").onclick = () => { quickQty = Math.min(20, quickQty + 1); sync(); };
  $("#qDec").onclick = () => { quickQty = Math.max(1, quickQty - 1); sync(); };
  $("#quickAdd").onclick = () => { addToCart(d, quickSpice, quickQty); closeModal("#quickModal"); openCart(); };
}
function closeModal(sel) { $(sel).hidden = true; document.body.style.overflow = ""; }

/* ---------- Checkout ---------- */
let payMethod = "Cash on Delivery";
function openCheckout() {
  closeCart();
  const sub = cartSubtotal(), del = sub >= FREE_OVER ? 0 : DELIVERY;
  $("#checkoutContent").innerHTML = `
    <h2 style="margin-bottom:.3rem">🧾 Checkout</h2>
    <p style="color:var(--muted);font-weight:600">${cartCount()} item(s) · Total <strong style="color:var(--brand)">${money(sub + del)}</strong>
    ${del === 0 ? "· FREE delivery 🎉" : "· incl. " + money(del) + " delivery"}</p>
    <form class="form" id="orderForm">
      <label>Your name</label><input required name="name" placeholder="e.g. Syed Amin Hussain" autocomplete="name">
      <label>Phone number</label><input required name="phone" type="tel" pattern="[0-9+ -]{11,15}" placeholder="01XXXXXXXXX" autocomplete="tel">
      <label>Delivery address</label><textarea required name="address" rows="2" placeholder="House, road, area, city"></textarea>
      <label>Payment method</label>
      <div class="pay-row">
        <button type="button" class="pay-opt active" data-pay="Cash on Delivery">💵 Cash on Delivery</button>
        <button type="button" class="pay-opt" data-pay="bKash">📱 bKash <small>(10% off)</small></button>
      </div>
      <button class="checkout-btn" type="submit">Place Order →</button>
    </form>`;
  payMethod = "Cash on Delivery";
  $("#checkoutModal").hidden = false; document.body.style.overflow = "hidden";
  document.querySelectorAll("[data-pay]").forEach(b => b.onclick = () => {
    payMethod = b.dataset.pay;
    document.querySelectorAll("[data-pay]").forEach(x => x.classList.toggle("active", x === b));
  });
  $("#orderForm").onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    let total = sub + del;
    if (payMethod === "bKash") total = Math.round(total * 0.9);
    const oid = "FBBD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const eta = new Date(Date.now() + (35 + Math.floor(Math.random() * 15)) * 60000);
    const etaTxt = eta.toLocaleTimeString("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: true });
    $("#checkoutContent").innerHTML = `
      <div class="success">
        <div class="tick">✓</div>
        <h2>Order placed successfully! 🎉</h2>
        <p style="color:var(--muted);margin:.6rem 0">Thank you, <strong>${fd.get("name")}</strong>. Your food is being prepared fresh.</p>
        <div style="text-align:left;background:#fff8f0;border:1.5px dashed #ffcc80;border-radius:14px;padding:1rem 1.2rem">
          <div class="bill-row"><span>Order ID</span><strong>${oid}</strong></div>
          <div class="bill-row"><span>Payment</span><strong>${payMethod}</strong></div>
          <div class="bill-row"><span>Total to pay</span><strong>${money(total)}</strong></div>
          <div class="bill-row"><span>Estimated delivery</span><strong>🛵 by ${etaTxt} (BD time)</strong></div>
          <div class="bill-row"><span>Deliver to</span><strong>${fd.get("address")}</strong></div>
        </div>
        <button class="checkout-btn" onclick="document.querySelector('#checkoutModal').hidden=true;document.body.style.overflow=''">Continue Ordering</button>
      </div>`;
    cart.clear(); updateCartUI();
    toast("🎉 Order " + oid + " confirmed!");
  };
}

/* ---------- Toast ---------- */
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  $("#toasts").appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = ".35s"; setTimeout(() => t.remove(), 360); }, 2400);
}

/* ---------- Events ---------- */
document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
  state.cuisine = t.dataset.cuisine; state.wishOnly = false; syncWishBtn(); render();
});
document.querySelectorAll("[data-jump]").forEach(el => el.addEventListener("click", () => {
  const c = el.dataset.jump;
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x.dataset.cuisine === c));
  state.cuisine = c; state.wishOnly = false; syncWishBtn(); render();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}));
document.querySelectorAll("[data-veg]").forEach(c => c.onclick = () => {
  document.querySelectorAll("[data-veg]").forEach(x => x.classList.toggle("active", x === c));
  state.veg = c.dataset.veg; render();
});
$("#sortSelect").onchange = e => { state.sort = e.target.value; render(); };
$("#searchInput").oninput = e => { state.q = e.target.value.trim().toLowerCase(); render(); };
function syncWishBtn() {
  $("#wishBtn").innerHTML = (state.wishOnly ? "❤️" : "🤍") +
    `<span class="badge" id="wishCount" ${wishlist.size ? "" : "hidden"}>${wishlist.size}</span>`;
}
$("#wishBtn").onclick = () => {
  state.wishOnly = !state.wishOnly; syncWishBtn(); render();
  if (state.wishOnly) document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
};
$("#cartBtn").onclick = openCart;
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]"), quick = e.target.closest("[data-quick]"),
        wish = e.target.closest("[data-wish]"), inc = e.target.closest("[data-inc]"),
        dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if (add) addToCart(DISHES.find(d => d.id === add.dataset.add), "Medium", 1);
  if (quick) openQuick(quick.dataset.quick);
  if (wish) {
    const id = wish.dataset.wish;
    wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
    localStorage.setItem("fbbd-wish", JSON.stringify([...wishlist]));
    syncWishBtn(); render();
    toast(wishlist.has(id) ? "❤️ Added to wishlist" : "Removed from wishlist");
  }
  if (inc) { cart.get(inc.dataset.inc).qty++; updateCartUI(); }
  if (dec) { const i = cart.get(dec.dataset.dec); i.qty--; if (i.qty < 1) cart.delete(dec.dataset.dec); updateCartUI(); }
  if (rem) { cart.delete(rem.dataset.remove); updateCartUI(); }
  if (e.target.closest("[data-close-cart]")) closeCart();
  if (e.target.closest("[data-close]")) { closeModal("#quickModal"); closeModal("#checkoutModal"); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeCart(); closeModal("#quickModal"); closeModal("#checkoutModal"); }
});

/* Ticker + init */
const offers = ["🎉 FREE delivery over ৳999", "📱 Extra 10% off with bKash", "🍛 Kacchi Biryani only ৳420",
  "🥟 Dim Sum 8 pcs ৳300", "🥘 Butter Chicken ৳450", "🛵 Delivery in 30–45 min", "💵 Cash on Delivery available"];
$("#tickerTrack").innerHTML = [...offers, ...offers].map(o => `<span>${o}</span>`).join("");
$("#year").textContent = new Date().getFullYear();
syncWishBtn(); render(); updateCartUI();
