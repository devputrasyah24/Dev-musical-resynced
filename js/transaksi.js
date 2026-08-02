/* =========================================================
   Dev Musical — Logika Halaman Transaksi
   Menampilkan isi keranjang dan menghitung total belanja
   secara realtime (subtotal, ongkir, dan total akhir).
   ========================================================= */

const ONGKIR = 50000; // biaya kirim flat untuk simulasi

function renderCartPage(){
  const cart = getCart();
  const tableBody = document.getElementById("cartBody");
  const emptyState = document.getElementById("emptyCart");
  const tableWrap = document.getElementById("cartTableWrap");

  if(cart.length === 0){
    if(tableWrap) tableWrap.style.display = "none";
    if(emptyState) emptyState.style.display = "block";
    updateSummary(0);
    return;
  }

  if(tableWrap) tableWrap.style.display = "block";
  if(emptyState) emptyState.style.display = "none";

  tableBody.innerHTML = cart.map(item => `
    <tr>
      <td>
        <div class="cart-item-name">
          <img src="${item.img}" alt="${item.nama}">
          <div class="meta">
            <strong>${item.nama}</strong>
            <span>${item.kategori}</span>
          </div>
        </div>
      </td>
      <td>${formatRupiah(item.harga)}</td>
      <td>
        <div class="qty-cell">
          <button onclick="handleQtyChange('${item.id}', -1)" aria-label="Kurangi jumlah">−</button>
          <span>${item.qty}</span>
          <button onclick="handleQtyChange('${item.id}', 1)" aria-label="Tambah jumlah">+</button>
        </div>
      </td>
      <td>${formatRupiah(item.harga * item.qty)}</td>
      <td><button class="remove-btn" onclick="handleRemove('${item.id}')">Hapus</button></td>
    </tr>
  `).join("");

  const subtotal = cartTotal();
  updateSummary(subtotal);
}

function updateSummary(subtotal){
  const ongkir = subtotal > 0 ? ONGKIR : 0;
  const total = subtotal + ongkir;

  document.getElementById("sumSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("sumOngkir").textContent = formatRupiah(ongkir);
  document.getElementById("sumTotal").textContent = formatRupiah(total);

  const checkoutBtn = document.getElementById("checkoutBtn");
  if(checkoutBtn){
    checkoutBtn.disabled = subtotal === 0;
    checkoutBtn.style.opacity = subtotal === 0 ? .5 : 1;
    checkoutBtn.style.cursor = subtotal === 0 ? "not-allowed" : "pointer";
  }
}

function handleQtyChange(productId, delta){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if(!item) return;
  updateQty(productId, item.qty + delta);
  renderCartPage();
}

function handleRemove(productId){
  removeFromCart(productId);
  renderCartPage();
}

function handleCheckout(){
  const cart = getCart();
  if(cart.length === 0) return;
  showToast("Terima kasih! Pesanan Anda sedang diproses.");
  saveCart([]);
  setTimeout(renderCartPage, 300);
}

document.addEventListener("DOMContentLoaded", renderCartPage);
