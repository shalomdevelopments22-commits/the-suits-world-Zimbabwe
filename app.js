const products = [
  // Men's Suits & Formal Wear
  { name: "2-Piece Suits (Promo)", category: "Men's Suits", details: "Promotional stock; available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "2-Piece Plain Suits", category: "Men's Suits", details: "Available in various colors and sizes", price: 35, priceLabel: "$35.00" },
  { name: "6-Button Suits (Double-Breasted)", category: "Men's Suits", details: "Available in various colors and sizes", price: 30, priceLabel: "$30.00 – $40.00" },
  { name: "Pinstriped 6-Button Suits", category: "Men's Suits", details: "Available in various sizes", price: 50, priceLabel: "$50.00" },
  { name: "Classy 6-Button Suits", category: "Men's Suits", details: "Available in different sizes", price: 0, priceLabel: "Inquire" },
  { name: "3-Piece Suits", category: "Men's Suits", details: "Available in various sizes", price: 50, priceLabel: "$50.00" },
  { name: "Men's Plain 3-Piece Suits", category: "Men's Suits", details: "Available in different colors and sizes", price: 60, priceLabel: "$60.00" },
  { name: "Chinese Collar Suits", category: "Men's Suits", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Short-Sleeve Safari Suits", category: "Men's Suits", details: "Available in different colors and sizes", price: 60, priceLabel: "$60.00 – $65.00" },
  { name: "Fancy Tuxedo", category: "Men's Suits", details: "Available in various colors and sizes", price: 50, priceLabel: "$50.00 – $80.00" },
  { name: "Fancy / Classy 3-Piece Suits", category: "Men's Suits", details: "Available in different colors and sizes", price: 80, priceLabel: "$80.00" },
  { name: "Glamour Suits", category: "Men's Suits", details: "Available in various sizes", price: 80, priceLabel: "$80.00" },
  { name: "Grooms Suits", category: "Men's Suits", details: "Available in different sizes", price: 80, priceLabel: "$80.00" },
  { name: "Classy Sets (Waistcoat & Trousers)", category: "Men's Suits", details: "Waistcoat set; available in different sizes", price: 35, priceLabel: "$35.00" },

  // Men's Shirts, Trousers & Outerwear
  { name: "Overcoats", category: "Shirts & Outerwear", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Men's Blazers", category: "Shirts & Outerwear", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "Puffer Jackets", category: "Shirts & Outerwear", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "Presidential Shirts", category: "Shirts & Outerwear", details: "Available in different sizes", price: 15, priceLabel: "$15.00" },
  { name: "Formal Shirts", category: "Shirts & Outerwear", details: "Available in various sizes", price: 10, priceLabel: "$10.00" },
  { name: "Polonecks", category: "Shirts & Outerwear", details: "Available in different colors and sizes", price: 10, priceLabel: "$10.00" },
  { name: "Salvado Trousers", category: "Shirts & Outerwear", details: "Available in different sizes", price: 15, priceLabel: "$15.00" },
  { name: "Men's Formal Trousers", category: "Shirts & Outerwear", details: "Available in different sizes", price: 10, priceLabel: "$10.00" },

  // Ladies' Suits & Outerwear
  { name: "Ladies' 2-Piece Suits (Trouser or Skirt)", category: "Ladies' Wear", details: "Available in various sizes", price: 30, priceLabel: "$30.00 – $35.00" },
  { name: "Ladies' 3-Piece Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 35, priceLabel: "$35.00" },
  { name: "Ladies' 6-Button Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 35, priceLabel: "$35.00" },
  { name: "Ladies' Safari Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 35, priceLabel: "$35.00" },
  { name: "Mother of the Bride Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Ladies' Overcoats", category: "Ladies' Wear", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Ladies' Blazers", category: "Ladies' Wear", details: "Available in different sizes", price: 25, priceLabel: "$25.00" },

  // Kids' Suits
  { name: "Kids' Suits", category: "Kids' Suits", details: "Available in various sizes and colors", price: 15, priceLabel: "$15.00 – $20.00" },
  { name: "Kids' 6-Button Suits", category: "Kids' Suits", details: "Available in various styles and sizes", price: 20, priceLabel: "$20.00" },
  { name: "Kids' Safari Suits", category: "Kids' Suits", details: "Available in various sizes", price: 20, priceLabel: "$20.00" },
  { name: "Kids' Grooms Suits", category: "Kids' Suits", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },

  // Footwear
  { name: "Half Shoes", category: "Footwear", details: "Available in different colors and sizes", price: 10, priceLabel: "$10.00" },
  { name: "Black Formal Shoes", category: "Footwear", details: "Available in various sizes", price: 20, priceLabel: "$20.00" },
  { name: "Brown Formal Shoes", category: "Footwear", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "Men's Boots", category: "Footwear", details: "Available in different sizes", price: 25, priceLabel: "$25.00" },
  { name: "Loafers (Assorted Styles)", category: "Footwear", details: "Available in different colors and sizes", price: 25, priceLabel: "$25.00" },
  { name: "Sneakers", category: "Footwear", details: "Available in different sizes", price: 25, priceLabel: "$25.00" },

  // Accessories & Essentials
  { name: "Lapel Flowers", category: "Accessories", details: "Available in various colors", price: 1, priceLabel: "$1.00" },
  { name: "Tie Clips", category: "Accessories", details: "Available in gold and silver", price: 1, priceLabel: "$1.00" },
  { name: "Ascot Ties", category: "Accessories", details: "Available in various colors and sizes", price: 3, priceLabel: "$3.00" },
  { name: "Brooches", category: "Accessories", details: "Available in different colors", price: 3, priceLabel: "$3.00" },
  { name: "Cummerbunds", category: "Accessories", details: "Available in different colors", price: 3, priceLabel: "$3.00" },
  { name: "Java Material", category: "Accessories", details: "Available in different colors and designs", price: 4, priceLabel: "$4.00" },
  { name: "Neck Ties & Bowties", category: "Accessories", details: "Incl. Grooms Bowties; various colors", price: 5, priceLabel: "$5.00" },
  { name: "Hats (Ladies', Irish, Emirates)", category: "Accessories", details: "Available in different colors", price: 5, priceLabel: "$5.00" },
  { name: "Card Holders", category: "Accessories", details: "Available in different colors", price: 5, priceLabel: "$5.00" },
  { name: "Men's Belts", category: "Accessories", details: "Available in different colors and styles", price: 5, priceLabel: "$5.00 – $10.00" },
  { name: "King Sticks", category: "Accessories", details: "Available in various colors", price: 10, priceLabel: "$10.00" },
  { name: "Electric Jug", category: "Home & Care", details: "Ready available in store", price: 6, priceLabel: "$6.00" },
  { name: "Bed Sheets", category: "Home & Care", details: "Available in different colors", price: 7, priceLabel: "$7.00" },
  { name: "Garment Steamer", category: "Home & Care", details: "Ready available in store", price: 10, priceLabel: "$10.00" }
];
let activeCategory = "All";
let searchQuery = "";
let cart = [];

const grid = document.getElementById("productGrid");
const filterContainer = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");

function renderFilters() {
  const categories = ["All", ...new Set(products.map(p => p.category))];
  filterContainer.innerHTML = categories.map(cat => `
    <button class="filter-btn ${cat === activeCategory ? "active" : ""}" onclick="setCategory('${cat.replace(/'/g, "\\'")}')">
      ${cat}
    </button>
  `).join("");
}

function setCategory(cat) {
  activeCategory = cat;
  renderFilters();
  renderProducts();
}

function renderProducts() {
  const filtered = products.filter(p => {
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.details.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  grid.innerHTML = filtered.map(p => `
    <div class="card">
      <div class="card-banner">
        <span class="card-cat">${p.category}</span>
        <strong style="font-family: 'Playfair Display', serif; font-size: 1.15rem; color: #d4af37;">
          ${p.name}
        </strong>
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.name}</h3>
        <p class="card-details">${p.details}</p>
        <div class="card-footer">
          <span class="price">${p.priceLabel}</span>
          <button class="add-btn" onclick="addToCart('${p.name.replace(/'/g, "\\'")}')">+ Add</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(name) {
  const item = products.find(p => p.name === name);
  if (item) {
    cart.push(item);
    updateCart();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;
  const cartItems = document.getElementById("cartItems");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="color:#a1a1aa;">Your bag is currently empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br/>
        <span style="color:#d4af37;">${item.priceLabel}</span>
      </div>
      <button class="remove-item" onclick="removeFromCart(${i})">Remove</button>
    </div>
  `).join("");
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

const drawer = document.getElementById("cartDrawer");
document.getElementById("openCartBtn").onclick = () => drawer.classList.add("open");
document.getElementById("closeCartBtn").onclick = () => drawer.classList.remove("open");

document.getElementById("checkoutWhatsappBtn").onclick = () => {
  if (cart.length === 0) return alert("Please add at least one item to your order bag first.");
  const lines = cart.map((item, i) => `${i + 1}. ${item.name} (${item.priceLabel})`).join("%0A");
  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
  const text = `Hello The SuitsWorld Zimbabwe, I would like to order:%0A%0A${lines}%0A%0AEstimated Total: $${total} USD`;
  window.open(`https://whatsapp.com{text}`, "_blank");
};

renderFilters();
renderProducts();
updateCart();
