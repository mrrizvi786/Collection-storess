/* Furniro Storefront Script */
const WHATSAPP_NUMBER = "919876543210";
const FREE_SHIPPING_GOAL = 10000;

const PROMO_CODES = {
  FURNIRO10: { type: "percent", value: 10, label: "10% off" },
  FURNIRO500: { type: "flat", value: 500, label: "₹500 off" }
};

const POLICIES = {
  shipping: {
    title: "Shipping & 7-Day Easy Returns",
    paragraphs: [
      "Orders above ₹10,000 qualify for Free Express Doorstep Delivery across India. Standard delivery takes 3–5 business days.",
      "Every piece is inspected before dispatch and delivered with complimentary basic assembly.",
      "If a product arrives damaged or does not match your order, request a free pickup or replacement within 7 days of delivery."
    ]
  },
  privacy: {
    title: "Privacy Policy",
    paragraphs: [
      "Your name, phone number, and delivery address are used strictly to fulfill and deliver your furniture order.",
      "We never sell, rent, or share customer contact information with third-party marketers."
    ]
  },
  terms: {
    title: "Terms & Conditions",
    paragraphs: [
      "All prices are inclusive of GST. Promotional codes (such as FURNIRO10) apply once per order before checkout confirmation.",
      "Natural solid wood grains and polish shades may vary slightly from studio photographs—each piece is uniquely handcrafted."
    ]
  },
  warranty: {
    title: "2-Year Structural Warranty",
    paragraphs: [
      "Furniro covers manufacturing defects, frame joints, and termite resistance on all solid hardwood furniture for 24 months from delivery.",
      "Keep your Order ID handy for priority warranty support via WhatsApp or support@furniro.in."
    ]
  }
};

const products = [
  {
    id: 1,
    name: "Syltherine",
    subtitle: "Stylish cafe chair",
    category: "Dining",
    price: 4500,
    oldPrice: 6500,
    badge: "-30%",
    badgeType: "discount",
    rating: "4.8",
    reviews: 124,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Leviosa",
    subtitle: "Minimalist wooden chair",
    category: "Dining",
    price: 3800,
    oldPrice: null,
    badge: null,
    badgeType: null,
    rating: "4.6",
    reviews: 89,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Lolito",
    subtitle: "Luxury big sofa",
    category: "Living",
    price: 24999,
    oldPrice: 49999,
    badge: "-50%",
    badgeType: "discount",
    rating: "4.9",
    reviews: 210,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Respira",
    subtitle: "Outdoor bar table and stool",
    category: "Dining",
    price: 8999,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    rating: "4.7",
    reviews: 64,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Grifo",
    subtitle: "Warm bedside night lamp",
    category: "Bedroom",
    price: 1899,
    oldPrice: null,
    badge: null,
    badgeType: null,
    rating: "4.5",
    reviews: 52,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Muggo",
    subtitle: "Ceramic coffee mug set",
    category: "Dining",
    price: 599,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    rating: "4.7",
    reviews: 140,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Pingky",
    subtitle: "Cozy upholstered bed set",
    category: "Bedroom",
    price: 28500,
    oldPrice: 57000,
    badge: "-50%",
    badgeType: "discount",
    rating: "4.9",
    reviews: 178,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Potty",
    subtitle: "Minimalist indoor flower pot",
    category: "Living",
    price: 799,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    rating: "4.6",
    reviews: 95,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    name: "Aurelia",
    subtitle: "Nordic oak 6-seater dining table",
    category: "Dining",
    price: 32000,
    oldPrice: 40000,
    badge: "-20%",
    badgeType: "discount",
    rating: "4.9",
    reviews: 112,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    name: "Vesper",
    subtitle: "Velvet accent lounge chair",
    category: "Living",
    price: 11500,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    rating: "4.8",
    reviews: 73,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Solace",
    subtitle: "Queen size solid wood frame",
    category: "Bedroom",
    price: 34999,
    oldPrice: 41000,
    badge: "-15%",
    badgeType: "discount",
    rating: "4.8",
    reviews: 136,
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    name: "Lumen",
    subtitle: "Warm brass standing lamp",
    category: "Living",
    price: 3499,
    oldPrice: null,
    badge: null,
    badgeType: null,
    rating: "4.7",
    reviews: 81,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=700&q=80"
  }
];

