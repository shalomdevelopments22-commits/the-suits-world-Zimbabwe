document.addEventListener("DOMContentLoaded", () => {
  const phone = "263790600881";

  function openWhatsAppChat(message) {
    const encoded = encodeURIComponent(message);
    const appUri = `whatsapp://send?phone=${phone}&text=${encoded}`;
    const webUrl = `https://whatsapp.com{phone}&text=${encoded}`;

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = appUri;
      setTimeout(() => {
        if (!document.hidden) {
          window.open(webUrl, "_blank", "noopener");
        }
      }, 1500);
    } else {
      window.open(webUrl, "_blank", "noopener");
    }
  }

  // 1. Wire up all WhatsApp links and the floating button
  const defaultMsg = "Hello The SuitsWorld Zimbabwe, I would like to inquire about your suits.";
  document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], #floatingWaLink').forEach(link => {
    link.href = `https://whatsapp.com{phone}&text=${encodeURIComponent(defaultMsg)}`;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsAppChat(defaultMsg);
    });
  });

  // 2. Wire up the Order Bag WhatsApp checkout button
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
      openWhatsAppChat(msg);
    };
  }
});