// =================== Vira watchlist and cart ======================= //
/* -------------------- POPUPS -------------------- */
let viraWatchPopup = null;
let viraCartPopup = null;

function createPopups() {
  if (!viraWatchPopup) {
    viraWatchPopup = document.createElement("div");
    viraWatchPopup.className = "popup";
    viraWatchPopup.id = "viraWatchPopup";
    viraWatchPopup.innerHTML = "<h3>Watchlist</h3><ul id='viraWatchList'></ul>";
    document.body.appendChild(viraWatchPopup);
  }
  if (!viraCartPopup) {
    viraCartPopup = document.createElement("div");
    viraCartPopup.className = "popup";
    viraCartPopup.id = "viraCartPopup";
    viraCartPopup.innerHTML = "<h3>Cart</h3><ul id='viraCartList'></ul>";
    document.body.appendChild(viraCartPopup);
  }
}

function renderLists() {
  createPopups();
  const wl = document.getElementById("viraWatchList");
  const cl = document.getElementById("viraCartList");
  wl.innerHTML = "";
  cl.innerHTML = "";

  if (viraWatchlist.size === 0) {
    wl.innerHTML = "<li style='opacity:.8'>No items in Watchlist</li>";
  }
  if (viraCart.size === 0) {
    cl.innerHTML = "<li style='opacity:.8'>No items in Cart</li>";
  }

  viraWatchlist.forEach((id) => {
    const prod = products.find((p) => p.id === id);
    if (prod) wl.innerHTML += `<li>${prod.name} — <strong>${fmtPrice(prod.price)}</strong></li>`;
  });

  viraCart.forEach((id) => {
    const prod = products.find((p) => p.id === id);
    if (prod) cl.innerHTML += `<li>${prod.name} — <strong>${fmtPrice(prod.price)}</strong></li>`;
  });
}

function togglePopup(popup) {
  if (!popup) return;
  popup.style.display = popup.style.display === "block" ? "none" : "block";
}

if (viraWatchIcon) {
  viraWatchIcon.addEventListener("click", (e) => {
    e.preventDefault();
    renderLists();
    togglePopup(viraWatchPopup);
    if (viraCartPopup) viraCartPopup.style.display = "none";
  });
}
if (viraCartIcon) {
  viraCartIcon.addEventListener("click", (e) => {
    e.preventDefault();
    renderLists();
    togglePopup(viraCartPopup);
    if (viraWatchPopup) viraWatchPopup.style.display = "none";
  });
}

// Close popups if clicked outside
document.addEventListener("click", (e) => {
  if (viraWatchPopup && !viraWatchPopup.contains(e.target) && viraWatchIcon && !viraWatchIcon.contains(e.target)) {
    viraWatchPopup.style.display = "none";
  }
  if (viraCartPopup && !viraCartPopup.contains(e.target) && viraCartIcon && !viraCartIcon.contains(e.target)) {
    viraCartPopup.style.display = "none";
  }
});

/* ============================= Vira watchlist & cart ======================= */
document.addEventListener("DOMContentLoaded", () => {
  const viraWatchlist = new Set();
  const viraCart = new Set();

  const grid = document.getElementById("productsGrid");
  const viraWatchIcon = document.getElementById("watchIcon");
  const viraCartIcon = document.getElementById("cartIcon");
  const viraWatchCount = document.getElementById("watchCount");
  const viraCartCount = document.getElementById("cartCount");

  /* update counts */
  function updateCounts() {
    viraWatchCount.textContent = viraWatchlist.size;
    viraCartCount.textContent = viraCart.size;
  }

  /* create popups */
  const viraWatchPopup = document.createElement("div");
  viraWatchPopup.className = "popup";
  viraWatchPopup.id = "viraWatchPopup";
  viraWatchPopup.innerHTML = "<h3>Watchlist</h3><ul id='viraWatchList'></ul>";
  document.body.appendChild(viraWatchPopup);

  const viraCartPopup = document.createElement("div");
  viraCartPopup.className = "popup";
  viraCartPopup.id = "viraCartPopup";
  viraCartPopup.innerHTML = "<h3>Cart</h3><ul id='viraCartList'></ul>";
  document.body.appendChild(viraCartPopup);

  /* render popup lists */
  function renderLists() {
    const wl = document.getElementById("viraWatchList");
    const cl = document.getElementById("viraCartList");
    wl.innerHTML = "";
    cl.innerHTML = "";

    if (viraWatchlist.size === 0) {
      wl.innerHTML = "<li>No items in Watchlist</li>";
    } else {
      viraWatchlist.forEach((id) => {
        const item = document.querySelector(`[data-id="${id}"] h3`).textContent;
        wl.innerHTML += `<li>${item}</li>`;
      });
    }

    if (viraCart.size === 0) {
      cl.innerHTML = "<li>No items in Cart</li>";
    } else {
      viraCart.forEach((id) => {
        const item = document.querySelector(`[data-id="${id}"] h3`).textContent;
        cl.innerHTML += `<li>${item}</li>`;
      });
    }
  }

  /* toggle popups */
  function togglePopup(popup) {
    popup.style.display = popup.style.display === "block" ? "none" : "block";
  }

  viraWatchIcon.addEventListener("click", (e) => {
    e.preventDefault();
    renderLists();
    togglePopup(viraWatchPopup);
    viraCartPopup.style.display = "none";
  });

  viraCartIcon.addEventListener("click", (e) => {
    e.preventDefault();
    renderLists();
    togglePopup(viraCartPopup);
    viraWatchPopup.style.display = "none";
  });

  /* click buttons in product cards */
  grid.addEventListener("click", (e) => {
    // Heart button
    if (e.target.closest(".heart")) {
      const card = e.target.closest(".dresses-product-card");
      const id = card.dataset.id;
      const btn = card.querySelector(".heart i");

      if (viraWatchlist.has(id)) {
        viraWatchlist.delete(id);
        btn.className = "fa-regular fa-heart"; // outline again
      } else {
        viraWatchlist.add(id);
        btn.className = "fa-solid fa-heart"; // filled when added
      }
      updateCounts();
    }

    // Cart button
    if (e.target.closest(".cart")) {
      const card = e.target.closest(".dresses-product-card");
      const id = card.dataset.id;
      const btn = card.querySelector(".cart");

      if (viraCart.has(id)) {
        viraCart.delete(id);
        btn.style.background = "rgba(77, 255, 0, 0.1)"; // reset background
      } else {
        viraCart.add(id);
        btn.style.background = "#ffd700ff"; // highlight when added
      }
      updateCounts();
    }
  });

  /* close popups when clicking outside */
  document.addEventListener("click", (e) => {
    if (!viraWatchPopup.contains(e.target) && !viraWatchIcon.contains(e.target)) {
      viraWatchPopup.style.display = "none";
    }
    if (!viraCartPopup.contains(e.target) && !viraCartIcon.contains(e.target)) {
      viraCartPopup.style.display = "none";
    }
  });
});