const roomSlides = [
  {
    meta: "01 — Bed Room",
    title: "Inner Peace",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80"
  },
  {
    meta: "02 — Dining",
    title: "Bright Mornings",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80"
  },
  {
    meta: "03 — Bed Room",
    title: "Soft Retreat",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
  },
  {
    meta: "04 — Dining",
    title: "Family Table",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
  }
];

const initialLimit = document.body.dataset.showAll === "true" ? products.length : 8;
let visibleCount = initialLimit;
let selectedCategory = new URLSearchParams(window.location.search).get("category") || "All";
let selectedBudget = "All";
let sortOrder = "default";
let searchQuery = "";
let appliedCouponCode = "";
let currentSlide = 0;

let cart = JSON.parse(localStorage.getItem("furniro_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("furniro_wish")) || [];
let orders = JSON.parse(localStorage.getItem("furniro_orders")) || [];

const productsGrid = document.getElementById("productsGrid");
const showMoreBtn = document.getElementById("showMoreBtn");
const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");
const orderCountEl = document.getElementById("orderCount");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const ordersDrawer = document.getElementById("ordersDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartItemsEl = document.getElementById("cartItems");
const wishlistItemsEl = document.getElementById("wishlistItems");
const ordersListEl = document.getElementById("ordersList");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const toastEl = document.getElementById("toast");

function formatINR(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN");
}

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2300);
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getDiscountAmount(subtotal) {
  if (!appliedCouponCode || !PROMO_CODES[appliedCouponCode] || subtotal <= 0) return 0;
  const promo = PROMO_CODES[appliedCouponCode];
  if (promo.type === "percent") {
    return Math.round((subtotal * promo.value) / 100);
  }
  return Math.min(promo.value, subtotal);
}

function getFilteredProducts() {
  const matched = products.filter((item) => {
    const matchCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery) ||
      item.subtitle.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery);

    let matchBudget = true;
    if (selectedBudget === "under5k") matchBudget = item.price < 5000;
    else if (selectedBudget === "5kTo20k") matchBudget = item.price >= 5000 && item.price <= 20000;
    else if (selectedBudget === "above20k") matchBudget = item.price > 20000;

    return matchCategory && matchSearch && matchBudget;
  });

  if (sortOrder === "lowToHigh") {
    return [...matched].sort((a, b) => a.price - b.price);
  }
  if (sortOrder === "highToLow") {
    return [...matched].sort((a, b) => b.price - a.price);
  }
  return matched;
}

function renderProducts() {
  if (!productsGrid) return;
  const filtered = getFilteredProducts();
  const list = filtered.slice(0, visibleCount);

  if (list.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#898989;">No products matched your search.</p>`;
    if (showMoreBtn) showMoreBtn.style.display = "none";
    return;
  }

  productsGrid.innerHTML = list
    .map((item) => {
      const isLiked = wishlist.includes(item.id);
      return `
        <div class="product-card">
          <div class="product-img-wrap">
            <button class="card-wish-btn ${isLiked ? "liked" : ""}" onclick="toggleWish(${item.id})" title="Wishlist">
              ${isLiked ? "♥" : "♡"}
            </button>
            <img src="${item.image}" alt="${item.name}" />
            ${
              item.badge
                ? `<span class="product-badge ${
                    item.badgeType === "discount" ? "badge-discount" : "badge-new"
                  }">${item.badge}</span>`
                : ""
            }
          </div>
          <div class="product-info">
            <h3>${item.name}</h3>
            <p class="product-sub">${item.subtitle}</p>
            <div class="product-rating">
              <span class="stars">★ ${item.rating}</span>
              <span>(${item.reviews} reviews)</span>
            </div>
            <div class="product-prices">
              <span class="price-now">${formatINR(item.price)}</span>
              ${item.oldPrice ? `<span class="price-old">${formatINR(item.oldPrice)}</span>` : ""}
            </div>
            <div class="mobile-card-actions">
              <button class="mobile-add-btn" onclick="addToCart(${item.id})">+ Add to Cart</button>
              <button class="mobile-view-btn" onclick="openQuickView(${item.id})">Details</button>
            </div>
          </div>
          <div class="product-overlay">
            <button class="add-cart-btn" onclick="addToCart(${item.id})">Add to cart</button>
            <div class="overlay-links">
              <button onclick="openQuickView(${item.id})">👁 View</button>
              <button onclick="shareProduct('${item.name}')">↗ Share</button>
              <button class="${isLiked ? "liked" : ""}" onclick="toggleWish(${item.id})">
                ${isLiked ? "♥ Liked" : "♡ Like"}
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (showMoreBtn) {
    if (filtered.length <= initialLimit) {
      showMoreBtn.style.display = "none";
    } else {
      showMoreBtn.style.display = "inline-block";
      showMoreBtn.textContent = visibleCount >= filtered.length ? "Show Less" : "Show More";
    }
  }
}

