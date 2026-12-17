
/* =========================
   RE:USE - JavaScript
========================= */

// Demo products
const defaultProducts = [
  {
    id: 1,
    name: "Programming Book",
    category: "Books",
    deal: "Exchange",
    price: 0,
    description: "A useful programming book in good condition.",
    owner: "Alex"
  },
  {
    id: 2,
    name: "Vintage Jacket",
    category: "Fashion",
    deal: "Sale",
    price: 300,
    description: "A stylish jacket, gently used.",
    owner: "Amy"
  },
  {
    id: 3,
    name: "Wireless Mouse",
    category: "Electronics",
    deal: "Exchange",
    price: 0,
    description: "Works perfectly. Looking for a keyboard.",
    owner: "John"
  },
  {
    id: 4,
    name: "Desk Lamp",
    category: "Lifestyle",
    deal: "Sale",
    price: 150,
    description: "A simple desk lamp for studying.",
    owner: "Kevin"
  },
  {
    id: 5,
    name: "English Dictionary",
    category: "Books",
    deal: "Sale",
    price: 100,
    description: "A second-hand English dictionary.",
    owner: "Mary"
  },
  {
    id: 6,
    name: "Backpack",
    category: "Fashion",
    deal: "Exchange",
    price: 0,
    description: "Good condition backpack.",
    owner: "Chris"
  }
];

// Load saved products
let products = JSON.parse(
  localStorage.getItem("reuseProducts") || "null"
);

if (!Array.isArray(products)) {
  products = defaultProducts;
  saveProducts();
}

// Save products
function saveProducts() {
  localStorage.setItem(
    "reuseProducts",
    JSON.stringify(products)
  );
}

// Load saved user
let currentUser = JSON.parse(
  localStorage.getItem("reuseCurrentUser") || "null"
);

let authMode = "register";

// Saved favorites
let favorites = JSON.parse(
  localStorage.getItem("reuseFavorites") || "[]"
);

// =========================
// Display Products
// =========================

function displayProducts(items = products) {
  const productList = document.getElementById("product-list");
  const noResults = document.getElementById("no-results");

  if (!productList) return;

  productList.innerHTML = "";

  if (items.length === 0) {
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + product.category;

    const deal = document.createElement("p");
    deal.textContent = "Type: " + product.deal;

    const price = document.createElement("p");
    price.textContent = product.deal === "Sale"
      ? "Price: NT$ " + Number(product.price || 0)
      : "Exchange Only";

    const description = document.createElement("p");
    description.textContent = product.description || "";

    const owner = document.createElement("p");
    owner.textContent = "Posted by: " + (product.owner || "User");

    const favoriteButton = document.createElement("button");
    const isFavorite = favorites.includes(product.id);

    favoriteButton.textContent = isFavorite
      ? "♥ Saved"
      : "♡ Favorite";

    favoriteButton.addEventListener("click", () => {
      toggleFavorite(product.id);
    });

    const contactButton = document.createElement("button");
    contactButton.textContent = "Contact / Exchange";
    contactButton.addEventListener("click", () => {
      contactOwner(product);
    });

    card.append(
      title,
      category,
      deal,
      price,
      description,
      owner,
      favoriteButton,
      contactButton
    );

    productList.appendChild(card);
  });
}

// =========================
// Search and Filter
// =========================

function filterProducts() {
  const keyword = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();

  const category = document.getElementById("type-filter").value;
  const deal = document.getElementById("deal-filter").value;

  const filtered = products.filter(product => {
    const matchesKeyword =
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword) ||
      (product.description || "").toLowerCase().includes(keyword);

    const matchesCategory =
      category === "all" || product.category === category;

    const matchesDeal =
      deal === "all" || product.deal === deal;

    return matchesKeyword && matchesCategory && matchesDeal;
  });

  displayProducts(filtered);
}

// =========================
// Login / Register
// =========================

function openAuth() {
  const dialog = document.getElementById("auth-dialog");
  setAuthMode("register");
  dialog.showModal();
}

function setAuthMode(mode) {
  authMode = mode;

  const isRegister = mode === "register";

  document.getElementById("auth-title").textContent =
    isRegister ? "Create an Account" : "Welcome Back";

  document.getElementById("name-field").hidden = !isRegister;

  document.getElementById("auth-name").required = isRegister;

  document.getElementById("auth-submit").textContent =
    isRegister ? "Register" : "Login";

  document.getElementById("auth-message").textContent = "";
}

