const products = [
  {
    id: 1,
    title: "Wireless Noise-Cancelling Headphones",
    price: 89.99,
    oldPrice: 129.99,
    rating: 4.8,
    reviews: 2341,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    badge: "Best Seller"
  },
  {
    id: 2,
    title: "Premium Cotton Crew Neck T-Shirt",
    price: 24.99,
    oldPrice: 39.99,
    rating: 4.6,
    reviews: 1823,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 3,
    title: "Smart Home Security Camera 4K",
    price: 59.99,
    oldPrice: 89.99,
    rating: 4.7,
    reviews: 987,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=400&fit=crop",
    badge: "Sale"
  },
  {
    id: 4,
    title: "Minimalist Ceramic Table Lamp",
    price: 44.99,
    oldPrice: null,
    rating: 4.5,
    reviews: 654,
    category: "home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 5,
    title: "Ultra-Slim Portable Power Bank 20000mAh",
    price: 34.99,
    oldPrice: 49.99,
    rating: 4.9,
    reviews: 3456,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9c1c55?w=400&h=400&fit=crop",
    badge: "Top Rated"
  },
  {
    id: 6,
    title: "Classic Leather Crossbody Bag",
    price: 69.99,
    oldPrice: 99.99,
    rating: 4.7,
    reviews: 1245,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 7,
    title: "Smart Fitness Tracker with Heart Rate",
    price: 49.99,
    oldPrice: 79.99,
    rating: 4.6,
    reviews: 2100,
    category: "sports",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
    badge: "Popular"
  },
  {
    id: 8,
    title: "The Art of Modern Design — Hardcover",
    price: 29.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 876,
    category: "books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 9,
    title: "Mechanical Gaming Keyboard RGB",
    price: 74.99,
    oldPrice: 109.99,
    rating: 4.7,
    reviews: 1567,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
    badge: "Deal"
  },
  {
    id: 10,
    title: "Stainless Steel Insulated Water Bottle",
    price: 19.99,
    oldPrice: 29.99,
    rating: 4.5,
    reviews: 4321,
    category: "sports",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 11,
    title: "Wireless Charging Pad — Fast Charge",
    price: 22.99,
    oldPrice: 34.99,
    rating: 4.4,
    reviews: 1890,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 12,
    title: "Scandinavian Throw Pillow Set of 2",
    price: 32.99,
    oldPrice: 44.99,
    rating: 4.6,
    reviews: 765,
    category: "home",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 13,
    title: "Polarized Aviator Sunglasses",
    price: 39.99,
    oldPrice: 59.99,
    rating: 4.5,
    reviews: 2345,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 14,
    title: "Bluetooth Portable Speaker — Waterproof",
    price: 44.99,
    oldPrice: 64.99,
    rating: 4.8,
    reviews: 3210,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    badge: "Best Seller"
  },
  {
    id: 15,
    title: "Yoga Mat — Non-Slip Premium Quality",
    price: 27.99,
    oldPrice: null,
    rating: 4.7,
    reviews: 1432,
    category: "sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 16,
    title: "Smart LED Desk Lamp with USB Port",
    price: 36.99,
    oldPrice: 54.99,
    rating: 4.6,
    reviews: 987,
    category: "gadgets",
    image: "https://images.unsplash.com/photo-1534073828943-f801091a7d78?w=400&h=400&fit=crop",
    badge: "Sale"
  }
];

let cart = JSON.parse(localStorage.getItem("quickkart_cart")) || [];
let activeCategory = "all";
let searchQuery = "";

function init() {
  renderProducts();
  updateCartUI();
  setupScrollEffects();
  setupFadeInObserver();
  setupParticles();
  setupButtonRipple();
  setupSearchInput();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const noResults = document.getElementById("noResults");
  const countEl = document.getElementById("productCount");

  let filtered = products;

  if (activeCategory !== "all") {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="product-card fade-in" data-category="${p.category}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="product-wishlist" aria-label="Add to wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <h3 class="product-title">${p.title}</h3>
        <div class="product-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span class="rating-count">(${formatNumber(p.reviews)})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">$${p.price.toFixed(2)}</span>
            ${p.oldPrice ? `<span class="product-price-old">$${p.oldPrice.toFixed(2)}</span>` : ""}
          </div>
          <button class="add-to-cart-btn" onclick="addToCart(${p.id}, this)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".product-card.fade-in").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 60);
    });
  });
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function formatNumber(num) {
  if (num >= 1000) return (num / 1000).toFixed(1) + "k";
  return num.toString();
}

function addToCart(productId, btnEl) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();

  if (btnEl) {
    btnEl.classList.add("added");
    btnEl.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      Added
    `;
    setTimeout(() => {
      btnEl.classList.remove("added");
      btnEl.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Add
      `;
    }, 1500);
  }

  showToast(`${product.title} added to cart`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateQuantity(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
  renderCartItems();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast("Cart cleared");
}

function saveCart() {
  localStorage.setItem("quickkart_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.textContent = totalItems;

  if (totalItems > 0) {
    countEl.classList.add("visible");
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    countEl.classList.add("bump");
  } else {
    countEl.classList.remove("visible");
  }
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");
  const emptyEl = document.getElementById("cartEmpty");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty" id="cartEmpty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"></path>
        </svg>
        <h4>Your cart is empty</h4>
        <p>Add some products to get started!</p>
        <button class="btn btn-primary" onclick="toggleCart()">Browse Products</button>
      </div>
    `;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";

  const itemsHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        <div class="cart-item-actions">
          <div class="quantity-control">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  container.innerHTML = itemsHTML;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  document.getElementById("cartSubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;
}

function toggleCart() {
  const panel = document.getElementById("cartPanel");
  const overlay = document.getElementById("cartOverlay");
  const isOpen = panel.classList.contains("open");

  if (isOpen) {
    panel.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  } else {
    renderCartItems();
    panel.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function filterByCategory(category) {
  activeCategory = category;

  document.querySelectorAll(".category-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === category);
  });

  renderProducts();
}

function filterProducts() {
  searchQuery = document.getElementById("searchInput").value.trim();
  renderProducts();
}

function setupSearchInput() {
  const input = document.getElementById("searchInput");
  let debounce;
  input.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      searchQuery = input.value.trim();
      renderProducts();
    }, 300);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      clearTimeout(debounce);
      searchQuery = input.value.trim();
      renderProducts();
    }
  });
}

function setupScrollEffects() {
  const navbar = document.getElementById("navbar");
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });
}

function setupFadeInObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}

function setupParticles() {
  const container = document.getElementById("heroParticles");
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particle.style.animationDuration = 4 + Math.random() * 4 + "s";
    particle.style.width = 2 + Math.random() * 4 + "px";
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

function setupButtonRipple() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty("--x", ((e.clientX - rect.left) / rect.width) * 100 + "%");
      btn.style.setProperty("--y", ((e.clientY - rect.top) / rect.height) * 100 + "%");
    });
  });
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span class="toast-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
    <span class="toast-message">${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 3000);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLoginModal() {
  document.getElementById("loginModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("open");
  document.body.style.overflow = "";
}

function handleLogin(e) {
  e.preventDefault();
  closeLoginModal();
  showToast("Welcome back! You're now signed in.");
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const input = e.target.querySelector("input");
  showToast("Subscribed! Check your inbox for a welcome email.");
  input.value = "";
}

function checkout() {
  showToast("Checkout coming soon! Thanks for shopping with QuickKart.");
}

document.addEventListener("DOMContentLoaded", init);
