document.addEventListener("DOMContentLoaded", () => {
  const phone = "263790600881";

  function buildWaUrl(message) {
    return `https://wa.me{phone}?text=${encodeURIComponent(message)}`;
  }

  const defaultMsg = "Hello The SuitsWorld Zimbabwe, I would like to inquire about your suits.";
  document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], #floatingWaLink').forEach(link => {
    link.href = buildWaUrl(defaultMsg);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  const bagWaBtn = document.getElementById("bagWhatsappBtn");
  if (bagWaBtn) {
    bagWaBtn.onclick = (e) => {
      e.preventDefault();
      if (typeof cart === "undefined" || cart.length === 0) {
        alert("Please add at least one item to your bag first.");
        return;
      }
      const lines = cart.map((item, i) => `${i + 1}. ${item.name} (${item.priceLabel})`).join("\n");
      const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0).toFixed(2);
      const msg = `Hello The SuitsWorld Zimbabwe, I would like to place an order:\n\n${lines}\n\nEstimated Total: $${total} USD`;
      window.open(buildWaUrl(msg), "_blank", "noopener,noreferrer");
    };
  }
});
