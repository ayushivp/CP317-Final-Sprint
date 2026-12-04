
const PRODUCTS_KEY = "espresso-edit-products";
const STORAGE_KEY = "espresso-edit-cart";

const defaultProducts = [
  {
    id: "espresso-machine-1",
    name: "Espresso Machine No. 01",
    categoryLabel: "ESPRESSO MACHINE",
    priceCents: 24999,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=85",
    tag: "THE FIRST EDIT"
  },
  {
    id: "espresso-machine-2",
    name: "Espresso Machine No. 02",
    categoryLabel: "ESPRESSO MACHINE",
    priceCents: 15999,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    tag: "THE SECOND EDIT"
  }
];

function getProducts() {
  try {
    const savedProducts = localStorage.getItem(PRODUCTS_KEY);

    return savedProducts
      ? JSON.parse(savedProducts)
      : defaultProducts;

  } catch (error) {
    console.error("Could not load products:", error);
    return defaultProducts;
  }
}

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function loadProduct() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  const products = getProducts();
  const product = products.find(item => item.id === productId);

  const container = document.getElementById("product-detail");

  if (!product) {
    container.innerHTML = `
      <p>Sorry, this product could not be found.</p>
      <a href="index.html#collection">BACK TO SHOP</a>
    `;
    return;
  }

  container.innerHTML = `
    <div class="product-detail-layout">

      <div class="product-gallery">

        <div class="product-main-image">
          <img
            id="main-product-image"
            src="${product.image}"
            alt="${product.name}"
          >

          <span class="product-zoom-hint">⌕ ZOOM</span>
        </div>

      </div>

      <div class="product-detail-information">

        ${product.tag ? `
          <p class="product-detail-tag">${product.tag}</p>
        ` : ""}

        <p class="eyebrow">
          ${product.categoryLabel || "THE ESPRESSO EDIT"}
        </p>

        <h1>${product.name}</h1>

        <p class="product-detail-price">
          ${formatPrice(product.priceCents)}
        </p>

        <p class="product-detail-description">
          ${product.description || "Discover the details behind this edition."}
        </p>

        <div class="product-detail-actions">
          <button class="product-detail-add" type="button">
            ADD TO CART
          </button>
        </div>

      </div>

    </div>

    <section class="product-extra-details">

      <h2>PRODUCT DETAILS</h2>

      ${product.features?.length ? `
        <details>
          <summary>PRODUCT FEATURES</summary>

          <ul>
            ${product.features.map(feature => `
              <li>${feature}</li>
            `).join("")}
          </ul>
        </details>
      ` : ""}

      ${product.materials ? `
        <details>
          <summary>MATERIALS</summary>
          <p>${product.materials}</p>
        </details>
      ` : ""}

      ${product.dimensions ? `
        <details>
          <summary>DIMENSIONS</summary>
          <p>${product.dimensions}</p>
        </details>
      ` : ""}

      ${product.inBox?.length ? `
        <details>
          <summary>WHAT'S INCLUDED</summary>

          <ul>
            ${product.inBox.map(item => `
              <li>${item}</li>
            `).join("")}
          </ul>
        </details>
      ` : ""}

      ${product.warranty ? `
        <details>
          <summary>WARRANTY INFORMATION</summary>
          <p>${product.warranty}</p>
        </details>
      ` : ""}

    </section>
  `;

  // Enable product image zoom
  enableProductZoom();

  // Add product to cart
  const addButton = container.querySelector(".product-detail-add");

  addButton.addEventListener("click", () => {
    if (!window.Cart) {
      alert("Cart could not be loaded.");
      return;
    }

    const cartItems = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const cart = new window.Cart(cartItems);

    cart.addItem({
      id: product.id,
      name: product.name,
      priceCents: product.priceCents,
      image: product.image,
      categoryLabel: product.categoryLabel
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cart.getItems())
    );

    addButton.textContent = "ADDED ✓";

    const count = document.getElementById("header-cart-count");

    if (count) {
      count.textContent = cart.getItemCount();
    }
  });
}

// PRODUCT IMAGE ZOOM
function enableProductZoom() {
  const imageContainer = document.querySelector(".product-main-image");
  const image = document.getElementById("main-product-image");

  if (!imageContainer || !image) return;

  imageContainer.addEventListener("mousemove", (event) => {
    const rect = imageContainer.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    image.style.transformOrigin = `${x}% ${y}%`;
    image.style.transform = "scale(2)";
  });

  imageContainer.addEventListener("mouseleave", () => {
    image.style.transform = "scale(1)";
    image.style.transformOrigin = "center";
  });
}

// LOAD PRODUCT PAGE
document.addEventListener("DOMContentLoaded", loadProduct);
