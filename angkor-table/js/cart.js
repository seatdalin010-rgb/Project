/* ============================================================
   Angkor Table — cart.js
   Renders the saved order from localStorage, allows quantity
   changes / removal, and calculates subtotal, delivery, total.
   ============================================================ */

const cartLayout = document.getElementById("cart-layout");
const cartEmpty = document.getElementById("cart-empty");
const listEl = document.getElementById("cart-list");
const summaryEl = document.getElementById("cart-summary");

function lineTotal(item) {
  return item.unitPrice * item.qty;
}

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartLayout.style.display = "none";
    cartEmpty.style.display = "block";
    return;
  }
  cartLayout.style.display = "grid";
  cartEmpty.style.display = "none";

  listEl.innerHTML = cart.map(item => `
    <div class="cart-item" data-cart-id="${item.cartId}">
      <div class="thumb-sm">${item.image}</div>
      <div>
        <h4 style="margin:0 0 4px;">${item.name}</h4>
        <p style="margin:0; font-size:0.82rem; color:var(--stone-soft);">
          Size: ${item.size}${item.toppings.length ? " • " + item.toppings.join(", ") : ""}
        </p>
        ${item.instructions ? `<p style="margin:4px 0 0; font-size:0.8rem; color:var(--stone-soft); font-style:italic;">“${item.instructions}”</p>` : ""}
        <button class="btn-sm" style="background:none;border:none;color:var(--lacquer);padding:6px 0;cursor:pointer;font-size:0.8rem;" data-remove="${item.cartId}">Remove</button>
      </div>
      <div class="qty-control" style="height:fit-content;">
        <button type="button" data-decrease="${item.cartId}" aria-label="Decrease quantity" style="width:32px;height:32px;border:none;background:none;cursor:pointer;">−</button>
        <span>${item.qty}</span>
        <button type="button" data-increase="${item.cartId}" aria-label="Increase quantity" style="width:32px;height:32px;border:none;background:none;cursor:pointer;">+</button>
      </div>
      <div class="price">${formatPrice(lineTotal(item))}</div>
    </div>
  `).join("");

  const subtotal = cart.reduce((sum, item) => sum + lineTotal(item), 0);
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  summaryEl.innerHTML = `
    <h3>Order Total</h3>
    <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Delivery fee</span><span>${formatPrice(delivery)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    <button class="btn btn-primary btn-block mt-lg" id="checkout-btn">Checkout</button>
    <button class="btn btn-outline-dark btn-block" id="clear-order-btn" style="margin-top:10px;">Clear Order</button>
    <a href="menu.html" class="btn btn-block" style="margin-top:10px; color:var(--lacquer); border:1px solid var(--lacquer);">Continue Ordering</a>
  `;

  document.getElementById("clear-order-btn").addEventListener("click", () => {
    if (confirm("Remove all items from your order?")) {
      saveCart([]);
      renderCart();
      showToast("Order cleared");
    }
  });
  document.getElementById("checkout-btn").addEventListener("click", () => {
    showToast("This demo doesn't process real payments — thanks for trying Angkor Table!");
  });

  listEl.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.remove);
      saveCart(getCart().filter(i => i.cartId !== id));
      renderCart();
    });
  });
  listEl.querySelectorAll("[data-increase]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.increase);
      const cart = getCart();
      const item = cart.find(i => i.cartId === id);
      if (item) item.qty++;
      saveCart(cart);
      renderCart();
    });
  });
  listEl.querySelectorAll("[data-decrease]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.decrease);
      const cart = getCart();
      const item = cart.find(i => i.cartId === id);
      if (item && item.qty > 1) item.qty--; // quantity must remain at least 1
      saveCart(cart);
      renderCart();
    });
  });
}

renderCart();
