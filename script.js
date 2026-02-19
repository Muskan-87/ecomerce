/* ---------------- PRODUCTS DATA ---------------- */
/* images folder ke andar yeh images honi chahiye:
   headphones.jpg
   tshirt.jpg
   shoes.jpg
   watch.jpg
*/

const products = [
  {
    id: 1,
    name: "Headphones",
    price: 1200,
    category: "Electronics",
    img: "headphones.jpg"
  },
  {
    id: 2,
    name: "T-Shirt",
    price: 500,
    category: "Fashion",
    img: "tshirt.jpg"
  },
  {
    id: 3,
    name: "Shoes",
    price: 1800,
    category: "Shoes",
    img: "shoes.jpg"
  },
  {
    id: 4,
    name: "Watch",
    price: 900,
    category: "Fashion",
    img: "watch.jpg"
  }
];

/* ---------------- CART ---------------- */
let cart = [];

/* LOAD SAVED CART */
window.onload = () => {
  const saved = localStorage.getItem("cart");
  if (saved) {
    cart = JSON.parse(saved);
  }
  renderProducts();
  renderCart();
};

/* SAVE CART */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* ---------------- SHOW PRODUCTS ---------------- */
function renderProducts() {

  const search =
    document.getElementById("search").value.toLowerCase();

  const category =
    document.getElementById("category").value;

  const container = document.getElementById("products");
  container.innerHTML = "";

  products
    .filter(p =>
      p.name.toLowerCase().includes(search) &&
      (category === "All" || p.category === category)
    )
    .forEach(p => {

      container.innerHTML += `
        <div class="product">
          <img src="${p.img}">
          <h4>${p.name}</h4>
          <p>₹${p.price}</p>
          <button onclick="addToCart(${p.id})">
            Add to Cart
          </button>
        </div>
      `;
    });
}

/* ---------------- ADD TO CART ---------------- */
function addToCart(id) {

  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  renderCart();
}

/* ---------------- CHANGE QUANTITY ---------------- */
function changeQty(id, value) {

  const item = cart.find(i => i.id === id);
  item.qty += value;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  saveCart();
  renderCart();
}

/* ---------------- DELETE ITEM ---------------- */
function deleteItem(id) {

  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

/* ---------------- RENDER CART ---------------- */
function renderCart() {

  const container = document.getElementById("cart");
  container.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {

    total += item.price * item.qty;
    count += item.qty;

    container.innerHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>₹${item.price} x ${item.qty}</p>

        <div class="actions">
          <button onclick="changeQty(${item.id},1)">+</button>
          <button onclick="changeQty(${item.id},-1)">-</button>
          <button onclick="deleteItem(${item.id})">
            Delete
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML += `
    <div class="total">Total: ₹${total}</div>
  `;

  document.getElementById("cartCount").innerText = count;
}
