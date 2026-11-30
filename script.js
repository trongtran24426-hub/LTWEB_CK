"use strict";

const CART_KEY = "mysticMoonCart";
const ORDERS_KEY = "mysticMoonOrders";
const PRODUCTS_KEY = window.CaiTiemTarotCatalog.storageKey;
const escapeHTML = window.CaiTiemTarotCatalog.escapeHTML;
const grid = document.querySelector("#product-grid");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const cartContent = document.querySelector("#cart-content");
const drawerFooter = document.querySelector("#drawer-footer");
const modalLayer = document.querySelector("#modal-layer");
const dialogContent = document.querySelector("#dialog-content");
const toastRegion = document.querySelector("#toast-region");
let activeCategory = "all";
let products = window.CaiTiemTarotCatalog.load();
let cart = loadCart();
let toastTimer;

function loadCart() {
  // Đọc giỏ hàng từ trình duyệt và chỉ khôi phục những sản phẩm còn hợp lệ.
  try {
    const stored = localStorage.getItem(CART_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new TypeError("Dữ liệu giỏ hàng không hợp lệ.");
    return parsed.filter((item) =>
      item && products.some((product) => product.id === item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch (error) {
    console.error("Không thể đọc giỏ hàng đã lưu:", error);
    return [];
  }
}

function saveCart() {
  // Lưu trạng thái giỏ hàng để vẫn còn sau khi tải lại trang.
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    return true;
  } catch (error) {
    console.error("Không thể lưu giỏ hàng:", error);
    showToast("Không thể lưu giỏ hàng trên trình duyệt này.", true);
    return false;
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}

function getProduct(id) {
  return products.find((product) => product.id === id);
}

function renderProducts() {
  const search = document.querySelector("#product-search").value.trim().toLocaleLowerCase("vi");
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.description} ${product.categoryName}`.toLocaleLowerCase("vi").includes(search);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-media">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ""}
        <button class="quick-add" type="button" data-add="${escapeHTML(product.id)}">Thêm vào giỏ hàng <span aria-hidden="true">+</span></button>
      </div>
      <div class="product-info">
        <p class="product-category">${escapeHTML(product.categoryName)}</p>
        <h3 class="product-title"><a href="#product-${escapeHTML(product.id)}" data-detail="${escapeHTML(product.id)}">${escapeHTML(product.name)}</a></h3>
        <p class="product-description">${escapeHTML(product.description)}</p>
        <div class="product-card-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="view-detail" type="button" data-detail="${escapeHTML(product.id)}">Xem chi tiết</button>
        </div>
      </div>
    </article>
  `).join("");
  document.querySelector("#empty-search").classList.toggle("hidden", filtered.length !== 0);
}

function renderCategories() {
  const categories = [...new Map(products.map((product) => [product.category, product.categoryName])).entries()];
  const categoryList = document.querySelector("#category-list");
  if (activeCategory !== "all" && !categories.some(([category]) => category === activeCategory)) {
    activeCategory = "all";
  }
  categoryList.innerHTML = `
    <button class="category-chip${activeCategory === "all" ? " active" : ""}" type="button" data-category="all">Tất cả</button>
    ${categories.map(([category, name]) => `
      <button class="category-chip${activeCategory === category ? " active" : ""}" type="button" data-category="${escapeHTML(category)}">${escapeHTML(name)}</button>
    `).join("")}`;
}

function cartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((total, item) => total + getProduct(item.id).price * item.quantity, 0);
}

function renderCart() {
  const count = cartQuantity();
  document.querySelector(".cart-count").textContent = count;
  document.querySelector(".drawer-count").textContent = `(${count})`;

  if (!cart.length) {
    cartContent.innerHTML = `
      <div class="cart-empty">
        <span class="empty-moon" aria-hidden="true">☾</span>
        <h3>Giỏ hàng đang trống</h3>
        <p>Đi tìm một món đồ nhỏ dành riêng cho bạn nhé.</p>
        <button class="button button-dark continue-shopping" type="button">Tiếp tục mua sắm</button>
      </div>`;
    drawerFooter.innerHTML = "";
    return;
  }

  cartContent.innerHTML = cart.map((item) => {
    const product = getProduct(item.id);
    return `
      <article class="cart-item">
        <img src="${escapeHTML(product.image)}" alt="">
        <div>
          <h3 class="cart-item-name">${escapeHTML(product.name)}</h3>
          <p class="cart-item-price">${formatPrice(product.price)} · Thành tiền ${formatPrice(product.price * item.quantity)}</p>
          <div class="quantity-control" aria-label="Số lượng ${escapeHTML(product.name)}">
            <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="-1" aria-label="Giảm số lượng">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="${escapeHTML(product.id)}" data-change="1" aria-label="Tăng số lượng">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-remove="${escapeHTML(product.id)}" aria-label="Xóa ${escapeHTML(product.name)}">×</button>
      </article>`;
  }).join("");
  drawerFooter.innerHTML = `
    <div class="cart-subtotal"><span>Tạm tính</span><strong>${formatPrice(cartTotal())}</strong></div>
    <p class="shipping-note">Phí vận chuyển sẽ được xác nhận khi đặt hàng.</p>
    <button class="button button-dark checkout-trigger" type="button">Tiến hành thanh toán <span aria-hidden="true">→</span></button>
    <button class="clear-cart" type="button">Xóa toàn bộ giỏ hàng</button>`;
}

function showToast(message, isError) {
  window.clearTimeout(toastTimer);
  toastRegion.innerHTML = `<div class="toast${isError ? " error" : ""}" role="status">${message}</div>`;
  toastTimer = window.setTimeout(() => { toastRegion.innerHTML = ""; }, 3200);
}

function openCart() {
  renderCart();
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("visible");
  document.body.classList.add("no-scroll");
  document.querySelector(".close-cart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("visible");
  document.body.classList.remove("no-scroll");
}

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  if (!saveCart()) {
    if (existing) existing.quantity -= 1;
    else cart = cart.filter((item) => item.id !== id);
    return;
  }
  renderCart();
  showToast(`Đã thêm “${product.name}” vào giỏ hàng.`);
}

function changeQuantity(id, amount) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  if (item.quantity + amount < 1) {
    removeFromCart(id);
    return;
  }
  item.quantity += amount;
  if (!saveCart()) {
    item.quantity -= amount;
    return;
  }
  renderCart();
}

