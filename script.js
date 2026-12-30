// Replace this URL with your real checkout link (e.g. Lemon Squeezy, Gumroad, Payhip, or Razorpay Payment Page).
// When the customer completes payment, that platform immediately delivers the digital download.
const CHECKOUT_URL = "https://your-checkout-link-here.example.com";

const buyBtn = document.getElementById("buy-button");
if (buyBtn) {
  buyBtn.href = CHECKOUT_URL;
  buyBtn.addEventListener("click", (e) => {
    if (CHECKOUT_URL.includes("example.com")) {
      e.preventDefault();
      alert("Open script.js and replace CHECKOUT_URL with your real checkout link.");
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
