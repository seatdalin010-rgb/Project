/* ============================================================
   Angkor Table — detail.js
   Reads ?id= from the URL, renders the food detail page, and
   calculates a live customized price before adding to the order.
   ============================================================ */

const root = document.getElementById("detail-root");
const params = new URLSearchParams(window.location.search);
const foodId = Number(params.get("id"));
const food = MENU_DATA.find(f => f.id === foodId);

if (!food) {
  root.innerHTML = `
    <div class="empty-state" style="grid-column:1/-1;">
      <div class="icon">🍽️</div>
      <h3>We couldn't find that dish</h3>
      <p>It may have been removed from the menu.</p>
      <a href="menu.html" class="btn btn-primary mt-lg">Back to Menu</a>
    </div>`;
} else {
  renderDetail();
}

const orderState = { size: "Small", toppings: [], qty: 1 };

function renderDetail() {
  document.title = `${food.name} — Angkor Table`;

  root.innerHTML = `
    <div>
      <div class="hero-visual" style="aspect-ratio:1/1;">
        <div class="ring"></div>
        <span class="emoji" style="font-size:9rem;">${food.image}</span>
      </div>
    </div>
    <div>
      <p class="cat">${food.category}${food.vegetarian ? " • Vegetarian" : ""}</p>
      <h1 style="margin-bottom:4px;">${food.name}</h1>
      <div class="meta-row" style="justify-content:flex-start; gap:20px; margin-bottom:12px;">
        <span class="rating">⭐ ${food.rating}</span>
        <span class="price" id="unit-price">${formatPrice(food.price)}</span>
        ${!food.available ? '<span class="tag" style="background:var(--lacquer);">Currently unavailable</span>' : ""}
      </div>
      <p style="color:var(--stone-soft);">${food.description}</p>

      <h3 style="margin-top:24px;">Ingredients</h3>
      <p style="color:var(--stone-soft); font-size:0.9rem;">${food.ingredients.join(", ")}</p>
      ${food.spicyLevel > 0 ? `<p style="color:var(--lacquer); font-size:0.85rem;">${"🌶️".repeat(food.spicyLevel)} Spice level ${food.spicyLevel}/3</p>` : ""}

      <h3 style="margin-top:24px;">Size</h3>
      <div class="option-row" id="size-options"></div>

      <h3 style="margin-top:24px;">Extras &amp; toppings</h3>
      <div id="topping-options"></div>

      <h3 style="margin-top:24px;">Quantity</h3>
      <div class="qty-control">
        <button type="button" id="qty-minus" aria-label="Decrease quantity">−</button>
        <span id="qty-value">1</span>
        <button type="button" id="qty-plus" aria-label="Increase quantity">+</button>
      </div>

      <div class="field" style="margin-top:24px;">
        <label for="instructions">Special instructions</label>
        <textarea id="instructions" placeholder="e.g. No onions, extra spicy…"></textarea>
      </div>

      <div class="sticky-summary">
        <div>
          <p style="margin:0; color:var(--stone-soft); font-size:0.8rem;">Total price</p>
          <p style="margin:0; font-family:var(--font-display); font-size:1.6rem; color:var(--lacquer); font-weight:600;" id="total-price">${formatPrice(food.price)}</p>
        </div>
        <button class="btn btn-primary" id="add-to-order-btn" ${!food.available ? "disabled" : ""}>
          ${food.available ? "Add to Order" : "Unavailable"}
        </button>
      </div>
    </div>
  `;

  // size options
  const sizeWrap = document.getElementById("size-options");
  Object.keys(food.sizes).forEach(size => {
    const extra = food.sizes[size];
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "option-pill" + (size === orderState.size ? " active" : "");
    pill.textContent = extra > 0 ? `${size} (+${formatPrice(extra)})` : size;
    pill.addEventListener("click", () => {
      orderState.size = size;
      sizeWrap.querySelectorAll(".option-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      updateTotal();
    });
    sizeWrap.appendChild(pill);
  });

  // toppings
  const topWrap = document.getElementById("topping-options");
  TOPPINGS_DATA.forEach(t => {
    const row = document.createElement("div");
    row.className = "topping-row";
    row.innerHTML = `
      <label>
        <input type="checkbox" value="${t.name}" data-price="${t.price}">
        ${t.name}
      </label>
      <span style="color:var(--stone-soft); font-size:0.85rem;">+${formatPrice(t.price)}</span>
    `;
    row.querySelector("input").addEventListener("change", e => {
      if (e.target.checked) {
        orderState.toppings.push({ name: t.name, price: t.price });
      } else {
        orderState.toppings = orderState.toppings.filter(x => x.name !== t.name);
      }
      updateTotal();
    });
    topWrap.appendChild(row);
  });

  document.getElementById("qty-minus").addEventListener("click", () => {
    if (orderState.qty > 1) { orderState.qty--; syncQty(); }
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    orderState.qty++; syncQty();
  });

  document.getElementById("add-to-order-btn").addEventListener("click", addToOrder);

  updateTotal();
}

function syncQty() {
  document.getElementById("qty-value").textContent = orderState.qty;
  updateTotal();
}

function unitPrice() {
  const sizeExtra = food.sizes[orderState.size] || 0;
  const toppingsTotal = orderState.toppings.reduce((sum, t) => sum + t.price, 0);
  return food.price + sizeExtra + toppingsTotal;
}

function updateTotal() {
  const unit = unitPrice();
  document.getElementById("unit-price").textContent = formatPrice(unit);
  document.getElementById("total-price").textContent = formatPrice(unit * orderState.qty);
}

function addToOrder() {
  const cart = getCart();
  const instructions = document.getElementById("instructions").value.trim();
  cart.push({
    cartId: Date.now(),
    foodId: food.id,
    name: food.name,
    image: food.image,
    size: orderState.size,
    toppings: orderState.toppings.map(t => t.name),
    instructions,
    qty: orderState.qty,
    unitPrice: unitPrice()
  });
  saveCart(cart);
  showToast(`${food.name} added to your order`);
}