document.getElementById("auth-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("auth-name").value.trim();
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const password = document.getElementById("auth-password").value;

  let users = JSON.parse(
    localStorage.getItem("reuseUsers") || "[]"
  );

  if (authMode === "register") {
    if (!name) {
      showAuthMessage("Please enter your name.");
      return;
    }

    const exists = users.some(user => user.email === email);

    if (exists) {
      showAuthMessage("This email is already registered.");
      return;
    }

    // Demo only: never store real passwords this way.
    users.push({ name, email, password });

    localStorage.setItem("reuseUsers", JSON.stringify(users));

    showAuthMessage("Registration successful! Please login.");

    setAuthMode("login");
    document.getElementById("auth-email").value = email;

  } else {
    const user = users.find(
      user => user.email === email &&
              user.password === password
    );

    if (!user) {
      showAuthMessage("Incorrect email or password.");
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
    alert("Welcome, " + user.name + "!");
  }
});

function showAuthMessage(message) {
  document.getElementById("auth-message").textContent = message;
}

// =========================
// Account Display
// =========================

function updateAccountDisplay() {
  const welcome = document.getElementById("welcome-user");
  const accountButton = document.getElementById("account-button");
  const logoutButton = document.getElementById("logout-button");

  if (currentUser) {
    welcome.textContent = "Hello, " + currentUser.name + "!";
    accountButton.hidden = true;
    logoutButton.hidden = false;
  } else {
    welcome.textContent = "";
    accountButton.hidden = false;
    logoutButton.hidden = true;
  }
}

function logout() {
  currentUser = null;

  localStorage.removeItem("reuseCurrentUser");

  updateAccountDisplay();

  alert("You have logged out.");
}

// =========================
// Add New Product
// =========================

function openListing() {
  if (!currentUser) {
    alert("Please login before listing an item.");
    openAuth();
    return;
  }

  document.getElementById("listing-dialog").showModal();
}

document.getElementById("listing-form").addEventListener("submit", function(event) {
  event.preventDefault();

  if (!currentUser) {
    alert("Please login first.");
    return;
  }

  const name = document.getElementById("item-name").value.trim();
  const category = document.getElementById("item-category").value;
  const deal = document.getElementById("item-deal").value;
  const price = Number(document.getElementById("item-price").value);
  const description = document.getElementById("item-description").value.trim();

  if (!name) {
    alert("Please enter an item name.");
    return;
  }

  if (!Number.isFinite(price) || price < 0) {
    alert("Please enter a valid price.");
    return;
  }

  if (deal === "Exchange" && price !== 0) {
    alert("Exchange items should have a price of 0.");
    return;
  }

  const newProduct = {
    id: Date.now(),
    name,
    category,
    deal,
    price,
    description,
    owner: currentUser.name
  };

  products.unshift(newProduct);

  saveProducts();
  displayProducts();

  document.getElementById("listing-form").reset();
  closeDialog("listing-dialog");

  alert("Your item has been published!");
});

// =========================
// Favorite Products
// =========================

function toggleFavorite(id) {
  if (!currentUser) {
    alert("Please login to save favorites.");
    openAuth();
    return;
  }

  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  localStorage.setItem(
    "reuseFavorites",
    JSON.stringify(favorites)
  );

  filterProducts();
}

// =========================
// Contact / Exchange
// =========================

function contactOwner(product) {
  if (!currentUser) {
    alert("Please login to contact the seller.");
    openAuth();
    return;
  }

  if (product.owner === currentUser.name) {
    alert("This is your own listing.");
    return;
  }

  alert(
    "You selected: " + product.name +
    "\nOwner: " + product.owner +
    "\n\nThis is a classroom demo. Please arrange contact details separately."
  );
}

// =========================
// Close Dialog
// =========================

function closeDialog(id) {
  document.getElementById(id).close();
}

// =========================
// Initialize Website
// =========================

document.getElementById("search-input")
  .addEventListener("input", filterProducts);

document.getElementById("type-filter")
  .addEventListener("change", filterProducts);

document.getElementById("deal-filter")
  .addEventListener("change", filterProducts);

updateAccountDisplay();
displayProducts();
