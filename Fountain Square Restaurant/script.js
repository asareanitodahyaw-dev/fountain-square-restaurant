const whatsappNumber = "233556775501"; // replace later

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(item, price) {
  cart.push({ item, price });
  alert(`${item} added to cart`);
  updateCartCount();
}

function updateCartCount() {
  const count = cart.length;
  const el = document.getElementById("cart-count");
  if (el) el.innerText = count;
}

function openWhatsAppGeneral() {
  if (cart.length === 0) {
    const msg = "Hello, I would like to make an enquiry from Fountain Square Restaurant.";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
    return;
  }

  sendCartToWhatsApp();
}

function clearCart() {
  cart = [];
  updateCartCount();
}
let cart = [];

function addToCart(item, price) {
  const existing = cart.find(c => c.item === item);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ item, price, qty: 1 });
  }

  saveCart();
  updateCart();
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function toggleCart() {
  const panel = document.getElementById("cart-panel");
  panel.style.display = panel.style.display === "block" ? "none" : "block";
}

function updateCart() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  <button onclick="removeItem(${index})">Remove</button>

  cart.forEach((c, index) => {
    container.innerHTML += `
      <p>
        ${index + 1}. ${c.item} x${c.qty} - ₵${c.price * c.qty}
      </p>
    `;
  });
}

function clearCart() {
  cart = [];
  saveCart();
  updateCart();
  updateCartCount();
}

function sendCartToWhatsApp() {
  if (cart.length === 0) return alert("Cart is empty");

  let message = "Hello, I want to order:%0A";

  cart.forEach(c => {
    message += `${c.item} x${c.qty} (₵${c.price * c.qty})%0A`;
  });

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
  updateCartCount();
}
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
updateCart();
updateCartCount();