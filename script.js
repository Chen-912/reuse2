
// ======================================
// RE:USE MARKETPLACE
// JavaScript
// ======================================

// Default products
const starterProducts = [
  {
    id: 1,
    name: "The Design of Everyday Things",
    category: "Books",
    deal: "Sale",
    price: 180,
    description: "A thoughtful design book in good condition.",
    owner: "Mia",
    emoji: "📚",
    date: Date.now() - 60000
  },
  {
    id: 2,
    name: "Canvas Tote Bag",
    category: "Fashion",
    deal: "Exchange",
    price: 0,
    description: "Clean and sturdy. Open to exchanging for a book.",
    owner: "Alex",
    emoji: "👜",
    date: Date.now() - 120000
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Electronics",
    deal: "Sale",
    price: 450,
    description: "Works well, with a few signs of use.",
    owner: "Jamie",
    emoji: "🎧",
    date: Date.now() - 180000
  },
  {
    id: 4,
    name: "Ceramic Coffee Cup",
    category: "Lifestyle",
    deal: "Exchange",
    price: 0,
    description: "Handmade cup. Looking for a small plant.",
    owner: "Sam",
    emoji: "☕",
    date: Date.now() - 240000
  },
  {
    id: 5,
    name: "Classic Denim Jacket",
    category: "Fashion",
    deal: "Sale",
    price: 320,
    description: "A timeless jacket, gently used.",
    owner: "Taylor",
    emoji: "🧥",
    date: Date.now() - 300000
  },
  {
    id: 6,
    name: "Desk Plant",
    category: "Lifestyle",
    deal: "Sale",
    price: 120,
    description: "A little green friend for your study desk.",
    owner: "Chris",
    emoji: "🪴",
    date: Date.now() - 360000
  }
];

// ======================================
// DATA
// ======================================

const $ = id => document.getElementById(id);

let products = JSON.parse(
  localStorage.getItem("reuseProducts") || "null"
);

if (!Array.isArray(products) || products.length === 0) {
  products = starterProducts;
}

let currentUser = JSON.parse(
  localStorage.getItem("reuseCurrentUser") || "null"
);

let favorites = JSON.parse(
  localStorage.getItem("reuseFavorites") || "[]"
);

let authMode = "register";

// ======================================
// SAVE DATA
// ======================================

function saveProducts() {
  localStorage.setItem(
    "reuseProducts",
    JSON.stringify(products)
  );
}

// ======================================
// PRODUCT DISPLAY
// ======================================

function categoryClass(category) {
  const classes = {
    Books: "visual-books",
    Fashion: "visual-fashion",
    Electronics: "visual-electronics",
    Lifestyle: "visual-lifestyle"
  };

  return classes[category] || "visual-lifestyle";
}

function categoryEmoji(product) {
  if (product.emoji) {
    return product.emoji;
  }

  const emojis = {
    Books: "📚",
    Fashion: "🧥",
    Electronics: "🎧",
    Lifestyle: "☕"
  };

  return emojis[product.category] || "♻️";
}

function displayProducts(items = products) {
  const list = $("product-list");

  if (!list) return;

  list.innerHTML = "";

  $("results-count").textContent =
    `Showing ${items.length} ${items.length === 1 ? "item" : "items"}`;

  $("no-results").hidden = items.length !== 0;

  items.forEach(product => {

    const card = document.createElement("article");
    card.className = "product-card";

    // Product image area
    const visual = document.createElement("div");

    visual.className =
      `product-visual ${categoryClass(product.category)}`;

    const emoji = document.createElement("span");
    emoji.textContent = categoryEmoji(product);

    visual.appendChild(emoji);

    // Exchange or sale label
    const tag = document.createElement("span");
    tag.className = "deal-tag";

    tag.textContent =
      product.deal === "Sale" ? "FOR SALE" : "EXCHANGE";

    visual.appendChild(tag);

    // Favorite button
    const favorite = document.createElement("button");

    favorite.className =
      "favorite-btn" +
      (favorites.includes(product.id) ? " active" : "");

    favorite.textContent =
      favorites.includes(product.id) ? "♥" : "♡";

    favorite.title = "Save to favorites";

    favorite.addEventListener("click", () => {
      toggleFavorite(product.id);
    });

    visual.appendChild(favorite);

    // Product information
    const info = document.createElement("div");
    info.className = "product-info";

    const top = document.createElement("div");
    top.className = "product-topline";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const price = document.createElement("span");
    price.className = "product-price";

    price.textContent =
      product.deal === "Sale"
        ? `NT$ ${Number(product.price || 0).toLocaleString()}`
        : "Exchange";

    top.append(category, price);

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";

    description.textContent =
      product.description || "A pre-loved item looking for a new home.";

    const meta = document.createElement("div");
    meta.className = "product-meta";

    const owner = document.createElement("span");
    owner.className = "product-owner";
    owner.textContent = `By ${product.owner || "Community member"}`;

    const date = document.createElement("span");
    date.textContent = "Pre-loved ♻";

    meta.append(owner, date);

    // Contact button
    const contact = document.createElement("button");
    contact.className = "contact-btn";

    contact.textContent =
      product.deal === "Exchange"
        ? "I'm interested in exchanging"
        : "I'm interested";

    contact.addEventListener("click", () => {
      contactOwner(product);
    });

    info.append(
      top,
      title,
      description,
      meta,
      contact
    );

    card.append(visual, info);

    list.appendChild(card);
  });
}

