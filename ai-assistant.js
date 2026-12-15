const chatMessages = document.getElementById("chatMessages");
const aiDrawer = document.getElementById("aiDrawer");

document.getElementById("openAiBtn").onclick = () => aiDrawer.classList.add("open");
document.getElementById("heroAiBtn").onclick = () => aiDrawer.classList.add("open");
document.getElementById("closeAiBtn").onclick = () => aiDrawer.classList.remove("open");

function appendUserMessage(text) {
  chatMessages.innerHTML += `<div class="msg user">${text}</div>`;
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendAiMessage(html) {
  chatMessages.innerHTML += `<div class="msg ai">${html}</div>`;
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBundleToCart(itemNames) {
  itemNames.forEach(name => addToCart(name));
  appendAiMessage(`✅ Added all <strong>${itemNames.length} items</strong> to your bag! Click <strong>Bag</strong> at the top to complete your online checkout.`);
}

function sendQuickPrompt(prompt) {
  document.getElementById("chatInput").value = prompt;
  document.getElementById("chatForm").dispatchEvent(new Event("submit"));
}

document.getElementById("chatForm").onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const q = input.value.trim();
  if (!q) return;
  appendUserMessage(q);
  input.value = "";
  setTimeout(() => handleAiResponse(q), 300);
};

function handleAiResponse(query) {
  const q = query.toLowerCase();

  // 1. Delivery Schedule & Order Tracking Updates
  if (q.includes("track") || q.includes("delivery") || q.includes("order") || q.includes("sw-") || q.includes("where is")) {
    const idMatch = query.match(/SW-\d+/i);
    const targetOrder = idMatch
      ? orders.find(o => o.id.toLowerCase() === idMatch[0].toLowerCase())
      : orders[orders.length - 1];

    if (!targetOrder) {
      return appendAiMessage("I don't see an active online order on this device yet. Place an order online first, or share your <strong>SW-XXXXXX</strong> Tracking ID!");
    }

    const isSameDay = targetOrder.method.includes("Harare");
    const liveEta = isSameDay
      ? "Courier rider assigned from Samora Machel Ave • Estimated arrival within 90 minutes of your selected window."
      : "Dispatched via overnight intercity courier • Arriving at your city depot within 24–48 hours.";

    return appendAiMessage(`
      🚚 <strong>Delivery Schedule Update (${targetOrder.id})</strong><br/>
      • <strong>Recipient:</strong> ${targetOrder.customer}<br/>
      • <strong>Destination:</strong> ${targetOrder.address}<br/>
      • <strong>Scheduled Window:</strong> ${targetOrder.slot}<br/>
      • <strong>Live Status:</strong> ${liveEta}
    `);
  }

  // 2. Wedding / Groom Outfit Combiner
  if (q.includes("wedding") || q.includes("groom") || q.includes("marooro")) {
    const bundle = ["Grooms Suits", "Formal Shirts", "Black Formal Shoes", "Neck Ties & Bowties", "Lapel Flowers"];
    return appendAiMessage(`
      💍 <strong>Complete Wedding / Groom Combination ($116.00 USD):</strong><br/>
      • Grooms Suit ($80.00)<br/>
      • Crisp Formal Shirt ($10.00)<br/>
      • Black Formal Shoes ($20.00)<br/>
      • Grooms Bowtie ($5.00) + Lapel Flower ($1.00)<br/>
      <button class="bundle-btn" onclick='addBundleToCart(${JSON.stringify(bundle)})'>+ Add Full Wedding Look to Bag</button>
    `);
  }

  // 3. Corporate / Budget Outfit Combiner
  if (q.includes("corporate") || q.includes("work") || q.includes("office") || q.includes("budget") || q.includes("60")) {
    const bundle = ["2-Piece Plain Suits", "Formal Shirts", "Black Formal Shoes", "Men's Belts"];
    return appendAiMessage(`
      💼 <strong>Executive Corporate Combination ($70.00 USD):</strong><br/>
      • 2-Piece Plain Suit ($35.00)<br/>
      • Formal Shirt ($10.00)<br/>
      • Black Formal Shoes ($20.00)<br/>
      • Men's Belt ($5.00)<br/>
      <button class="bundle-btn" onclick='addBundleToCart(${JSON.stringify(bundle)})'>+ Add Corporate Look to Bag</button>
    `);
  }

  // 4. Ladies' Outfit Combiner
  if (q.includes("ladies") || q.includes("woman") || q.includes("mother")) {
    const bundle = ["Ladies' 3-Piece Suits", "Hats (Ladies', Irish, Emirates)"];
    return appendAiMessage(`
      👗 <strong>Ladies' Executive / Occasion Combination ($40.00 USD):</strong><br/>
      • Ladies' 3-Piece Suit ($35.00)<br/>
      • Matching Ladies' Hat ($5.00)<br/>
      <button class="bundle-btn" onclick='addBundleToCart(${JSON.stringify(bundle)})'>+ Add Ladies' Look to Bag</button>
    `);
  }

  // 5. Store Hours, Location & Payment FAQs
  if (q.includes("location") || q.includes("where") || q.includes("hours") || q.includes("open") || q.includes("pay")) {
    return appendAiMessage(`
      📍 <strong>The SuitsWorld Zimbabwe Info:</strong><br/>
      • <strong>Address:</strong> 61 Samora Machel Ave (Cnr First St, Samora Entrance), Harare.<br/>
      • <strong>Hours:</strong> Monday – Sunday, 08:00 – 18:00.<br/>
      • <strong>Online Payments:</strong> Paynow (EcoCash, OneMoney, Zimswitch), InnBucks USD, Visa/Mastercard, or Cash on Delivery in Harare.<br/>
      • <strong>Phone/WhatsApp:</strong> +263 79 060 0881.
    `);
  }

  // 6. Smart Catalogue Search Fallback
  const matches = products.filter(p => q.split(" ").some(word => word.length > 3 && p.name.toLowerCase().includes(word)));
  if (matches.length > 0) {
    const listHtml = matches.slice(0, 4).map(m => `• <strong>${m.name}</strong> — ${m.priceLabel}`).join("<br/>");
    return appendAiMessage(`Here is what I found in our catalogue:<br/>${listHtml}<br/><br/>Would you like me to combine any of these with matching shoes and accessories?`);
  }

  appendAiMessage("I can help you <strong>combine a full outfit</strong> (try typing <em>'wedding outfit'</em> or <em>'corporate suit'</em>), answer questions about <strong>Harare store hours & payments</strong>, or give <strong>live delivery schedule updates</strong> on your order!");
}

appendAiMessage("Welcome to <strong>The SuitsWorld Zimbabwe</strong>! 👋 I'm your AI Stylist & Order Assistant. Ask me to combine a suit outfit for your budget, place an online order, or check your delivery schedule!");
