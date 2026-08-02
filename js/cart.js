/* =========================================================
   Dev Musical — Manajemen Keranjang
   Keranjang disimpan di localStorage supaya isinya tetap ada
   saat pindah halaman (katalog -> transaksi).
   ========================================================= */

const CART_KEY = "devmusical_cart";

function getCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error("Gagal membaca keranjang:", e);
    return [];
  }
}

function saveCart(cart){
  try{
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }catch(e){
    console.error("Gagal menyimpan keranjang:", e);
  }
  updateCartBadge();
}

function addToCart(productId, qty){
  qty = qty || 1;
  const product = PRODUCTS.find(p => p.id === productId);
  if(!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if(existing){
    existing.qty += qty;
  }else{
    cart.push({
      id: product.id,
      nama: product.nama,
      harga: product.harga,
      img: product.img,
      kategori: product.kategori,
      qty: qty
    });
  }
  saveCart(cart);
  showToast(`"${product.nama}" ditambahkan ke keranjang`);
}

function removeFromCart(productId){
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
}

function updateQty(productId, newQty){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if(!item) return;
  item.qty = Math.max(1, newQty);
  saveCart(cart);
}

function cartCount(){
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal(){
  return getCart().reduce((sum, item) => sum + (item.harga * item.qty), 0);
}

function updateCartBadge(){
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount();
  });
}

/* ---------- Toast notifikasi ---------- */
let toastTimer = null;
function showToast(message){
  let toast = document.querySelector(".toast");
  if(!toast){
    toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="dot"></span><span class="toast-text"></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector(".toast-text").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Navigasi mobile ---------- */
function initNav(){
  const burger = document.querySelector(".burger");
  const links = document.querySelector(".nav-links");
  if(burger && links){
    burger.addEventListener("click", () => links.classList.toggle("open"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  initNav();
});
