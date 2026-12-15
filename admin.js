function formatZimPhone(rawPhone) {
  let digits = (rawPhone || "").replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = "263" + digits.slice(1);
  }
  return digits;
}
const ADMIN_PIN = "2026";

if (sessionStorage.getItem("sw_admin_auth") === "true") {
  document.getElementById("loginGate").classList.add("hidden");
}

document.getElementById("loginForm").onsubmit = (e) => {
  e.preventDefault();
  if (document.getElementById("adminPinInput").value === ADMIN_PIN) {
    sessionStorage.setItem("sw_admin_auth", "true");
    document.getElementById("loginGate").classList.add("hidden");
    renderAdminDashboard();
  } else {
    alert("Incorrect Staff PIN.");
  }
};

function logoutAdmin() {
  sessionStorage.removeItem("sw_admin_auth");
  location.reload();
}

function switchAdminTab(tab) {
  document.getElementById("ordersSection").classList.toggle("hidden", tab !== "orders");
  document.getElementById("productsSection").classList.toggle("hidden", tab !== "products");
  document.getElementById("tabOrdersBtn").classList.toggle("active", tab === "orders");
  document.getElementById("tabProductsBtn").classList.toggle("active", tab === "products");
}

function renderAdminDashboard() {
  const savedProducts = JSON.parse(localStorage.getItem("suitsworld_products")) || products;
  const savedOrders = JSON.parse(localStorage.getItem("suitsworld_orders") || "[]");

  document.getElementById("statProducts").textContent = savedProducts.length;
  document.getElementById("statOrders").textContent = savedOrders.length;
  const rev = savedOrders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0);
  document.getElementById("statRevenue").textContent = `$${rev.toFixed(2)}`;

  // Render Orders & Delivery Controls
  const ordersEl = document.getElementById("adminOrdersList");
  if (savedOrders.length === 0) {
    ordersEl.innerHTML = `<div class="admin-row"><p style="color:var(--text-muted);">No online customer orders yet. Orders placed on the storefront will appear here automatically.</p></div>`;
  } else {
    ordersEl.innerHTML = savedOrders.slice().reverse().map((o, revIdx) => {
      const realIdx = savedOrders.length - 1 - revIdx;
      const itemsList = (o.items || []).map(i => i.name).join(", ");
      return `
        <div class="admin-row">
          <div>
            <strong style="color:var(--gold);font-size:1.05rem;">${o.id} • ${o.customer} (${o.phone})</strong>
            <p style="font-size:0.85rem;margin:0.25rem 0;"><strong>Items:</strong> ${itemsList}</p>
            <p style="font-size:0.85rem;color:var(--text-muted);">📍 ${o.address} | 🕒 ${o.slot} | 💳 ${o.payment} — <strong style="color:#fff;">$${o.total}</strong></p>
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
            <select onchange="updateOrderStatus(${realIdx}, this.value)" class="status-select">
              <option value="Confirmed & Packing at Samora Machel Branch" ${o.status.includes("Packing") ? "selected" : ""}>Packing at Branch</option>
              <option value="Out for Delivery with Courier Rider" ${o.status.includes("Courier") ? "selected" : ""}>Out for Delivery</option>
              <option value="Dispatched via Intercity Bus/Courier" ${o.status.includes("Intercity") ? "selected" : ""}>Intercity Dispatched</option>
              <option value="Delivered Successfully" ${o.status.includes("Delivered") ? "selected" : ""}>Delivered</option>
            </select>
            <a href="https://wa.me/${formatZimPhone(o.phone)}?text=Hello%20${encodeURIComponent(o.customer)},%20your%20SuitsWorld%20order%20${o.id}%20status%20is%20now:%20${encodeURIComponent(o.status)}" target="_blank" class="btn-outline" style="padding:0.4rem 0.7rem;font-size:0.8rem;">Notify WhatsApp</a>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Catalogue Items
  const prodEl = document.getElementById("adminProductsList");
  prodEl.innerHTML = savedProducts.map((p, idx) => `
    <div class="admin-row">
      <div>
        <strong>${p.name}</strong> <span class="card-cat" style="position:static;margin-left:0.5rem;">${p.category}</span>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.2rem;">${p.details} ${p.image ? `• 🖼️ ${p.image}` : ""}</p>
      </div>
      <div style="display:flex;gap:0.6rem;align-items:center;">
        <span class="price">${p.priceLabel}</span>
        <button onclick="editProductPrice(${idx})" class="add-btn">Edit Price</button>
        <button onclick="deleteProduct(${idx})" class="remove-item">Delete</button>
      </div>
    </div>
  `).join("");
}

function updateOrderStatus(index, newStatus) {
  const savedOrders = JSON.parse(localStorage.getItem("suitsworld_orders") || "[]");
  if (savedOrders[index]) {
    savedOrders[index].status = newStatus;
    localStorage.setItem("suitsworld_orders", JSON.stringify(savedOrders));
    renderAdminDashboard();
  }
}

document.getElementById("addProductForm").onsubmit = (e) => {
  e.preventDefault();
  const savedProducts = JSON.parse(localStorage.getItem("suitsworld_products")) || [...products];
  const priceVal = parseFloat(document.getElementById("newProdPrice").value);
  savedProducts.unshift({
    name: document.getElementById("newProdName").value.trim(),
    category: document.getElementById("newProdCat").value,
    price: priceVal,
    priceLabel: priceVal > 0 ? `$${priceVal.toFixed(2)}` : "Inquire",
    image: document.getElementById("newProdImage").value.trim(),
    details: document.getElementById("newProdDetails").value.trim()
  });
  localStorage.setItem("suitsworld_products", JSON.stringify(savedProducts));
  e.target.reset();
  renderAdminDashboard();
  alert("Item added! It is now live on your customer storefront.");
};

function editProductPrice(index) {
  const savedProducts = JSON.parse(localStorage.getItem("suitsworld_products")) || [...products];
  const newPrice = prompt(`Enter new USD price for ${savedProducts[index].name}:`, savedProducts[index].price);
  if (newPrice !== null && !isNaN(parseFloat(newPrice))) {
    const val = parseFloat(newPrice);
    savedProducts[index].price = val;
    savedProducts[index].priceLabel = val > 0 ? `$${val.toFixed(2)}` : "Inquire";
    localStorage.setItem("suitsworld_products", JSON.stringify(savedProducts));
    renderAdminDashboard();
  }
}

function deleteProduct(index) {
  if (!confirm("Remove this item from the storefront?")) return;
  const savedProducts = JSON.parse(localStorage.getItem("suitsworld_products")) || [...products];
  savedProducts.splice(index, 1);
  localStorage.setItem("suitsworld_products", JSON.stringify(savedProducts));
  renderAdminDashboard();
}

function resetCatalogueDefaults() {
  if (!confirm("Restore original PDF catalogue items?")) return;
  localStorage.removeItem("suitsworld_products");
  renderAdminDashboard();
}

renderAdminDashboard();