function setCategory(category) {
  selectedCategory = category;
  visibleCount = initialLimit;
  document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  renderProducts();
}

document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
  btn.addEventListener("click", () => setCategory(btn.dataset.category));
});

document.querySelectorAll("[data-budget]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedBudget = btn.dataset.budget;
    visibleCount = initialLimit;
    document.querySelectorAll("[data-budget]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });
});

document.querySelectorAll("[data-sort]").forEach((btn) => {
  btn.addEventListener("click", () => {
    sortOrder = btn.dataset.sort;
    document.querySelectorAll("[data-sort]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });
});

document.querySelectorAll(".range-card").forEach((card) => {
  card.addEventListener("click", () => {
    const cat = card.dataset.filter;
    if (productsGrid) {
      setCategory(cat);
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `shop.html?category=${encodeURIComponent(cat)}`;
    }
  });
});

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    if (!productsGrid && searchQuery.length > 0) {
      window.location.href = "shop.html";
      return;
    }
    renderProducts();
  });
}

/* Cart & Shipping Progress */
function addToCart(id, qtyToAdd = 1, finish = "Natural Oak") {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((c) => c.id === id && (c.finish || "Natural Oak") === finish);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    cart.push({ ...product, qty: qtyToAdd, finish });
  }
  saveAndUpdateCart();
  showToast(`${qtyToAdd} × ${product.name} (${finish}) added to cart`);
}

function changeQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveAndUpdateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveAndUpdateCart();
}

function updateFreeShippingBar() {
  const textEl = document.getElementById("shippingBarText");
  const fillEl = document.getElementById("shippingBarFill");
  if (!textEl || !fillEl) return;

  const subtotal = getSubtotal();
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_GOAL) * 100));
  fillEl.style.width = pct + "%";

  if (subtotal >= FREE_SHIPPING_GOAL) {
    textEl.innerHTML = `🎉 You unlocked <strong>FREE Express Delivery!</strong>`;
  } else {
    const remaining = FREE_SHIPPING_GOAL - subtotal;
    textEl.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for <strong>FREE Delivery!</strong>`;
  }
}

function saveAndUpdateCart() {
  localStorage.setItem("furniro_cart", JSON.stringify(cart));
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = getSubtotal();
  const discount = getDiscountAmount(subtotal);
  const finalTotal = Math.max(0, subtotal - discount);

  if (cartCount) cartCount.textContent = totalQty;
  if (cartSubtotalEl) {
    cartSubtotalEl.innerHTML =
      discount > 0
        ? `<span style="font-size:13px; color:#777; text-decoration:line-through; margin-right:6px;">${formatINR(
            subtotal
          )}</span>${formatINR(finalTotal)}`
        : formatINR(subtotal);
  }

  updateFreeShippingBar();

  if (!cartItemsEl) return;
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#898989;">Your cart is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="drawer-item-info">
          <h4>${item.name}</h4>
          <p>${item.finish || "Natural Oak"} • ${formatINR(item.price)} each</p>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${idx})">✕</button>
      </div>
    `
    )
    .join("");
}

const clearCartBtn = document.getElementById("clearCartBtn");
if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    cart = [];
    appliedCouponCode = "";
    updateCouponMessages("");
    saveAndUpdateCart();
    showToast("Cart cleared");
  });
}

/* Promo / Coupon Code */
function updateCouponMessages(message = "", isError = false) {
  [document.getElementById("cartCouponMsg"), document.getElementById("checkoutCouponMsg")].forEach((el) => {
    if (!el) return;
    el.textContent = message;
    el.classList.toggle("error", isError);
  });
}