// ======================================
// SEARCH AND FILTER
// ======================================

function filterProducts() {

  const keyword =
    $("search-input").value.trim().toLowerCase();

  const category =
    $("type-filter").value;

  const deal =
    $("deal-filter").value;

  const sort =
    $("sort-filter").value;

  let filtered = products.filter(product => {

    const text =
      `${product.name} ${product.category} ${product.description || ""}`
      .toLowerCase();

    const matchesKeyword = text.includes(keyword);

    const matchesCategory =
      category === "all" || product.category === category;

    const matchesDeal =
      deal === "all" || product.deal === deal;

    return (
      matchesKeyword &&
      matchesCategory &&
      matchesDeal
    );
  });

  // Sorting
  if (sort === "price-low") {

    filtered.sort(
      (a, b) => (a.price || 0) - (b.price || 0)
    );

  } else if (sort === "price-high") {

    filtered.sort(
      (a, b) => (b.price || 0) - (a.price || 0)
    );

  } else {

    filtered.sort(
      (a, b) => (b.date || b.id) - (a.date || a.id)
    );
  }

  displayProducts(filtered);
}

// ======================================
// LOGIN AND REGISTER
// ======================================

function updateAccountDisplay() {

  $("welcome-user").textContent =
    currentUser ? `Hi, ${currentUser.name}` : "";

  $("account-button").hidden = !!currentUser;

  $("logout-button").hidden = !currentUser;
}

function openAuth() {

  setAuthMode("register");

  $("auth-dialog").showModal();
}

function setAuthMode(mode) {

  authMode = mode;

  const isRegister = mode === "register";

  $("auth-title").textContent =
    isRegister ? "Create your account" : "Welcome back";

  $("name-field").hidden = !isRegister;

  $("auth-name").required = isRegister;

  $("auth-submit").textContent =
    isRegister ? "Create account" : "Log in";

  $("register-tab").classList.toggle(
    "selected",
    isRegister
  );

  $("login-tab").classList.toggle(
    "selected",
    !isRegister
  );

  $("auth-message").textContent = "";
}

// Register and login form
$("auth-form").addEventListener("submit", event => {

  event.preventDefault();

  const name =
    $("auth-name").value.trim();

  const email =
    $("auth-email").value.trim().toLowerCase();

  const password =
    $("auth-password").value;

  let users = JSON.parse(
    localStorage.getItem("reuseUsers") || "[]"
  );

  if (authMode === "register") {

    if (!name) {
      $("auth-message").textContent =
        "Please enter your name.";
      return;
    }

    if (users.some(user => user.email === email)) {

      $("auth-message").textContent =
        "This email is already registered. Please log in.";

      return;
    }

    // Demo account only
    users.push({
      name: name,
      email: email,
      password: password
    });

    localStorage.setItem(
      "reuseUsers",
      JSON.stringify(users)
    );

    $("auth-message").textContent =
      "Account created! You can now log in.";

    setAuthMode("login");

    $("auth-email").value = email;

  } else {

    const user = users.find(
      user =>
        user.email === email &&
        user.password === password
    );

    if (!user) {

      $("auth-message").textContent =
        "Email or password is incorrect.";

      return;
    }

    currentUser = {
      name: user.name,
      email: user.email
    };

    localStorage.setItem(
      "reuseCurrentUser",
      JSON.stringify(currentUser)
    );

    updateAccountDisplay();

    closeDialog("auth-dialog");
  }
});

