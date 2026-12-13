// Data Produk Rijal Bakery
const IMG = {
  cake: "images/cake.jpg",
  bread: "images/bread.jpg",
  pastry: "images/pastry.jpg",
  croissant: "images/croissant.jpg",
};

const PRODUK = [
  { id: 1, nama: "Al-Fitr 1", kat: "Parcel", harga: 240000, desk: "Parcel kue kering spesial berisi 3 toples nastar, kastengel, dan putri salju.", img: IMG.pastry, spesial: true },
  { id: 2, nama: "Al-Fitr 2", kat: "Parcel", harga: 350000, desk: "Parcel eksklusif 4 toples kue kering pilihan dengan kemasan pita emas.", img: IMG.cake, spesial: true },
  { id: 3, nama: "Lentera 1", kat: "Parcel", harga: 495000, desk: "Hantaran premium berisi lapis legit, brownies almond, dan kue kering.", img: IMG.pastry, spesial: true },
  { id: 4, nama: "Lentera 2", kat: "Parcel", harga: 725000, desk: "Parcel keluarga besar dengan 6 varian kue kering dan cake klasik.", img: IMG.cake, spesial: true },
  { id: 5, nama: "Lentera 3", kat: "Parcel", harga: 950000, desk: "Hantaran mewah 2 tingkat dengan aneka cookies dan sirup artisan.", img: IMG.pastry, spesial: true },
  { id: 6, nama: "Al-Fitr Royal", kat: "Parcel", harga: 1495000, desk: "Paket parcel paling lengkap untuk relasi dan keluarga tercinta.", img: IMG.cake, spesial: true },
  { id: 7, nama: "Chocolate Fruit Tart", kat: "Tart", harga: 220000, desk: "Tart cokelat ganache lembut dengan topping stroberi, persik, dan kiwi segar.", img: IMG.cake, spesial: false },
  { id: 8, nama: "Black Forest Classic", kat: "Tart", harga: 195000, desk: "Sponge cokelat lembut berlapis krim segar, ceri hitam, dan serutan cokelat.", img: IMG.pastry, spesial: false },
  { id: 9, nama: "Tiramisu Cake Box", kat: "Cake Box", harga: 65000, desk: "Dessert box tiramisu dengan krim mascarpone lembut dan aroma kopi espresso.", img: IMG.cake, spesial: false },
  { id: 10, nama: "Red Velvet Box", kat: "Cake Box", harga: 68000, desk: "Cake red velvet lembap berpadu cream cheese frosting yang ringan.", img: IMG.pastry, spesial: false },
  { id: 11, nama: "Chiffon Pandan", kat: "Chiffon", harga: 48000, desk: "Chiffon cake super lembut dengan ekstrak pandan asli dan santan gurih.", img: IMG.bread, spesial: false },
  { id: 12, nama: "Chiffon Keju", kat: "Chiffon", harga: 52000, desk: "Chiffon lembut tabur keju cheddar parut melimpah di bagian atas.", img: IMG.croissant, spesial: false },
  { id: 13, nama: "Roti Sobek Cokelat Keju", kat: "Roti Sobek", harga: 24000, desk: "Roti sobek empuk isi pasta cokelat lumer dan keju gurih.", img: IMG.bread, spesial: false },
  { id: 14, nama: "Roti Sobek Srikaya", kat: "Roti Sobek", harga: 22000, desk: "Roti sobek hangat dengan isian selai srikaya pandan buatan sendiri.", img: IMG.croissant, spesial: false },
  { id: 15, nama: "Roti Tawar Original", kat: "Roti Tawar", harga: 16000, desk: "Roti tawar susu lembut tanpa pengawet, cocok untuk sarapan keluarga.", img: IMG.bread, spesial: false },
  { id: 16, nama: "Roti Tawar Gandum", kat: "Roti Tawar", harga: 19000, desk: "Roti tawar gandum utuh tinggi serat dengan tekstur lembut.", img: IMG.bread, spesial: false },
  { id: 17, nama: "Soft Bread Abon Sapi", kat: "Soft Bread", harga: 14000, desk: "Roti manis lembut dengan olesan mayo gurih dan abon sapi pilihan.", img: IMG.croissant, spesial: false },
  { id: 18, nama: "Butter Croissant", kat: "Soft Bread", harga: 18000, desk: "Croissant berlapis renyah dengan mentega premium yang harum.", img: IMG.croissant, spesial: false },
  { id: 19, nama: "Donat Kentang Cokelat", kat: "Donat", harga: 9000, desk: "Donat kentang empuk berlapis cokelat hitam mengilap.", img: IMG.pastry, spesial: false },
  { id: 20, nama: "Donat Gula Halus", kat: "Donat", harga: 7500, desk: "Donat klasik lembut dengan taburan gula halus manis ringan.", img: IMG.croissant, spesial: false },
  { id: 21, nama: "Brownies Panggang Almond", kat: "Brownies", harga: 55000, desk: "Brownies fudgy cokelat pekat dengan taburan kacang almond panggang.", img: IMG.cake, spesial: false },
  { id: 22, nama: "Brownies Kukus Keju", kat: "Brownies", harga: 48000, desk: "Brownies kukus lembut berlapis krim keju di tengahnya.", img: IMG.pastry, spesial: false },
];