function handleApplyCoupon(inputEl) {
  if (!inputEl) return;
  const code = inputEl.value.trim().toUpperCase();
  const subtotal = getSubtotal();

  if (!code) {
    appliedCouponCode = "";
    updateCouponMessages("Promo code cleared.", false);
    saveAndUpdateCart();
    renderCheckoutSummary();
    return;
  }

  if (subtotal <= 0) {
    updateCouponMessages("Add items to cart first.", true);
    return;
  }

  if (!PROMO_CODES[code]) {
    appliedCouponCode = "";
    updateCouponMessages("Invalid code. Try FURNIRO10 or FURNIRO500.", true);
    saveAndUpdateCart();
    renderCheckoutSummary();
    return;
  }

  appliedCouponCode = code;
  const cartInput = document.getElementById("cartCouponInput");
  const checkoutInput = document.getElementById("checkoutCouponInput");
  if (cartInput) cartInput.value = code;
  if (checkoutInput) checkoutInput.value = code;

  const discount = getDiscountAmount(subtotal);
  updateCouponMessages(`${code} applied (${PROMO_CODES[code].label}) — saved ${formatINR(discount)}!`, false);
  saveAndUpdateCart();
  renderCheckoutSummary();
}

const applyCartCouponBtn = document.getElementById("applyCartCouponBtn");
const cartCouponInput = document.getElementById("cartCouponInput");
if (applyCartCouponBtn && cartCouponInput) {
  applyCartCouponBtn.addEventListener("click", () => handleApplyCoupon(cartCouponInput));
  cartCouponInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleApplyCoupon(cartCouponInput);
    }
  });
}

const applyCheckoutCouponBtn = document.getElementById("applyCheckoutCouponBtn");
const checkoutCouponInput = document.getElementById("checkoutCouponInput");
if (applyCheckoutCouponBtn && checkoutCouponInput) {
  applyCheckoutCouponBtn.addEventListener("click", () => handleApplyCoupon(checkoutCouponInput));
  checkoutCouponInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleApplyCoupon(checkoutCouponInput);
    }
  });
}

/* Wishlist */
function toggleWish(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((w) => w !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Added to wishlist");
  }
  localStorage.setItem("furniro_wish", JSON.stringify(wishlist));
  updateWishlistUI();
  renderProducts();
}

function moveWishToCart(id) {
  addToCart(id, 1, "Natural Oak");
  wishlist = wishlist.filter((w) => w !== id);
  localStorage.setItem("furniro_wish", JSON.stringify(wishlist));
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  if (wishCount) wishCount.textContent = wishlist.length;
  if (!wishlistItemsEl) return;

  const likedProducts = products.filter((p) => wishlist.includes(p.id));
  if (likedProducts.length === 0) {
    wishlistItemsEl.innerHTML = `<p style="color:#898989;">Your wishlist is empty.</p>`;
    return;
  }

  wishlistItemsEl.innerHTML = likedProducts
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="drawer-item-info">
          <h4>${item.name}</h4>
          <p>${formatINR(item.price)}</p>
          <button class="btn btn-primary btn-sm" style="margin-top:6px;" onclick="moveWishToCart(${item.id})">
            Move to Cart
          </button>
        </div>
        <button class="remove-item" onclick="toggleWish(${item.id})">✕</button>
      </div>
    `
    )
    .join("");
}

function shareProduct(name) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
  }
  showToast(`Link copied for ${name}`);
}

/* Quick View Modal */
const productModalOverlay = document.getElementById("productModalOverlay");
const modalBody = document.getElementById("modalBody");
let modalQty = 1;
let selectedFinish = "Natural Oak";

function openQuickView(id) {
  const item = products.find((p) => p.id === id);
  if (!item || !productModalOverlay || !modalBody) return;

  modalQty = 1;
  selectedFinish = "Natural Oak";

  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.name}" />
    <div class="modal-details">
      <span class="modal-tag">${item.category} Collection</span>
      <h2>${item.name}</h2>
      <p class="modal-price">
        ${formatINR(item.price)}
        ${item.oldPrice ? `<span class="price-old" style="margin-left:8px;">${formatINR(item.oldPrice)}</span>` : ""}
      </p>
      <span class="stock-pill">✓ In Stock • Delivery in 3–5 business days</span>
      <p class="modal-desc">
        ${item.subtitle}. Crafted with kiln-dried solid hardwood framing, scratch-resistant polish, and a 2-year structural warranty.
      </p>

      <label style="font-size:13px; font-weight:600;">Wood Finish:</label>
      <div class="finish-options">
        <button class="finish-btn active" onclick="selectFinish(this, 'Natural Oak')">Natural Oak</button>
        <button class="finish-btn" onclick="selectFinish(this, 'Warm Walnut')">Warm Walnut</button>
        <button class="finish-btn" onclick="selectFinish(this, 'Matte Espresso')">Matte Espresso</button>
      </div>

      <div class="modal-actions">
        <div class="modal-qty">
          <button onclick="updateModalQty(-1)">-</button>
          <span id="modalQtyValue">1</span>
          <button onclick="updateModalQty(1)">+</button>
        </div>
        <button class="btn btn-primary" onclick="addModalToCart(${item.id})">Add to Cart</button>
      </div>
    </div>
  `;

  productModalOverlay.classList.add("open");
}

