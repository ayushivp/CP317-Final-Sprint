let products = copyDefaultProducts(); // starting catalogue: products-data.js
const PRODUCTS_KEY = "espresso-edit-products";

// Load the products saved by the admin page
const savedProducts = localStorage.getItem(PRODUCTS_KEY);

if (savedProducts !== null) {
  try {
    products = JSON.parse(savedProducts);
  } catch (error) {
    console.error("Could not load saved products:", error);
  }
} else {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

const STORAGE_KEY = "espresso-edit-cart";

function getCart() {
  const savedItems = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  return new window.Cart(savedItems);
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart.getItems()));
}

// Admin-entered text is escaped before it goes into the page (prevents HTML/script injection)
function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function formatProductPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function renderProducts(filteredProducts = products) {
  const productGrid = document.getElementById("product-grid");
  const productCount = document.getElementById("product-count");
  const noResults = document.getElementById("no-results");

  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (productCount) {
    productCount.textContent = `${filteredProducts.length} PRODUCTS`;
  }

  if (noResults) {
    noResults.style.display = filteredProducts.length === 0 ? "block" : "none";
  }

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-image product-card-link">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
        <span class="product-tag">${escapeHtml(product.tag)}</span>
      </a>

      <div class="product-information">
        <p class="product-category">${escapeHtml(product.categoryLabel)}</p>
        <h3 class="product-name">
          <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a>
        </h3>
        <p class="product-price">${formatProductPrice(product.priceCents)}</p>
        <button class="add-to-cart" type="button">
          ADD TO CART
        </button>
      </div>
    `;

    const addButton = card.querySelector(".add-to-cart");

    // ADMIN-02: show out-of-stock products and disable their button
    if (window.Inventory && Inventory.stockOf(product) === 0) {
      addButton.disabled = true;
      addButton.textContent = "OUT OF STOCK";
      card.classList.add("out-of-stock");
    }

    addButton.addEventListener("click", () => {
      addProductToCart(product, addButton);
    });

    productGrid.appendChild(card);
  });
}

function addProductToCart(product, button) {
  const cart = getCart();

  // ADMIN-02: don't let the cart go over the stock level
  if (window.Inventory && Inventory.availableToAdd(product, cart.getItems()) === 0) {
    const originalLabel = button.textContent;
    button.textContent = "NO MORE IN STOCK";
    setTimeout(() => { button.textContent = originalLabel; }, 1500);
    return;
  }

  cart.addItem({
    id: product.id,
    name: product.name,
    priceCents: product.priceCents,
    image: product.image,
    categoryLabel: product.categoryLabel
  });

  saveCart(cart);
  updateHeaderCartCount();

  const originalText = button.textContent;
  button.textContent = "ADDED ✓";

  setTimeout(() => {
    button.textContent = originalText;
  }, 1200);
}

function updateHeaderCartCount() {
  const countElement = document.getElementById("header-cart-count");

  if (!countElement) return;

  const cart = getCart();
  countElement.textContent = cart.getItemCount();
}

function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-button");
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("product-sort");

  let activeCategory = "all";

  // Filter by category + search, then sort (catalog.js)
  function applyFilters() {
    const searchTerm = searchInput ? searchInput.value : "";
    const sortMode = sortSelect ? sortSelect.value : "default";
    const filtered = Catalog.filterProducts(products, activeCategory, searchTerm);
    renderProducts(Catalog.sortProducts(filtered, sortMode));
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "all";

      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", applyFilters);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!window.Cart) {
    console.error("Cart.js did not load. Check the script path in index.html.");
    return;
  }

  renderProducts();
  setupFilters();
  updateHeaderCartCount();
});
