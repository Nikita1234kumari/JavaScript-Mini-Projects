let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCartCount();
  alert(`${name} added to cart!`);
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

function toggleCart() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = modal.style.display === "block" ? "none" : "block";
  displayCartItems();
}

function displayCartItems() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = total;
}