function selectFinish(btn, finish) {
  selectedFinish = finish;
  document.querySelectorAll(".finish-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function updateModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  const valEl = document.getElementById("modalQtyValue");
  if (valEl) valEl.textContent = modalQty;
}

function addModalToCart(id) {
  addToCart(id, modalQty, selectedFinish);
  if (productModalOverlay) productModalOverlay.classList.remove("open");
}

const closeModalBtn = document.getElementById("closeModalBtn");
if (closeModalBtn) {
  closeModalBtn.addEventListener("click", () => productModalOverlay.classList.remove("open"));
}

if (productModalOverlay) {
  productModalOverlay.addEventListener("click", (e) => {
    if (e.target === productModalOverlay) productModalOverlay.classList.remove("open");
  });
}

/* Slider */
function renderSlider() {
  const slideImg = document.getElementById("slideImg");
  if (!slideImg) return;

  const active = roomSlides[currentSlide];
  const next = roomSlides[(currentSlide + 1) % roomSlides.length];

  slideImg.src = active.image;
  document.getElementById("slideMeta").textContent = active.meta;
  document.getElementById("slideTitle").textContent = active.title;
  document.getElementById("nextSlideImg").src = next.image;

  const dotsContainer = document.getElementById("slideDots");
  dotsContainer.innerHTML = roomSlides
    .map(
      (_, idx) =>
        `<button class="dot ${idx === currentSlide ? "active" : ""}" onclick="goToSlide(${idx})"></button>`
    )
    .join("");
}

function goToSlide(idx) {
  currentSlide = idx;
  renderSlider();
}

const nextSlideBtn = document.getElementById("nextSlideBtn");
if (nextSlideBtn) {
  nextSlideBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % roomSlides.length;
    renderSlider();
  });
}

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", () => {
    const filtered = getFilteredProducts();
    visibleCount = visibleCount >= filtered.length ? initialLimit : filtered.length;
    renderProducts();
  });
}

/* Drawers */
function openDrawer(drawer) {
  closeAllDrawers();
  if (drawer) drawer.classList.add("open");
  if (drawerOverlay) drawerOverlay.classList.add("open");
}

function closeAllDrawers() {
  if (cartDrawer) cartDrawer.classList.remove("open");
  if (wishlistDrawer) wishlistDrawer.classList.remove("open");
  if (ordersDrawer) ordersDrawer.classList.remove("open");
  if (drawerOverlay) drawerOverlay.classList.remove("open");
}

const cartOpenBtn = document.getElementById("cartOpenBtn");
if (cartOpenBtn) cartOpenBtn.addEventListener("click", () => openDrawer(cartDrawer));

const wishlistOpenBtn = document.getElementById("wishlistOpenBtn");
if (wishlistOpenBtn) wishlistOpenBtn.addEventListener("click", () => openDrawer(wishlistDrawer));

const ordersOpenBtn = document.getElementById("ordersOpenBtn");
if (ordersOpenBtn) {
  ordersOpenBtn.addEventListener("click", () => {
    renderOrdersUI();
    openDrawer(ordersDrawer);
  });
}

const cartCloseBtn = document.getElementById("cartCloseBtn");
if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeAllDrawers);

const wishCloseBtn = document.getElementById("wishCloseBtn");
if (wishCloseBtn) wishCloseBtn.addEventListener("click", closeAllDrawers);

const ordersCloseBtn = document.getElementById("ordersCloseBtn");
if (ordersCloseBtn) ordersCloseBtn.addEventListener("click", closeAllDrawers);

if (drawerOverlay) drawerOverlay.addEventListener("click", closeAllDrawers);

