/* ===== Sakart.co — shared script: products, cart, header/footer ===== */

const PRODUCTS = [
  {
    id: "keychain",
    name: "Georgia Map Keychain",
    short: "Keychains",
    price: 12.99,
    image: "images/keychain.jpg",
    contain: true,
    tag: "Bestseller",
    rating: 5,
    reviews: 128,
    category: "keychains",
    description: "Premium metal keychain with a detailed Georgian flag design. Durable, stylish and perfect as a gift.",
    perks: [["layers", "Metal Build"], ["shield", "Long Lasting"], ["gift", "Gift Ready"]],
  },
  {
    id: "air-freshener",
    name: "Georgia Map Car Air Freshener",
    short: "Car Air Fresheners",
    price: 9.99,
    image: "images/air-freshener.jpg",
    tag: "Popular",
    rating: 5,
    reviews: 94,
    category: "car-accessories",
    description: "Hang a piece of Georgia from your mirror. A Georgian-flag map air freshener with a long-lasting fresh scent.",
    perks: [["leaf", "Long Lasting Scent"], ["flag", "Authentic Design"], ["gift", "Gift Ready"]],
  },
];

const SHIPPING = { name: "USPS Ground Advantage", price: 4.99 };

/* ---------- Icons (inline SVG, no external library) ---------- */
const ICONS = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cart: '<path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/>',
  user: '<circle cx="12" cy="8" r="4.2"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  truck: '<path d="M2 6h12v10H2z"/><path d="M14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  diamond: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3 7.5 9 12 21l4.5-12L15 3"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 14 10"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8c-1.5-3.5-6-4-6-1.5S10 8 12 8zm0 0c1.5-3.5 6-4 6-1.5S14 8 12 8z"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 16 10 5 10-5"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  flag: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14M3 12h18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};
const icon = (name, cls = "i") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

