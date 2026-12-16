const WHATSAPP_NUMBER = "917307663754";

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
let cart = JSON.parse(localStorage.getItem("furniro_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("furniro_wish")) || [];
let currentSlide = 0;

const productsGrid = document.getElementById("productsGrid");
const showMoreBtn = document.getElementById("showMoreBtn");
const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartItemsEl = document.getElementById("cartItems");
const wishlistItemsEl = document.getElementById("wishlistItems");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const toastEl = document.getElementById("toast");

function formatINR(num) {
  return "₹" + Number(num || 0).toLocaleString("en-IN");
}

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2200);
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
            <div class="product-prices">
              <span class="price-now">${formatINR(item.price)}</span>
              ${item.oldPrice ? `<span class="price-old">${formatINR(item.oldPrice)}</span>` : ""}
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

function addToCart(id, qtyToAdd = 1) {
  const product = products.find((p) => p.id === id);
  if (!product) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    cart.push({ ...product, qty: qtyToAdd });
  }
  saveAndUpdateCart();
  showToast(`${qtyToAdd} × ${product.name} added to cart`);
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  saveAndUpdateCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveAndUpdateCart();
}

function saveAndUpdateCart() {
  localStorage.setItem("furniro_cart", JSON.stringify(cart));
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartCount) cartCount.textContent = totalQty;
  if (cartSubtotalEl) cartSubtotalEl.textContent = formatINR(subtotal);

  if (!cartItemsEl) return;
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#898989;">Your cart is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="drawer-item-info">
          <h4>${item.name}</h4>
          <p>${formatINR(item.price)} each</p>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `
    )
    .join("");
}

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
  addToCart(id, 1);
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
      <p class="modal-desc">
        ${item.subtitle}. Built with kiln-dried hardwood framing and a 2-year structural warranty.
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
  addToCart(id, modalQty);
  if (productModalOverlay) productModalOverlay.classList.remove("open");
  showToast(`Added with ${selectedFinish} finish`);
}

const closeModalBtn = document.getElementById("closeModalBtn");
if (closeModalBtn) {
  closeModalBtn.addEventListener("click", () => {
    productModalOverlay.classList.remove("open");
  });
}

if (productModalOverlay) {
  productModalOverlay.addEventListener("click", (e) => {
    if (e.target === productModalOverlay) {
      productModalOverlay.classList.remove("open");
    }
  });
}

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

const ordersDrawer = document.getElementById("ordersDrawer");
const ordersListEl = document.getElementById("ordersList");
const orderCountEl = document.getElementById("orderCount");
const orderDetailModalOverlay = document.getElementById("orderDetailModalOverlay");
const orderDetailBody = document.getElementById("orderDetailBody");
const closeOrderDetailBtn = document.getElementById("closeOrderDetailBtn");

let orders = JSON.parse(localStorage.getItem("furniro_orders")) || [];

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
if (ordersCloseBtn) {
  ordersCloseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeAllDrawers();
  });
}

if (drawerOverlay) drawerOverlay.addEventListener("click", closeAllDrawers);

const whatsappCheckoutBtn = document.getElementById("whatsappCheckoutBtn");
if (whatsappCheckoutBtn) {
  whatsappCheckoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }

    let message = "Hello Furniro, I want to order:\n\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.qty} × ${formatINR(item.price)}) = ${formatINR(item.qty * item.price)}\n`;
    });
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    message += `\nTotal: ${formatINR(subtotal)}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
}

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

const contactPageForm = document.getElementById("contactPageForm");
if (contactPageForm) {
  contactPageForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Message sent! We will get back to you soon.");
    e.target.reset();
  });
}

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
        `<div class="checkout-summary-row"><span>${item.name} × ${item.qty}</span><strong>${formatINR(
          item.price * item.qty
        )}</strong></div>`
    )
    .join("");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  checkoutSummary.innerHTML = `${rows}<div class="checkout-summary-total"><span>Total Payable</span><span>${formatINR(
    subtotal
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
  closeCheckoutModalBtn.addEventListener("click", () => {
    checkoutModalOverlay.classList.remove("open");
  });
}

if (checkoutModalOverlay) {
  checkoutModalOverlay.addEventListener("click", (e) => {
    if (e.target === checkoutModalOverlay) {
      checkoutModalOverlay.classList.remove("open");
    }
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

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsSummary = cart.map((item) => `${item.name} (${item.qty})`).join(", ");
    const itemsCopy = cart.map((item) => ({
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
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
      itemsSummary,
      items: itemsCopy,
      delivery: { name, phone, city, pincode, address },
      total
    };

    orders.unshift(newOrder);
    localStorage.setItem("furniro_orders", JSON.stringify(orders));
    renderOrdersUI();

    checkoutModalOverlay.classList.remove("open");
    checkoutForm.reset();
    showToast(`Order confirmed for ${name} (${selectedPaymentMethod})!`);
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
      message += `${index + 1}. ${item.name} (${item.qty} × ${formatINR(item.price)}) = ${formatINR(
        item.qty * item.price
      )}\n`;
    });
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    message += `\nTotal: ${formatINR(subtotal)}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
}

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
          <span class="order-status">${ord.status}</span>
        </div>
        <div class="order-badges">
          <span class="order-pay-badge">Payment: ${ord.payment}</span>
          <span class="order-pay-badge">${ord.date}</span>
        </div>
        <p class="order-items-text">${ord.itemsSummary}</p>
        <div class="order-footer-row">
          <span class="order-total-val">${formatINR(ord.total)}</span>
          <button class="btn btn-primary btn-sm" onclick="openOrderDetails('${ord.id}')">View Details</button>
        </div>
      </div>
    `
    )
    .join("");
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
          <p>${item.subtitle} • Qty: ${item.qty}</p>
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
      <p class="od-sub">Placed on ${ord.date} • Status: <strong style="color:var(--badge-green);">${ord.status}</strong></p>
    </div>

    <div class="od-items-list">
      ${itemsHtml || `<p class="order-items-text">${ord.itemsSummary}</p>`}
    </div>

    <div class="od-info-grid">
      <div class="od-info-box">
        <h4>Payment Mode</h4>
        <p><strong>${ord.payment}</strong></p>
        <p style="color:#666; margin-top:4px;">Order Total: ${formatINR(ord.total)}</p>
      </div>
      <div class="od-info-box">
        <h4>Delivery Address</h4>
        <p><strong>${addr.name || ord.customer}</strong></p>
        ${addr.phone ? `<p>Phone: ${addr.phone}</p>` : ""}
        ${addr.address ? `<p>${addr.address}${addr.city ? ", " + addr.city : ""}${addr.pincode ? " - " + addr.pincode : ""}</p>` : ""}
      </div>
    </div>

    <div class="od-grand-total">
      <span>Total Amount</span>
      <span>${formatINR(ord.total)}</span>
    </div>
  `;

  orderDetailModalOverlay.classList.add("open");
}

if (closeOrderDetailBtn) {
  closeOrderDetailBtn.addEventListener("click", () => {
    orderDetailModalOverlay.classList.remove("open");
  });
}

if (orderDetailModalOverlay) {
  orderDetailModalOverlay.addEventListener("click", (e) => {
    if (e.target === orderDetailModalOverlay) {
      orderDetailModalOverlay.classList.remove("open");
    }
  });
}

document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
  btn.classList.toggle("active", btn.dataset.category === selectedCategory);
});
updateWishlistUI();
renderProducts();
saveAndUpdateCart();
renderSlider();
renderOrdersUI();