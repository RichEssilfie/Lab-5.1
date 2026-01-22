const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;


function updateTotalPrice(amount) {
  if (isNaN(amount)) return;

  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}


// Add product
addProductButton.addEventListener("click", () => {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  if (!name || isNaN(price) || price <= 0) {
    alert("Please enter a valid product name and price.");
    return;
  }

  const li = document.createElement("li");
  li.className =
    "cart-item flex items-center gap-4 bg-white p-4 rounded shadow";

  li.dataset.price = price;
  li.dataset.quantity = 1;

  li.innerHTML = `
    <span class="flex-1 font-medium">${name}</span>
    <span class="w-24">$${price.toFixed(2)}</span>

    <input
      type="number"
      value="1"
      min="1"
      class="border p-1 w-16 rounded"
    />

    <button
      class="remove-btn bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Remove
    </button>
  `;

  cart.appendChild(li);
  updateTotalPrice(price);

  productNameInput.value = "";
  productPriceInput.value = "";
});

// Event delegation for cart
cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-btn")) {
    const item = event.target.closest("li");
    const quantity = parseInt(item.dataset.quantity);
    const price = parseFloat(item.dataset.price);

    updateTotalPrice(-(price * quantity));
    item.remove();
  }
});

// Quantity change
cart.addEventListener("input", (event) => {
  if (event.target.type === "number") {
    const item = event.target.closest("li");
    const basePrice = parseFloat(item.dataset.price);
    const oldQty = parseInt(item.dataset.quantity);
    const newQty = parseInt(event.target.value);

    const difference = basePrice * (newQty - oldQty);
    updateTotalPrice(difference);

    item.dataset.quantity = newQty;
  }
});