const FLAG_ICON = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="7" width="36" height="26" rx="3" fill="#fff" stroke="#d90f16" stroke-width="2"/><path d="M17.5 7h5v26h-5z M2 17.5h36v5H2z" fill="#d90f16"/><path d="M9 10.5v6M6 13.5h6M31 10.5v6M28 13.5h6M9 23.5v6M6 26.5h6M31 23.5v6M28 26.5h6" stroke="#d90f16" stroke-width="2"/></svg>`;

const UNDERLINE = `<svg class="underline" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path d="M4 11C80 4 200 2 296 5"/></svg>`;

const money = (n) => "$" + n.toFixed(2);
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

/* ---------- Cart (saved in the browser with localStorage) ---------- */
const Cart = {
  key: "sakart-cart",
  get() {
    try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch { return []; }
  },
  save(items) {
    localStorage.setItem(this.key, JSON.stringify(items));
    updateBadges();
  },
  add(id, qty = 1) {
    const items = this.get();
    const row = items.find((i) => i.id === id);
    row ? (row.qty += qty) : items.push({ id, qty });
    this.save(items);
    toast(`${findProduct(id).name} added to cart`);
  },
  setQty(id, qty) {
    let items = this.get();
    if (qty <= 0) items = items.filter((i) => i.id !== id);
    else items.find((i) => i.id === id).qty = qty;
    this.save(items);
  },
  clear() { this.save([]); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  lines() {
    return this.get()
      .map((i) => ({ ...i, product: findProduct(i.id) }))
      .filter((l) => l.product);
  },
  subtotal() { return this.lines().reduce((s, l) => s + l.product.price * l.qty, 0); },
};

function updateBadges() {
  const n = Cart.count();
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = n;
  });
}

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 2000);
}

/* ---------- Shared header / footer / mobile tab bar ---------- */
const LOGO = `<a href="index.html" class="logo" aria-label="Sakart.co home">
  <svg viewBox="0 0 70 22" aria-hidden="true"><path d="M2 21 22 5l6 5 8-8 12 10 4-3 16 12" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M30 8l6-6 6 5-4-1-2 3-3-2z" fill="#fff"/></svg>
  <span><b>S</b>akart.co</span></a>`;

function renderChrome() {
  const page = document.body.dataset.page || "";
  const navLinks = [
    ["home", "index.html", "Home"],
    ["car", "index.html#products", "Car Accessories"],
    ["keychains", "product.html?id=keychain", "Keychains"],
    ["about", "index.html#about", "About"],
    ["contact", "index.html#contact", "Contact"],
  ];
  const nav = navLinks
    .map(([k, href, label]) => `<a href="${href}" class="${k === page ? "active" : ""}">${label}</a>`)
    .join("");

  const header = document.createElement("header");
  header.className = "header";
  header.innerHTML = `
    <div class="container">
      <button class="icon-btn menu-btn" aria-label="Open menu">${icon("menu")}</button>
      ${LOGO}
      <nav class="nav">${nav}</nav>
      <div class="header-icons">
        <button class="icon-btn search-btn" aria-label="Search">${icon("search")}</button>
        <a class="icon-btn acct" href="#" aria-label="Account">${icon("user")}</a>
        <a class="icon-btn" href="cart.html" aria-label="Cart">${icon("cart")}<span class="badge" data-cart-count>0</span></a>
      </div>
    </div>
    <div class="search-bar"><input type="search" placeholder="Search products…" aria-label="Search products"></div>`;
  document.body.prepend(header);

  const drawer = document.createElement("div");
  drawer.className = "drawer";
  drawer.innerHTML = `<nav>${navLinks.map(([, h, l]) => `<a href="${h}">${l}</a>`).join("")}<a href="cart.html">Cart</a></nav>`;
  document.body.appendChild(drawer);
  header.querySelector(".menu-btn").onclick = () => drawer.classList.add("open");
  drawer.onclick = (e) => { if (e.target === drawer || e.target.tagName === "A") drawer.classList.remove("open"); };

  const bar = header.querySelector(".search-bar");
  const input = bar.querySelector("input");
  header.querySelector(".search-btn").onclick = () => { bar.classList.toggle("open"); input.focus(); };
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const q = input.value.trim().toLowerCase();
    const hit = PRODUCTS.find((p) => (p.name + " " + p.short).toLowerCase().includes(q));
    if (hit) location.href = `product.html?id=${hit.id}`;
    else toast("No products found");
  });

  if (!document.body.dataset.noFooter) {
    const footer = document.createElement("footer");
    footer.className = "footer";
    footer.innerHTML = `<div class="container">
      ${LOGO}
      <nav><a href="index.html#products">Shop</a><a href="index.html#about">About</a><a href="index.html#contact">Contact</a><a href="cart.html">Cart</a></nav>
      <p>© ${new Date().getFullYear()} Sakart.co · Georgian-inspired accessories</p></div>`;
    document.body.appendChild(footer);
  }

  const tabs = [
    ["home", "index.html", "home", "Home"],
    ["shop", "index.html#products", "grid", "Shop"],
    ["cart", "cart.html", "cart", "Cart"],
    ["account", "#", "user", "Account"],
  ];
  const tabbar = document.createElement("nav");
  tabbar.className = "tabbar";
  tabbar.innerHTML = tabs
    .map(([k, href, ic, label]) =>
      `<a href="${href}" class="${k === page || (k === "cart" && page === "checkout") ? "active" : ""}">${icon(ic)}${
        k === "cart" ? '<span class="badge" data-cart-count>0</span>' : ""}${label}</a>`)
    .join("");
  document.body.appendChild(tabbar);

  updateBadges();
}

/* ---------- Product card (used on the home page) ---------- */
function productCard(p) {
  return `<article class="card">
    <a href="product.html?id=${p.id}" class="card-img">
      <img src="${p.image}" alt="${p.name}" class="${p.contain ? "contain" : ""}" loading="lazy">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
    </a>
    <div class="card-body">
      <div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="price">${money(p.price)}</div></div>
      <button class="cart-mini" data-add="${p.id}" aria-label="Add ${p.name} to cart">${icon("cart")}</button>
    </div></article>`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (btn) Cart.add(btn.dataset.add);
});

document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.insertAdjacentHTML("afterbegin", el.dataset.icon === "flag-ge" ? FLAG_ICON : icon(el.dataset.icon));
  });
  document.querySelectorAll("[data-underline]").forEach((el) => el.insertAdjacentHTML("afterend", UNDERLINE));
});