function removeFromCart(id) {
  const product = getProduct(id);
  const previousCart = cart;
  cart = cart.filter((item) => item.id !== id);
  if (!saveCart()) {
    cart = previousCart;
    return;
  }
  renderCart();
  showToast(`Đã xóa “${product.name}” khỏi giỏ hàng.`);
}

function clearCart() {
  const previousCart = cart;
  cart = [];
  if (!saveCart()) {
    cart = previousCart;
    return;
  }
  renderCart();
  showToast("Đã xóa toàn bộ sản phẩm khỏi giỏ hàng.");
}

function openModal(content) {
  dialogContent.innerHTML = content;
  modalLayer.classList.remove("hidden");
  document.body.classList.add("no-scroll");
  document.querySelector(".dialog-close").focus();
}

function closeModal() {
  modalLayer.classList.add("hidden");
  document.body.classList.remove("no-scroll");
}

function showProductDetail(id) {
  const product = getProduct(id);
  if (!product) return;
  openModal(`
    <div class="detail-layout">
      <div class="detail-gallery">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
        ${product.detailImage ? `<img class="detail-gallery-secondary" src="${escapeHTML(product.detailImage)}" alt="Hình ảnh ${escapeHTML(product.name)}">` : ""}
      </div>
      <div class="detail-copy">
        <p class="eyebrow">${escapeHTML(product.categoryName)}</p>
        <h2 id="dialog-title">${escapeHTML(product.name)}</h2>
        <p class="detail-price">${formatPrice(product.price)}</p>
        <p>${escapeHTML(product.detail)}</p>
        <button class="button button-dark" type="button" data-add="${escapeHTML(product.id)}">Thêm vào giỏ hàng <span aria-hidden="true">→</span></button>
      </div>
    </div>`);
}

