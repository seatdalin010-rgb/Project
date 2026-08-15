/* ============================================================
   Angkor Table — menu.js
   Renders food cards from MENU_DATA, and implements search,
   category + attribute filters, sorting and an empty-state UI.
   ============================================================ */

const state = {
  search: "",
  category: "All",
  veg: "all",
  maxPrice: 0,
  minRating: 0,
  availableOnly: false,
  sort: "default"
};

const grid = document.getElementById("menu-grid");
const emptyState = document.getElementById("empty-state");
const resultCount = document.getElementById("result-count");
const chipsWrap = document.getElementById("category-chips");

/* ---------- build category chips from data ---------- */
function renderChips() {
  const cats = ["All", ...CATEGORIES];
  chipsWrap.innerHTML = cats.map(cat =>
    `<button class="chip${cat === state.category ? " active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");
  chipsWrap.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.cat;
      renderChips();
      renderMenu();
    });
  });
}

/* ---------- filter + sort + render ---------- */
function getFilteredData() {
  let items = MENU_DATA.filter(f => {
    const q = state.search.trim().toLowerCase();
    const matchesSearch = !q ||
      f.name.toLowerCase().includes(q) ||
      f.ingredients.some(ing => ing.toLowerCase().includes(q));
    const matchesCategory = state.category === "All" || f.category === state.category;
    const matchesVeg = state.veg === "all" || (state.veg === "veg" && f.vegetarian);
    const matchesPrice = state.maxPrice === 0 || f.price <= state.maxPrice;
    const matchesRating = f.rating >= state.minRating;
    const matchesAvailable = !state.availableOnly || f.available;
    return matchesSearch && matchesCategory && matchesVeg && matchesPrice && matchesRating && matchesAvailable;
  });

  switch (state.sort) {
    case "price-asc": items.sort((a, b) => a.price - b.price); break;
    case "price-desc": items.sort((a, b) => b.price - a.price); break;
    case "popular": items.sort((a, b) => (b.popular === true) - (a.popular === true)); break;
    case "rating": items.sort((a, b) => b.rating - a.rating); break;
  }
  return items;
}

function renderMenu() {
  const items = getFilteredData();
  resultCount.textContent = `${items.length} dish${items.length === 1 ? "" : "es"} found`;

  if (items.length === 0) {
    grid.style.display = "none";
    emptyState.style.display = "block";
    return;
  }
  grid.style.display = "grid";
  emptyState.style.display = "none";

  grid.innerHTML = items.map(f => `
    <a href="food-detail.html?id=${f.id}" class="food-card">
      <div class="thumb">
        ${f.popular ? '<span class="badge-pop">Popular</span>' : ""}
        ${f.image}
        ${!f.available ? '<span class="badge-unavail">Sold out</span>' : ""}
      </div>
      <div class="body">
        <p class="cat">${f.category}${f.vegetarian ? " • Vegetarian" : ""}</p>
        <h4>${f.name}</h4>
        <p class="desc">${f.description}</p>
        <div class="meta-row">
          <span class="rating">⭐ ${f.rating}</span>
          <span class="price">${formatPrice(f.price)}</span>
        </div>
      </div>
    </a>
  `).join("");
}

/* ---------- wire up controls ---------- */
document.getElementById("search-input").addEventListener("input", e => {
  state.search = e.target.value;
  renderMenu();
});
document.getElementById("filter-veg").addEventListener("change", e => {
  state.veg = e.target.value;
  renderMenu();
});
document.getElementById("filter-price").addEventListener("change", e => {
  state.maxPrice = Number(e.target.value);
  renderMenu();
});
document.getElementById("filter-rating").addEventListener("change", e => {
  state.minRating = Number(e.target.value);
  renderMenu();
});
document.getElementById("filter-available").addEventListener("change", e => {
  state.availableOnly = e.target.checked;
  renderMenu();
});
document.getElementById("sort-by").addEventListener("change", e => {
  state.sort = e.target.value;
  renderMenu();
});
document.getElementById("clear-filters-btn").addEventListener("click", () => {
  state.search = ""; state.category = "All"; state.veg = "all";
  state.maxPrice = 0; state.minRating = 0; state.availableOnly = false; state.sort = "default";
  document.getElementById("search-input").value = "";
  document.getElementById("filter-veg").value = "all";
  document.getElementById("filter-price").value = "0";
  document.getElementById("filter-rating").value = "0";
  document.getElementById("filter-available").checked = false;
  document.getElementById("sort-by").value = "default";
  renderChips();
  renderMenu();
});

/* ---------- pick up ?category= from the URL (linked from Home) ---------- */
const urlParams = new URLSearchParams(window.location.search);
const preselectCategory = urlParams.get("category");
if (preselectCategory && CATEGORIES.includes(preselectCategory)) {
  state.category = preselectCategory;
}

renderChips();
renderMenu();
