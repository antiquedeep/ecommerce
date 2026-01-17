let cart = [];

function addToCart(product, price) {
  cart.push({ product, price });
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;

  let cartSection = document.getElementById("cart-items");
  cartSection.innerHTML = "<h2>Cart Items</h2>";

  cart.forEach((item, index) => {
    cartSection.innerHTML += `
      <p>${item.product} - $${item.price} 
      <button onclick="removeFromCart(${index})">Remove</button></p>`;
  });

  let total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cart-total").innerHTML = `<h2>Total: $${total}</h2>`;
}