const rp = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("rijal_bakery_cart")) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem("rijal_bakery_cart", JSON.stringify(cart));
  } catch (e) {}
  updateBadge();
}

function updateBadge() {
  let total = 0;
  for (const item of getCart()) total += item.qty;
  $("#badge").text(total);
}

function toast(msg) {
  $("#toast").text(msg).stop(true, true).fadeIn(200).delay(1800).fadeOut(400);
}

function tambahKeKeranjang(id, qty = 1) {
  const produk = PRODUK.find((p) => p.id === id);
  if (!produk) return;
  const cart = getCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 50);
  } else {
    cart.push({ id, qty });
  }
  saveCart(cart);
  toast(produk.nama + " ditambahkan ke keranjang");
}

function createProductCardHTML(p) {
  return `
    <div class="col-lg-4 col-md-6 special-grid" data-kat="${p.kat}" data-nama="${p.nama.toLowerCase()}">
      <div class="gallery-single fix">
        <img src="${p.img}" alt="${p.nama}" loading="lazy" />
        <div class="why-text">
          <h4>${p.nama}</h4>
          <p>${p.desk}</p>
          <div class="why-text-footer">
            <h5>${rp(p.harga)}</h5>
            <button type="button" class="btn-card-add" data-add-id="${p.id}">+ Belanja</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== Hero Slider =====
function initSlider() {
  const slider = document.getElementById("slides");
  if (!slider) return;
  const slides = slider.querySelectorAll(".slides-container li");
  const dotsWrap = slider.querySelector(".slides-pagination");
  let current = 0;
  let timer = null;

  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Slide " + (idx + 1));
    if (idx === 0) dot.classList.add("current");
    dot.addEventListener("click", () => {
      goTo(idx);
      resetTimer();
    });
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll("button");

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("current");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("current");
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  slider.querySelector(".next").addEventListener("click", (e) => {
    e.preventDefault();
    goTo(current + 1);
    resetTimer();
  });

  slider.querySelector(".prev").addEventListener("click", (e) => {
    e.preventDefault();
    goTo(current - 1);
    resetTimer();
  });

  resetTimer();
}

// ===== Special Menu (Home & Tentang Kami) =====
function initSpecialMenu() {
  const container = document.getElementById("special-list");
  if (!container) return;
  const specials = PRODUK.filter((p) => p.spesial);
  container.innerHTML = specials.map(createProductCardHTML).join("");
}

// ===== Full Menu Page =====
function initMenu() {
  const grid = document.getElementById("menu-list");
  const filterWrap = document.getElementById("menu-filter");
  if (!grid || !filterWrap) return;

  const kategoriList = ["Semua", ...new Set(PRODUK.map((p) => p.kat))];
  filterWrap.innerHTML = kategoriList
    .map((k, idx) => `<button type="button" class="${idx === 0 ? "active" : ""}" data-filter="${k}">${k}</button>`)
    .join("");

  function renderGrid(kat, query = "") {
    const q = query.trim().toLowerCase();
    const filtered = PRODUK.filter((p) => {
      const matchKat = kat === "Semua" || p.kat === kat;
      const matchQuery = !q || p.nama.toLowerCase().includes(q) || p.desk.toLowerCase().includes(q);
      return matchKat && matchQuery;
    });

    grid.innerHTML = filtered.length
      ? filtered.map(createProductCardHTML).join("")
      : `<div class="col-12 text-center py-5"><p class="lead">Menu tidak ditemukan untuk pencarian "${query}".</p></div>`;
  }

  let activeKat = "Semua";
  renderGrid(activeKat);

  filterWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    filterWrap.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeKat = btn.dataset.filter;
    renderGrid(activeKat, $("#menu-search").val() || "");
  });

  $("#menu-search").on("input", function () {
    renderGrid(activeKat, $(this).val());
  });
}

// ===== Gallery Lightbox =====
function initLightbox() {
  const links = document.querySelectorAll(".tz-gallery .lightbox");
  if (!links.length) return;

  const modal = document.createElement("div");
  modal.className = "lightbox-modal";
  modal.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Tutup">&times;</button>
    <img src="" alt="Preview Gallery" />
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector("img");
  const closeBtn = modal.querySelector(".lightbox-close");

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const img = link.querySelector("img");
      modalImg.src = link.getAttribute("href") || img.src;
      modalImg.alt = img ? img.alt : "Gallery Rijal Bakery";
      modal.classList.add("open");
    });
  });

  const closeModal = () => modal.classList.remove("open");
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ===== Belanja / Keranjang Page =====
function initBelanja() {
  const tbody = document.getElementById("isi-keranjang");
  if (!tbody) return;

  let ringkasan = { sub: 0, dis: 0, tot: 0 };

  function renderCart() {
    const cart = getCart();
    let sub = 0;
    let html = "";

    cart.forEach((item, idx) => {
      const p = PRODUK.find((x) => x.id === item.id);
      if (!p) return;
      const subtotal = p.harga * item.qty;
      sub += subtotal;
      html += `
        <tr>
          <td><strong>${p.nama}</strong><br><small class="text-muted">${p.kat}</small></td>
          <td>${rp(p.harga)}</td>
          <td>
            <button type="button" class="cart-qty-btn" data-idx="${idx}" data-delta="-1" aria-label="Kurangi">-</button>
            <span class="mx-2">${item.qty}</span>
            <button type="button" class="cart-qty-btn" data-idx="${idx}" data-delta="1" aria-label="Tambah">+</button>
          </td>
          <td>${rp(subtotal)}</td>
          <td><button type="button" class="cart-qty-btn" data-idx="${idx}" data-delta="0" aria-label="Hapus">&times;</button></td>
        </tr>
      `;
    });

    tbody.innerHTML =
      html ||
      '<tr><td colspan="5" class="text-center py-4">Keranjang masih kosong. <a href="menu.html" style="color:#6f422e;font-weight:600;">Lihat Menu Rijal Bakery</a></td></tr>';

    const dis = sub >= 100000 ? sub * 0.1 : 0;
    const tot = sub - dis;
    ringkasan = { sub, dis, tot };
    $("#sub").text(rp(sub));
    $("#dis").text("-" + rp(dis));
    $("#tot").text(rp(tot));
  }

  renderCart();

  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const cart = getCart();
    const idx = parseInt(btn.dataset.idx, 10);
    const delta = parseInt(btn.dataset.delta, 10);
    if (delta === 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty += delta;
      if (cart[idx].qty < 1) cart.splice(idx, 1);
      else if (cart[idx].qty > 50) cart[idx].qty = 50;
    }
    saveCart(cart);
    renderCart();
  });

  const tglInput = document.getElementById("tgl");
  const today = new Date().toISOString().slice(0, 10);
  if (tglInput) tglInput.min = today;

  const form = document.getElementById("form-pesan");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      const cek = (id, valid, pesan) => {
        document.getElementById("e-" + id).textContent = valid ? "" : pesan;
        if (!valid) ok = false;
      };

      const nama = document.getElementById("nama").value.trim();
      const hp = document.getElementById("hp").value.trim();
      const alamat = document.getElementById("alamat").value.trim();
      const tgl = document.getElementById("tgl").value;

      cek("nama", nama.length >= 3, "Nama minimal 3 karakter.");
      cek("hp", /^(08|\+628)[0-9]{8,11}$/.test(hp), "Masukkan nomor HP valid, mis. 081234567890.");
      cek("alamat", alamat.length >= 10, "Alamat lengkap minimal 10 karakter.");
      cek("tgl", tgl !== "" && tgl >= today, "Pilih tanggal hari ini atau setelahnya.");

      const cart = getCart();
      if (cart.length === 0) {
        toast("Keranjang masih kosong. Silakan pilih menu terlebih dahulu.");
        ok = false;
      }
      if (!ok) return;

      let itemsHTML = "";
      for (const item of cart) {
        const p = PRODUK.find((x) => x.id === item.id);
        if (p) itemsHTML += `<li>${p.nama} x${item.qty} = ${rp(p.harga * item.qty)}</li>`;
      }

      const struk = document.getElementById("struk");
      struk.innerHTML = `
        <h4 style="color:#6f422e;">Pesanan Diterima</h4>
        <p class="mb-1">Atas nama: <strong id="s-nama"></strong></p>
        <p class="mb-2">Tanggal ambil/antar: <strong id="s-tgl"></strong></p>
        <ul class="mb-2">${itemsHTML}</ul>
        <p class="mb-1">Diskon: ${rp(ringkasan.dis)}</p>
        <p class="mb-0" style="font-size:18px;color:#6f422e;"><strong>Total Bayar: ${rp(ringkasan.tot)}</strong></p>
      `;
      struk.querySelector("#s-nama").textContent = nama;
      struk.querySelector("#s-tgl").textContent = tgl;
      struk.hidden = false;

      saveCart([]);
      renderCart();
      form.reset();
      toast("Pesanan berhasil dikirim!");
    });
  }
}

// ===== Global Events =====
$(document).ready(function () {
  updateBadge();
  initSlider();
  initSpecialMenu();
  initMenu();
  initLightbox();
  initBelanja();

  // Delegated Add to Cart on any product card
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (!btn) return;
    tambahKeKeranjang(parseInt(btn.dataset.addId, 10), 1);
  });

  // Back to top button
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 120) {
      $("#back-to-top").fadeIn(200);
    } else {
      $("#back-to-top").fadeOut(200);
    }
  });

  $("#back-to-top").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});
