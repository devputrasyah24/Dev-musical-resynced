/* =========================================================
   Dev Musical — Logika Halaman Katalog
   Render grid produk, pencarian, dan modal detail.
   ========================================================= */

let activeProduct = null;
let modalQty = 1;

function renderProductGrid(list){
  const grid = document.getElementById("productGrid");
  if(!grid) return;

  if(list.length === 0){
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--ink-soft);padding:40px 0;">
      Produk tidak ditemukan.
    </p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-thumb">
        <span class="price-tag">${formatRupiah(p.harga)}</span>
        <img src="${p.img}" alt="${p.nama}">
      </div>
      <div class="product-info">
        <span class="product-cat">${p.kategori}</span>
        <h3>${p.nama}</h3>
        <span class="stock">${p.stok}</span>
      </div>
      <div class="product-actions">
        <button class="btn-small" onclick="openModal('${p.id}')">Detail</button>
        <button class="btn-small primary" onclick="addToCart('${p.id}', 1)">+ Keranjang</button>
      </div>
    </div>
  `).join("");
}

function openModal(productId){
  activeProduct = PRODUCTS.find(p => p.id === productId);
  if(!activeProduct) return;
  modalQty = 1;

  document.getElementById("modalImg").src = activeProduct.img;
  document.getElementById("modalImg").alt = activeProduct.nama;
  document.getElementById("modalCat").textContent = activeProduct.kategori;
  document.getElementById("modalName").textContent = activeProduct.nama;
  document.getElementById("modalPrice").textContent = formatRupiah(activeProduct.harga);
  document.getElementById("modalDesc").textContent = activeProduct.deskripsi;
  document.getElementById("modalQty").textContent = modalQty;

  document.getElementById("modalOverlay").classList.add("open");
}

function closeModal(){
  document.getElementById("modalOverlay").classList.remove("open");
  activeProduct = null;
}

function changeModalQty(delta){
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById("modalQty").textContent = modalQty;
}

function addModalToCart(){
  if(!activeProduct) return;
  addToCart(activeProduct.id, modalQty);
  closeModal();
}

function filterProducts(query){
  query = query.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p =>
    p.nama.toLowerCase().includes(query) ||
    p.kategori.toLowerCase().includes(query)
  );
  renderProductGrid(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProductGrid(PRODUCTS);

  const searchInput = document.getElementById("searchInput");
  if(searchInput){
    searchInput.addEventListener("input", (e) => filterProducts(e.target.value));
  }

  const overlay = document.getElementById("modalOverlay");
  if(overlay){
    overlay.addEventListener("click", (e) => {
      if(e.target === overlay) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeModal();
  });
});