function renderCheckout() {
  if (!cart.length) {
    closeCart();
    showToast("Giỏ hàng đang trống, hãy chọn sản phẩm trước nhé.", true);
    return;
  }
  const summary = cart.map((item) => {
    const product = getProduct(item.id);
    return `<div class="summary-item"><img src="${escapeHTML(product.image)}" alt=""><div>${escapeHTML(product.name)}<br><span>${formatPrice(product.price)} × ${item.quantity}</span></div><strong>${formatPrice(product.price * item.quantity)}</strong></div>`;
  }).join("");
  closeCart();
  openModal(`
    <div class="checkout-layout">
      <div>
        <p class="eyebrow">GẦN ĐẾN RỒI</p>
        <h2 id="dialog-title">Thông tin nhận hàng</h2>
        <p class="checkout-intro">Các mục có dấu * là bắt buộc. Đây là đơn hàng demo, chưa phát sinh thanh toán.</p>
        <form class="checkout-form" id="checkout-form" novalidate>
          <label>Họ và tên *<input name="name" autocomplete="name" required></label>
          <label>Số điện thoại *<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
          <label>Email *<input name="email" type="email" autocomplete="email" required></label>
          <label>Địa chỉ nhận hàng *<input name="address" autocomplete="street-address" required></label>
          <label>Ghi chú đơn hàng<textarea name="note" placeholder="Điều bạn muốn nhắn gửi (không bắt buộc)"></textarea></label>
          <p class="checkout-error" id="checkout-error" role="alert"></p>
          <button class="button button-dark" type="submit">Xác nhận đặt hàng <span aria-hidden="true">→</span></button>
        </form>
      </div>
      <aside class="order-summary">
        <h3>Đơn hàng của bạn</h3>
        ${summary}
        <div class="summary-total"><span>Tổng cộng</span><span>${formatPrice(cartTotal())}</span></div>
        <a class="back-to-cart" id="back-to-cart">← Quay lại giỏ hàng để điều chỉnh</a>
      </aside>
    </div>`);
}

function validPhone(phone) {
  const normalized = phone.replace(/[\s().-]/g, "");
  return /^(?:\+?84|0)(?:3|5|7|8|9)\d{8}$/.test(normalized);
}