/* WhatsApp Direct Cart Checkout */
const whatsappCheckoutBtn = document.getElementById("whatsappCheckoutBtn");
if (whatsappCheckoutBtn) {
  whatsappCheckoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }

    let message = "Hello Furniro, I want to order:\n\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} [${item.finish || "Natural Oak"}] (${item.qty} × ${formatINR(
        item.price
      )}) = ${formatINR(item.qty * item.price)}\n`;
    });

    const subtotal = getSubtotal();
    const discount = getDiscountAmount(subtotal);
    const finalTotal = Math.max(0, subtotal - discount);

    if (discount > 0) {
      message += `\nPromo (${appliedCouponCode}): -${formatINR(discount)}`;
    }
    message += `\nTotal Payable: ${formatINR(finalTotal)}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
}

/* Mobile Menu & Newsletter */
const menuToggle = document.getElementById("menuToggle");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
  });
}

const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value;
    document.getElementById("newsletterMsg").textContent = `Subscribed: ${email}`;
    e.target.reset();
  });
}

/* Contact Page Form */
const contactPageForm = document.getElementById("contactPageForm");
if (contactPageForm) {
  contactPageForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const statusEl = document.getElementById("contactFormStatus");
    if (statusEl) {
      statusEl.textContent = `Thank you, ${name}! Our team will reply within 2 hours.`;
      statusEl.classList.remove("error");
    }
    showToast("Message sent successfully!");
    contactPageForm.reset();
  });
}

const contactWhatsappDirectBtn = document.getElementById("contactWhatsappDirectBtn");
if (contactWhatsappDirectBtn) {
  contactWhatsappDirectBtn.addEventListener("click", () => {
    const name = (document.getElementById("contactName")?.value || "").trim();
    const msgText = (document.getElementById("contactMessage")?.value || "").trim();
    const text = `Hello Furniro${name ? " (from " + name + ")" : ""}, ${
      msgText || "I have a query regarding your furniture collection."
    }`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  });
}

/* Checkout Modal */
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModalOverlay = document.getElementById("checkoutModalOverlay");
const closeCheckoutModalBtn = document.getElementById("closeCheckoutModalBtn");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutSummary = document.getElementById("checkoutSummary");
let selectedPaymentMethod = "UPI";

function renderCheckoutSummary() {
  if (!checkoutSummary) return;
  const rows = cart
    .map(
      (item) =>
        `<div class="checkout-summary-row"><span>${item.name} (${item.finish || "Natural Oak"}) × ${
          item.qty
        }</span><strong>${formatINR(item.price * item.qty)}</strong></div>`
    )
    .join("");

  const subtotal = getSubtotal();
  const discount = getDiscountAmount(subtotal);
  const finalTotal = Math.max(0, subtotal - discount);

  const discountRow =
    discount > 0
      ? `<div class="checkout-summary-row" style="color:var(--badge-green);"><span>Promo (${appliedCouponCode})</span><strong>- ${formatINR(
          discount
        )}</strong></div>`
      : "";

  checkoutSummary.innerHTML = `${rows}${discountRow}<div class="checkout-summary-total"><span>Total Payable</span><span>${formatINR(
    finalTotal
  )}</span></div>`;
}

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    closeAllDrawers();
    renderCheckoutSummary();
    if (checkoutModalOverlay) checkoutModalOverlay.classList.add("open");
  });
}

if (closeCheckoutModalBtn) {
  closeCheckoutModalBtn.addEventListener("click", () => checkoutModalOverlay.classList.remove("open"));
}

if (checkoutModalOverlay) {
  checkoutModalOverlay.addEventListener("click", (e) => {
    if (e.target === checkoutModalOverlay) checkoutModalOverlay.classList.remove("open");
  });
}

