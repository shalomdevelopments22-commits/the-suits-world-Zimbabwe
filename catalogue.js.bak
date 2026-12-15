const products = [
  { name: "2-Piece Suits (Promo)", category: "Men's Suits", details: "Promotional stock; available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "2-Piece Plain Suits", category: "Men's Suits", details: "Available in various colors and sizes", price: 35, priceLabel: "$35.00" },
  { name: "6-Button Suits (Double-Breasted)", category: "Men's Suits", details: "Available in various colors and sizes", price: 35, priceLabel: "$30.00 – $40.00" },
  { name: "Pinstriped 6-Button Suits", category: "Men's Suits", details: "Available in various sizes", price: 50, priceLabel: "$50.00" },
  { name: "3-Piece Suits", category: "Men's Suits", details: "Available in various sizes", price: 50, priceLabel: "$50.00" },
  { name: "Men's Plain 3-Piece Suits", category: "Men's Suits", details: "Available in different colors and sizes", price: 60, priceLabel: "$60.00" },
  { name: "Chinese Collar Suits", category: "Men's Suits", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Short-Sleeve Safari Suits", category: "Men's Suits", details: "Available in different colors and sizes", price: 60, priceLabel: "$60.00 – $65.00" },
  { name: "Fancy Tuxedo", category: "Men's Suits", details: "Available in various colors and sizes", price: 65, priceLabel: "$50.00 – $80.00" },
  { name: "Fancy / Classy 3-Piece Suits", category: "Men's Suits", details: "Available in different colors and sizes", price: 80, priceLabel: "$80.00" },
  { name: "Glamour Suits", category: "Men's Suits", details: "Available in various sizes", price: 80, priceLabel: "$80.00" },
  { name: "Grooms Suits", category: "Men's Suits", details: "Available in different sizes", price: 80, priceLabel: "$80.00" },
  { name: "Classy Sets (Waistcoat & Trousers)", category: "Men's Suits", details: "Waistcoat set; available in different sizes", price: 35, priceLabel: "$35.00" },
  { name: "Overcoats", category: "Shirts & Outerwear", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Men's Blazers", category: "Shirts & Outerwear", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "Presidential Shirts", category: "Shirts & Outerwear", details: "Available in different sizes", price: 15, priceLabel: "$15.00" },
  { name: "Formal Shirts", category: "Shirts & Outerwear", details: "Available in various sizes", price: 10, priceLabel: "$10.00" },
  { name: "Polonecks", category: "Shirts & Outerwear", details: "Available in different colors and sizes", price: 10, priceLabel: "$10.00" },
  { name: "Salvado Trousers", category: "Shirts & Outerwear", details: "Available in different sizes", price: 15, priceLabel: "$15.00" },
  { name: "Men's Formal Trousers", category: "Shirts & Outerwear", details: "Available in different sizes", price: 10, priceLabel: "$10.00" },
  { name: "Ladies' 2-Piece Suits", category: "Ladies' Wear", details: "Trouser or Skirt; various sizes", price: 30, priceLabel: "$30.00 – $35.00" },
  { name: "Ladies' 3-Piece Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 35, priceLabel: "$35.00" },
  { name: "Ladies' 6-Button Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 35, priceLabel: "$35.00" },
  { name: "Mother of the Bride Suits", category: "Ladies' Wear", details: "Available in different sizes", price: 50, priceLabel: "$50.00" },
  { name: "Kids' Suits", category: "Kids' Suits", details: "Available in various sizes and colors", price: 15, priceLabel: "$15.00 – $20.00" },
  { name: "Kids' Grooms Suits", category: "Kids' Suits", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "Black Formal Shoes", category: "Footwear", details: "Available in various sizes", price: 20, priceLabel: "$20.00" },
  { name: "Brown Formal Shoes", category: "Footwear", details: "Available in different sizes", price: 20, priceLabel: "$20.00" },
  { name: "Loafers (Assorted Styles)", category: "Footwear", details: "Available in different colors and sizes", price: 25, priceLabel: "$25.00" },
  { name: "Men's Boots", category: "Footwear", details: "Available in different sizes", price: 25, priceLabel: "$25.00" },
  { name: "Lapel Flowers", category: "Accessories", details: "Available in various colors", price: 1, priceLabel: "$1.00" },
  { name: "Tie Clips", category: "Accessories", details: "Gold and silver", price: 1, priceLabel: "$1.00" },
  { name: "Neck Ties & Bowties", category: "Accessories", details: "Incl. Grooms Bowties; various colors", price: 5, priceLabel: "$5.00" },
  { name: "Men's Belts", category: "Accessories", details: "Different colors and styles", price: 5, priceLabel: "$5.00 – $10.00" },
  { name: "Garment Steamer", category: "Home & Care", details: "Ready available in store", price: 10, priceLabel: "$10.00" }
];

const storedProds = JSON.parse(localStorage.getItem("suitsworld_products")); if (storedProds && storedProds.length) { products.length = 0; products.push(...storedProds); } let activeCategory = "All";
let searchQuery = "";
let cart = [];
let orders = JSON.parse(localStorage.getItem("suitsworld_orders") || "[]");

function renderFilters() {
  const categories = ["All", ...new Set(products.map(p => p.category))];
  document.getElementById("categoryFilters").innerHTML = categories.map(cat => `
    <button class="filter-btn ${cat === activeCategory ? "active" : ""}" onclick="setCategory('${cat.replace(/'/g, "\\'")}')">${cat}</button>
  `).join("");
}

function setCategory(cat) {
  activeCategory = cat;
  renderFilters();
  renderProducts();
}

function renderProducts() {
  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.details.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  document.getElementById("productGrid").innerHTML = filtered.map(p => `
    <div class="card">
      <div class="card-banner">
        <span class="card-cat">${p.category}</span>
        <strong style="font-family:'Playfair Display',serif;font-size:1.1rem;color:#d4af37;">${p.name}</strong>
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
  if (item) { cart.push(item); updateCart(); }
}

function removeFromCart(i) { cart.splice(i, 1); updateCart(); }

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;
  const total = cart.reduce((s, item) => s + item.price, 0);
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;
  document.getElementById("cartItems").innerHTML = cart.length === 0
    ? '<p style="color:#a1a1aa;">Your bag is empty. Add items or ask our AI Stylist to build an outfit!</p>'
    : cart.map((item, i) => `
        <div class="cart-item">
          <div><strong>${item.name}</strong><br/><span style="color:#d4af37;">${item.priceLabel}</span></div>
          <button class="remove-item" onclick="removeFromCart(${i})">Remove</button>
        </div>
      `).join("");
}

document.getElementById("searchInput").addEventListener("input", e => { searchQuery = e.target.value; renderProducts(); });
document.getElementById("openCartBtn").onclick = () => document.getElementById("cartDrawer").classList.add("open");
document.getElementById("closeCartBtn").onclick = () => document.getElementById("cartDrawer").classList.remove("open");

const modal = document.getElementById("checkoutModal");
document.getElementById("openCheckoutBtn").onclick = () => {
  if (cart.length === 0) return alert("Add items to your bag first.");
  modal.classList.remove("hidden");
};
document.getElementById("closeModalBtn").onclick = () => modal.classList.add("hidden");

document.getElementById("checkoutForm").onsubmit = (e) => {
  e.preventDefault();
  const orderId = "SW-" + Math.floor(100000 + Math.random() * 900000);
  const total = cart.reduce((s, item) => s + item.price, 0).toFixed(2);
  const newOrder = {
    id: orderId,
    customer: document.getElementById("custName").value,
    phone: document.getElementById("custPhone").value,
    method: document.getElementById("deliveryMethod").value,
    address: document.getElementById("custAddress").value,
    slot: document.getElementById("deliverySlot").value,
    payment: document.getElementById("paymentMethod").value,
    items: [...cart],
    total: total,
    status: "Confirmed & Packing at Samora Machel Branch"
  };
  orders.push(newOrder);
  localStorage.setItem("suitsworld_orders", JSON.stringify(orders));
  cart = [];
  updateCart();
  modal.classList.add("hidden");
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("aiDrawer").classList.add("open");
  appendAiMessage(`🎉 <strong>Order Confirmed!</strong><br/>Tracking ID: <strong>${orderId}</strong><br/>Total Paid: <strong>$${total} USD</strong> (${newOrder.payment})<br/>Schedule: <strong>${newOrder.slot}</strong><br/>Status: <em>${newOrder.status}</em>.<br/><br/>Ask me anytime for live delivery schedule updates!`);
};

renderFilters();
renderProducts();
updateCart();


const bagWaBtn = document.getElementById("bagWhatsappBtn");
if (bagWaBtn) {
  bagWaBtn.onclick = () => {
    if (cart.length === 0) return alert("Add at least one item to your bag first.");
    const lines = cart.map((item, i) => `${i + 1}. ${item.name} (${item.priceLabel})`).join("%0A");
    const total = cart.reduce((s, item) => s + item.price, 0).toFixed(2);
    const msg = `Hello The SuitsWorld Zimbabwe, I would like to place an order:%0A%0A${lines}%0A%0AEstimated Total: $${total} USD`;
    window.open(`https://wa.me{msg}`, "_blank");
  };
}



const waHost = "https://" + "wa.me/";
const waNumber = "263" + "790600881";

const floatingWa = document.getElementById("floatingWaLink");
if (floatingWa) {
  floatingWa.href = waHost + waNumber + "?text=" + encodeURIComponent("Hello The SuitsWorld Zimbabwe, I would like to inquire about your suits.");
}

const bagWaBtn = document.getElementById("bagWhatsappBtn");
if (bagWaBtn) {
  bagWaBtn.onclick = () => {
    if (cart.length === 0) return alert("Add at least one item to your bag first.");
    const lines = cart.map((item, i) => `${i + 1}. ${item.name} (${item.priceLabel})`).join("\n");
    const total = cart.reduce((s, item) => s + item.price, 0).toFixed(2);
    const msg = `Hello The SuitsWorld Zimbabwe, I would like to place an order:\n\n${lines}\n\nEstimated Total: $${total} USD`;
    window.open(waHost + waNumber + "?text=" + encodeURIComponent(msg), "_blank");
  };
}