function confirmOrder(form) {
  if (!cart.length) {
    document.querySelector("#checkout-error").textContent = "Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước khi đặt hàng.";
    return;
  }
  const data = new FormData(form);
  const customer = {
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    email: String(data.get("email") || "").trim(),
    address: String(data.get("address") || "").trim(),
    note: String(data.get("note") || "").trim()
  };
  const error = document.querySelector("#checkout-error");
  if (!customer.name || !customer.phone || !customer.email || !customer.address) {
    error.textContent = "Vui lòng điền đầy đủ họ tên, số điện thoại, email và địa chỉ nhận hàng.";
    return;
  }
  if (!validPhone(customer.phone)) {
    error.textContent = "Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0901234567).";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    error.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
    return;
  }

  const items = cart.map((item) => {
    const product = getProduct(item.id);
    return { id: product.id, name: product.name, price: product.price, quantity: item.quantity, image: product.image };
  });
  // Lưu bản chụp sản phẩm và thông tin khách cùng mã đơn demo.
  const order = {
    id: `MM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "new",
    customer,
    items,
    total: cartTotal()
  };

  try {
    const savedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    if (!Array.isArray(savedOrders)) throw new TypeError("Dữ liệu đơn hàng đã lưu không hợp lệ.");
    localStorage.setItem(ORDERS_KEY, JSON.stringify([...savedOrders, order]));
  } catch (storageError) {
    console.error("Không thể lưu đơn hàng:", storageError);
    error.textContent = "Không thể lưu đơn hàng trên trình duyệt. Vui lòng kiểm tra dung lượng lưu trữ và thử lại.";
    return;
  }

  cart = [];
  if (!saveCart()) {
    showToast("Đơn hàng đã được lưu, nhưng không thể cập nhật giỏ hàng.", true);
  }
  renderCart();
  showOrderSuccess(order);
}

function showOrderSuccess(order) {
  const itemsMarkup = order.items.map((item) =>
    `<div class="success-item"><span>${escapeHTML(item.name)} × ${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong></div>`
  ).join("");
  openModal(`
    <div class="success-content">
      <span class="success-mark" aria-hidden="true">✓</span>
      <p class="eyebrow">CẢM ƠN BẠN ĐÃ TIN TƯỞNG</p>
      <h2 id="dialog-title">Đơn hàng đã được ghi nhận</h2>
      <p class="success-lead">Đây là xác nhận cho đơn hàng demo. Thông tin đơn hàng đã được lưu trên trình duyệt của bạn.</p>
      <div class="order-code">Mã đơn hàng: <strong>${escapeHTML(order.id)}</strong></div>
      <h3>Thông tin khách hàng</h3>
      <p class="success-customer">${escapeHTML(order.customer.name)}<br>${escapeHTML(order.customer.phone)} · ${escapeHTML(order.customer.email)}<br>${escapeHTML(order.customer.address)}${order.customer.note ? `<br>Ghi chú: ${escapeHTML(order.customer.note)}` : ""}</p>
      <h3>Sản phẩm đã đặt</h3>
      ${itemsMarkup}
      <div class="summary-total"><span>Tổng đơn hàng</span><span>${formatPrice(order.total)}</span></div>
      <button class="button button-dark home-after-order" type="button">Quay lại trang chủ</button>
    </div>`);
}

document.querySelector("#product-search").addEventListener("input", renderProducts);
document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const addButton = target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    if (!modalLayer.classList.contains("hidden")) closeModal();
    return;
  }
  const detailLink = target.closest("[data-detail]");
  if (detailLink) {
    event.preventDefault();
    showProductDetail(detailLink.dataset.detail);
    return;
  }
  const categoryButton = target.closest("[data-category]");
  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    renderCategories();
    renderProducts();
    return;
  }
  const quantityButton = target.closest("[data-quantity]");
  if (quantityButton) {
    changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
    return;
  }
  const removeButton = target.closest("[data-remove]");
  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
    return;
  }
  if (target.closest(".cart-trigger")) openCart();
  if (target.closest(".search-trigger")) {
    document.querySelector("#product-search").focus();
    document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  }
  if (target.closest(".close-cart") || target === overlay || target.closest(".continue-shopping")) closeCart();
  if (target.closest(".checkout-trigger")) renderCheckout();
  if (target.closest(".clear-cart")) clearCart();
  if (target.closest(".dialog-close")) closeModal();
  if (target === modalLayer) closeModal();
  if (target.closest("#back-to-cart")) {
    closeModal();
    openCart();
  }
  if (target.closest(".home-after-order")) {
    closeModal();
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "checkout-form") {
    event.preventDefault();
    confirmOrder(event.target);
  }
  if (event.target.id === "newsletter-form") {
    event.preventDefault();
    showToast("Cảm ơn bạn đã gửi lời chào. Hẹn gặp bạn trong hộp thư nhé!");
    event.target.reset();
  }
});

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeModal();
    document.querySelector(".main-nav").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("storage", (event) => {
  if (event.key !== PRODUCTS_KEY) return;
  try {
    products = window.CaiTiemTarotCatalog.load();
    cart = loadCart();
    renderCategories();
    renderProducts();
    renderCart();
  } catch (error) {
    console.error("Không thể cập nhật danh mục sản phẩm:", error);
    showToast("Không thể tải danh mục sản phẩm mới.", true);
  }
});

renderCategories();
renderProducts();
renderCart();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());