document.querySelectorAll(".pay-option-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPaymentMethod = btn.dataset.pay;
    document.querySelectorAll(".pay-option-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const city = document.getElementById("custCity").value.trim();
    const pincode = document.getElementById("custPincode").value.trim();
    const address = document.getElementById("custAddress").value.trim();

    const subtotal = getSubtotal();
    const discount = getDiscountAmount(subtotal);
    const finalTotal = Math.max(0, subtotal - discount);

    const itemsSummary = cart
      .map((item) => `${item.name} [${item.finish || "Natural Oak"}] (${item.qty})`)
      .join(", ");

    const itemsCopy = cart.map((item) => ({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      finish: item.finish || "Natural Oak",
      price: item.price,
      qty: item.qty,
      image: item.image
    }));

    const newOrder = {
      id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      customer: name,
      payment: selectedPaymentMethod,
      status: "Confirmed",
      coupon: appliedCouponCode || null,
      discount,
      itemsSummary,
      items: itemsCopy,
      delivery: { name, phone, city, pincode, address },
      total: finalTotal
    };

    orders.unshift(newOrder);
    localStorage.setItem("furniro_orders", JSON.stringify(orders));

    cart = [];
    appliedCouponCode = "";
    if (cartCouponInput) cartCouponInput.value = "";
    if (checkoutCouponInput) checkoutCouponInput.value = "";
    updateCouponMessages("");
    saveAndUpdateCart();
    renderOrdersUI();

    checkoutModalOverlay.classList.remove("open");
    checkoutForm.reset();
    showToast(`Order #${newOrder.id} confirmed!`);
  });
}

const checkoutFormWhatsappBtn = document.getElementById("checkoutFormWhatsappBtn");
if (checkoutFormWhatsappBtn) {
  checkoutFormWhatsappBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    const name = document.getElementById("custName").value.trim() || "Customer";
    const phone = document.getElementById("custPhone").value.trim() || "Not provided";
    const city = document.getElementById("custCity").value.trim();
    const pincode = document.getElementById("custPincode").value.trim();
    const address = document.getElementById("custAddress").value.trim() || "Not provided";

    let message = `Hello Furniro, new order from *${name}*:\nPhone: ${phone}\nPayment: ${selectedPaymentMethod}\nAddress: ${address}${
      city ? ", " + city : ""
    }${pincode ? " - " + pincode : ""}\n\nItems:\n`;

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} [${item.finish || "Natural Oak"}] (${item.qty} × ${formatINR(
        item.price
      )}) = ${formatINR(item.qty * item.price)}\n`;
    });

    const subtotal = getSubtotal();
    const discount = getDiscountAmount(subtotal);
    const finalTotal = Math.max(0, subtotal - discount);

    if (discount > 0) {
      message += `\nPromo (${appliedCouponCode}): -${formatINR(discount)}`;
    }
    message += `\nTotal Payable: ${formatINR(finalTotal)}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
}

/* My Orders: View Details, Reorder & Cancel */
const orderDetailModalOverlay = document.getElementById("orderDetailModalOverlay");
const orderDetailBody = document.getElementById("orderDetailBody");
const closeOrderDetailBtn = document.getElementById("closeOrderDetailBtn");

