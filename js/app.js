/* ========================================
   PIANO IN THE SKY — MERCH STORE
   app.js
   ======================================== */

// ---------- PRODUCT DATA ----------
const products = [
  {
    id: 1,
    name: "Signature Cloud Hoodie",
    price: 89.99,
    category: "apparel",
    badge: "Best Seller",
    image: "MERCH/3.png",
  },
  {
    id: 2,
    name: "Piano in the Sky Tumbler",
    price: 34.99,
    category: "accessories",
    badge: "New",
    image: "MERCH/4.png",
  },
  {
    id: 3,
    name: "Sky Sticker Pack",
    price: 12.99,
    category: "accessories",
    badge: "New",
    image: "MERCH/5.png",
  },
  {
    id: 4,
    name: "Cloud Nine Tote Bag",
    price: 24.99,
    category: "accessories",
    badge: "",
    image: "MERCH/6.png",
  },
  {
    id: 5,
    name: "Piano in the Sky Digipak",
    price: 19.99,
    category: "accessories",
    badge: "New",
    image: "MERCH/7.png",
  },
];

// ---------- CART STATE ----------
let cart = [];

// ---------- DOM ELEMENTS ----------
const productGrid = document.getElementById("productGrid");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartFooter = document.getElementById("cartFooter");
const navCartBtn = document.getElementById("navCartBtn");
const cartClose = document.getElementById("cartClose");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");
const heroParticles = document.getElementById("heroParticles");
const filterBtns = document.querySelectorAll(".filter-btn");
const newsletterForm = document.getElementById("newsletterForm");
const contactForm = document.getElementById("contactForm");
const featuredAddBtn = document.getElementById("featuredAddBtn");

// ---------- RENDER PRODUCTS ----------
function renderProducts(filter = "all") {
  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.category === filter);

  productGrid.innerHTML = filtered
    .map(
      (p) => `
    <div class="product-card fade-in" data-category="${p.category}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" class="product-img" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">$${p.price.toFixed(2)}</p>
        <div class="product-actions">
          <button class="btn btn-primary btn-small add-to-cart-btn" data-id="${p.id}">
            Add to Cart
          </button>
        </div>
      </div>
    </div>`
    )
    .join("");

  // Animate cards in
  requestAnimationFrame(() => {
    document.querySelectorAll(".product-card.fade-in").forEach((card, i) => {
      setTimeout(() => card.classList.add("visible"), i * 80);
    });
  });

  // Attach add-to-cart listeners
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      addToCart(id);
    });
  });
}

// ---------- FILTER ----------
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

// ---------- CART FUNCTIONS ----------
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCart();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>`;
    cartFooter.style.display = "none";
  } else {
    cartFooter.style.display = "block";
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    cartItems.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-icon"><img src="${item.image}" alt="${item.name}" class="cart-item-img" /></div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" title="Remove">&times;</button>
      </div>`
      )
      .join("");

    // Qty buttons
    cartItems.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        changeQty(parseInt(btn.dataset.id, 10), parseInt(btn.dataset.delta, 10));
      });
    });

    // Remove buttons
    cartItems.querySelectorAll(".cart-item-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(parseInt(btn.dataset.id, 10));
      });
    });
  }
}

// ---------- CART OPEN / CLOSE ----------
function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

navCartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// ---------- CHECKOUT (DEMO) ----------
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  alert(
    "🎉 Thanks for your order! This is a demo — no payment was processed."
  );
  cart = [];
  updateCart();
  closeCart();
});

// ---------- FEATURED ADD TO CART ----------
featuredAddBtn.addEventListener("click", () => {
  addToCart(parseInt(featuredAddBtn.dataset.id, 10));
});

// ---------- MOBILE NAV ----------
navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile nav on link click
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ---------- SCROLL EFFECTS ----------
window.addEventListener("scroll", () => {
  // Sticky nav background
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Back to top button
  if (window.scrollY > 600) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- HERO PARTICLES ----------
function createParticles() {
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = 4 + Math.random() * 8 + "s";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particle.style.width = 2 + Math.random() * 4 + "px";
    particle.style.height = particle.style.width;
    heroParticles.appendChild(particle);
  }
}

// ---------- SCROLL REVEAL ----------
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

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}

// ---------- NEWSLETTER FORM ----------
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("newsletterNote");
  note.textContent = "✨ You're subscribed! Watch your inbox for updates.";
  newsletterForm.reset();
});

// ---------- CONTACT FORM ----------
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("contactNote");
  note.textContent = "✨ Message sent! We'll get back to you soon.";
  contactForm.reset();
});

// ---------- FEATURED SLIDESHOW ----------
function initFeaturedSlideshow() {
  const slides = document.querySelectorAll(".featured-slideshow .slide");
  if (slides.length === 0) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 2000);
}

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCart();
  createParticles();
  initScrollReveal();
  initFeaturedSlideshow();
});
