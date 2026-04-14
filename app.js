let cart = [];

const products = [
  { id: 1, name: "Shoes", price: 1200 },
  { id: 2, name: "Watch", price: 2500 },
  { id: 3, name: "Bag", price: 900 },
  { id: 4, name: "Phone", price: 15000 }
];

// LOGIN
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user && pass) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("storePage").classList.remove("hidden");
    loadProducts();
  } else {
    alert("Enter credentials");
  }
}

// LOAD PRODUCTS
function loadProducts() {
  let list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// ADD TO CART
function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);

  document.getElementById("cartCount").innerText = cart.length;
  alert("Added to cart");
}

// SHOW CART
function showCart() {
  document.getElementById("storePage").classList.add("hidden");
  document.getElementById("cartPage").classList.remove("hidden");

  let cartDiv = document.getElementById("cartItems");
  cartDiv.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    cartDiv.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
    total += item.price;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

// BACK
function backToStore() {
  document.getElementById("cartPage").classList.add("hidden");
  document.getElementById("paymentPage").classList.add("hidden");
  document.getElementById("successPage").classList.add("hidden");
  document.getElementById("storePage").classList.remove("hidden");
}

// CHECKOUT
function checkout() {
  document.getElementById("cartPage").classList.add("hidden");
  document.getElementById("paymentPage").classList.remove("hidden");
}

// PAYMENT
function payNow() {
  document.getElementById("paymentPage").classList.add("hidden");
  document.getElementById("successPage").classList.remove("hidden");

  cart = [];
  document.getElementById("cartCount").innerText = 0;
}