function renderOrdersUI() {
  if (orderCountEl) orderCountEl.textContent = orders.length;
  if (!ordersListEl) return;

  if (orders.length === 0) {
    ordersListEl.innerHTML = `<p style="color:#898989;">No orders placed yet.</p>`;
    return;
  }

  ordersListEl.innerHTML = orders
    .map(
      (ord) => `
      <div class="order-card">
        <div class="order-top">
          <span>#${ord.id}</span>
          <span class="order-status ${ord.status === "Cancelled" ? "cancelled" : ""}">${ord.status}</span>
        </div>
        <div class="order-badges">
          <span class="order-pay-badge">${ord.payment}</span>
          <span class="order-pay-badge">${ord.date}</span>
          ${ord.coupon ? `<span class="order-pay-badge">Code: ${ord.coupon}</span>` : ""}
        </div>
        <p class="order-items-text">${ord.itemsSummary}</p>
        <div class="order-footer-row">
          <span class="order-total-val">${formatINR(ord.total)}</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="reorderItems('${ord.id}')">↻ Reorder</button>
            ${
              ord.status !== "Cancelled"
                ? `<button class="btn btn-outline btn-sm" style="border-color:#c62828; color:#c62828;" onclick="cancelOrder('${ord.id}')">Cancel</button>`
                : ""
            }
            <button class="btn btn-primary btn-sm" onclick="openOrderDetails('${ord.id}')">Details</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function cancelOrder(orderId) {
  const ord = orders.find((o) => o.id === orderId);
  if (!ord) return;
  ord.status = "Cancelled";
  localStorage.setItem("furniro_orders", JSON.stringify(orders));
  renderOrdersUI();
  showToast(`Order #${orderId} cancelled`);
}

function reorderItems(orderId) {
  const ord = orders.find((o) => o.id === orderId);
  if (!ord || !Array.isArray(ord.items) || ord.items.length === 0) {
    showToast("Unable to reorder this order");
    return;
  }

  ord.items.forEach((ordItem) => {
    const product = products.find((p) => p.id === ordItem.id);
    if (product) {
      const finish = ordItem.finish || "Natural Oak";
      const existing = cart.find((c) => c.id === product.id && (c.finish || "Natural Oak") === finish);
      if (existing) {
        existing.qty += ordItem.qty;
      } else {
        cart.push({ ...product, qty: ordItem.qty, finish });
      }
    }
  });

  saveAndUpdateCart();
  closeAllDrawers();
  openDrawer(cartDrawer);
  showToast(`Items from #${ord.id} added to cart!`);
}

function openOrderDetails(orderId) {
  const ord = orders.find((o) => o.id === orderId);
  if (!ord || !orderDetailModalOverlay || !orderDetailBody) return;

  const itemsHtml = (ord.items || [])
    .map(
      (item) => `
      <div class="od-item-row">
        <img src="${item.image}" alt="${item.name}" />
        <div class="od-item-info">
          <h4>${item.name}</h4>
          <p>${item.finish || "Natural Oak"} • Qty: ${item.qty}</p>
          <p>Unit Price: ${formatINR(item.price)}</p>
        </div>
        <div class="od-item-price">${formatINR(item.price * item.qty)}</div>
      </div>
    `
    )
    .join("");

  const addr = ord.delivery || {};

  orderDetailBody.innerHTML = `
    <div class="od-header">
      <h2>Order #${ord.id}</h2>
      <p class="od-sub">Placed on ${ord.date} • Status: <strong>${ord.status}</strong></p>
    </div>

    <div class="od-items-list">
      ${itemsHtml || `<p class="order-items-text">${ord.itemsSummary}</p>`}
    </div>

    <div class="od-info-grid">
      <div class="od-info-box">
        <h4>Payment & Promo</h4>
        <p><strong>${ord.payment}</strong></p>
        ${ord.coupon ? `<p style="color:var(--badge-green);">Promo ${ord.coupon}: -${formatINR(ord.discount)}</p>` : ""}
      </div>
      <div class="od-info-box">
        <h4>Delivery Address</h4>
        <p><strong>${addr.name || ord.customer}</strong></p>
        ${addr.phone ? `<p>Phone: ${addr.phone}</p>` : ""}
        ${addr.address ? `<p>${addr.address}${addr.city ? ", " + addr.city : ""}${addr.pincode ? " - " + addr.pincode : ""}</p>` : ""}
      </div>
    </div>

    <div class="od-grand-total">
      <span>Total Paid</span>
      <span>${formatINR(ord.total)}</span>
    </div>
  `;

  orderDetailModalOverlay.classList.add("open");
}

if (closeOrderDetailBtn) {
  closeOrderDetailBtn.addEventListener("click", () => orderDetailModalOverlay.classList.remove("open"));
}

if (orderDetailModalOverlay) {
  orderDetailModalOverlay.addEventListener("click", (e) => {
    if (e.target === orderDetailModalOverlay) orderDetailModalOverlay.classList.remove("open");
  });
}

/* Policy Modal */
const policyModalOverlay = document.getElementById("policyModalOverlay");
const policyModalBody = document.getElementById("policyModalBody");
const closePolicyModalBtn = document.getElementById("closePolicyModalBtn");

function openPolicyModal(key) {
  const policy = POLICIES[key];
  if (!policy || !policyModalOverlay || !policyModalBody) return;

  policyModalBody.innerHTML = `
    <h2>${policy.title}</h2>
    ${policy.paragraphs.map((p) => `<p>${p}</p>`).join("")}
  `;
  policyModalOverlay.classList.add("open");
}

if (closePolicyModalBtn) {
  closePolicyModalBtn.addEventListener("click", () => policyModalOverlay.classList.remove("open"));
}

if (policyModalOverlay) {
  policyModalOverlay.addEventListener("click", (e) => {
    if (e.target === policyModalOverlay) policyModalOverlay.classList.remove("open");
  });
}

/* Back to Top */
const backToTopBtn = document.getElementById("backToTopBtn");
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("visible", window.scrollY > 350);
  });
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* Init */
document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
  btn.classList.toggle("active", btn.dataset.category === selectedCategory);
});
updateWishlistUI();
renderProducts();
saveAndUpdateCart();
renderSlider();
renderOrdersUI();