// Logout
function logout() {

  currentUser = null;

  localStorage.removeItem("reuseCurrentUser");

  updateAccountDisplay();
}

// ======================================
// ADD NEW PRODUCT
// ======================================

function openListing() {

  if (!currentUser) {

    alert("Please log in before listing an item.");

    openAuth();

    return;
  }

  $("listing-dialog").showModal();
}

$("listing-form").addEventListener("submit", event => {

  event.preventDefault();

  if (!currentUser) return;

  const name =
    $("item-name").value.trim();

  const category =
    $("item-category").value;

  const deal =
    $("item-deal").value;

  const price =
    Number($("item-price").value);

  const description =
    $("item-description").value.trim();

  if (!name) {

    alert("Please enter an item name.");

    return;
  }

  if (
    !Number.isFinite(price) ||
    price < 0 ||
    (deal === "Exchange" && price !== 0)
  ) {

    alert(
      "Please enter a valid price. Exchange items should use 0."
    );

    return;
  }

  const emojis = {
    Books: "📚",
    Fashion: "🧥",
    Electronics: "🎧",
    Lifestyle: "☕"
  };

  const newProduct = {

    id: Date.now(),

    name: name,

    category: category,

    deal: deal,

    price: price,

    description: description,

    owner: currentUser.name,

    emoji: emojis[category],

    date: Date.now()
  };

  products.unshift(newProduct);

  saveProducts();

  $("listing-form").reset();

  closeDialog("listing-dialog");

  filterProducts();
});

// ======================================
// FAVORITE PRODUCTS
// ======================================

function toggleFavorite(id) {

  if (!currentUser) {

    alert("Please log in to save favorites.");

    openAuth();

    return;
  }

  if (favorites.includes(id)) {

    favorites = favorites.filter(
      itemId => itemId !== id
    );

  } else {

    favorites.push(id);
  }

  localStorage.setItem(
    "reuseFavorites",
    JSON.stringify(favorites)
  );

  filterProducts();
}

// ======================================
// CONTACT OWNER
// ======================================

function contactOwner(product) {

  if (!currentUser) {

    alert("Please log in to continue.");

    openAuth();

    return;
  }

  if (product.owner === currentUser.name) {

    alert("This is your own listing.");

    return;
  }

  alert(
    `You are interested in: ${product.name}\n` +
    `Owner: ${product.owner}\n\n` +
    `This is a class demo. Contact details and messaging are not connected yet.`
  );
}

// ======================================
// CLOSE DIALOG
// ======================================

function closeDialog(id) {

  $(id).close();
}

// ======================================
// EVENT LISTENERS
// ======================================

// Search
$("search-input").addEventListener(
  "input",
  filterProducts
);

// Category filter
$("type-filter").addEventListener(
  "change",
  filterProducts
);

// Exchange / Sale filter
$("deal-filter").addEventListener(
  "change",
  filterProducts
);

// Sorting
$("sort-filter").addEventListener(
  "change",
  filterProducts
);

// Category cards
document.querySelectorAll(".category-card").forEach(button => {

  button.addEventListener("click", () => {

    $("type-filter").value =
      button.dataset.category;

    filterProducts();

    $("explore").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Mobile menu
$("menu-toggle").addEventListener("click", () => {

  $("main-nav").classList.toggle("open");
});

// Close mobile menu after navigation
document.querySelectorAll("#main-nav a").forEach(link => {

  link.addEventListener("click", () => {

    $("main-nav").classList.remove("open");
  });
});

// Exchange items have no price
$("item-deal").addEventListener("change", () => {

  const isExchange =
    $("item-deal").value === "Exchange";

  $("item-price").disabled = isExchange;

  $("item-price").value =
    isExchange ? 0 : $("item-price").value;
});

// ======================================
// INITIALIZE WEBSITE
// ======================================

updateAccountDisplay();

filterProducts();
