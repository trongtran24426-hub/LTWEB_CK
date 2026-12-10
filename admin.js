"use strict";

const ADMIN_USERNAME = "admin123";
const ADMIN_PASSWORD = "Admin@123";
const loginForm = document.querySelector("#admin-login-form");
const loginScreen = document.querySelector("#login-screen");
const adminContent = document.querySelector("#admin-content");
const adminFooter = document.querySelector("#admin-footer");
const loginError = document.querySelector("#login-error");
const logoutButton = document.querySelector("#admin-logout");
let adminInitialized = false;

function setAuthenticated(authenticated) {
  loginScreen.classList.toggle("hidden", authenticated);
  adminContent.classList.toggle("hidden", !authenticated);
  adminFooter.classList.toggle("hidden", !authenticated);
  logoutButton.classList.toggle("hidden", !authenticated);
  if (authenticated) {
    if (!adminInitialized) {
      adminInitialized = true;
      initializeAdmin();
    }
  } else {
    loginForm.reset();
    loginError.textContent = "";
    document.querySelector("#admin-username").focus();
  }
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = loginForm.elements.username.value.trim();
  const password = loginForm.elements.password.value;
  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    loginError.textContent = "Tên đăng nhập hoặc mật khẩu không chính xác.";
    loginForm.elements.password.value = "";
    loginForm.elements.password.focus();
    return;
  }
  loginError.textContent = "";
  setAuthenticated(true);
});

logoutButton.addEventListener("click", () => setAuthenticated(false));

const catalog = window.CaiTiemTarotCatalog;
const escapeHTML = catalog.escapeHTML;
const ORDERS_KEY = "mysticMoonOrders";
const statuses = [
  { value: "new", label: "Chờ xử lý" },
  { value: "processing", label: "Đang chuẩn bị" },
  { value: "shipped", label: "Đang giao" },
  { value: "completed", label: "Hoàn tất" },
  { value: "cancelled", label: "Đã hủy" }
];
const categoryNames = {
  tarot: "Tarot",
  energy: "Đá năng lượng",
  fengshui: "Đá phong thủy",
  jewelry: "Vòng tay đá",
  spiritual: "Vật phẩm tâm linh"
};
const notice = document.querySelector("#admin-notice");
const productsList = document.querySelector("#products-list");
const ordersList = document.querySelector("#orders-list");
const productDialog = document.querySelector("#product-dialog");
const productForm = document.querySelector("#product-form");
const orderDialog = document.querySelector("#order-dialog");
const imagePreview = document.querySelector("#image-preview");
const imagePreviewEmpty = document.querySelector("#image-preview-empty");
let products = [];
let orders = [];
let storageReady = true;

function readOrders() {
  const stored = localStorage.getItem(ORDERS_KEY);
  if (stored === null) return [];
  const parsed = JSON.parse(stored);
  if (!Array.isArray(parsed)) throw new TypeError("Dữ liệu đơn hàng đã lưu không hợp lệ.");
  return parsed;
}

function showNotice(message, isError) {
  notice.textContent = message;
  notice.classList.toggle("error", Boolean(isError));
}

function formatPrice(price) {
  const value = Number(price);
  return Number.isFinite(value) ? `${new Intl.NumberFormat("vi-VN").format(value)}₫` : "—";
}

function safeImageSource(source) {
  const value = String(source || "").trim();
  return /^(https?:\/\/|assets\/|\.\/assets\/|\/assets\/)/i.test(value) ? value : "";
}

function updateStats() {
  document.querySelector("#stat-products").textContent = products.length;
  document.querySelector("#stat-orders").textContent = orders.length;
  document.querySelector("#stat-pending").textContent = orders.filter((order) => (order.status || "new") === "new").length;
}

function renderProducts() {
  const query = document.querySelector("#product-search").value.trim().toLocaleLowerCase("vi");
  const filtered = products.filter((product) =>
    `${product.name} ${product.categoryName} ${product.description}`.toLocaleLowerCase("vi").includes(query)
  );
  productsList.innerHTML = filtered.map((product) => {
    const image = safeImageSource(product.image);
    return `
      <article class="product-row">
        ${image ? `<img src="${escapeHTML(image)}" alt="">` : `<span class="image-fallback">✧</span>`}
        <div>
          <h3 class="row-title">${escapeHTML(product.name)}</h3>
          <p class="row-meta">${escapeHTML(product.categoryName)}${product.description ? ` · ${escapeHTML(product.description)}` : ""}</p>
        </div>
        <strong class="row-price">${formatPrice(product.price)}</strong>
        <div class="row-actions">
          <button type="button" data-edit-product="${escapeHTML(product.id)}">Sửa</button>
          <button type="button" data-delete-product="${escapeHTML(product.id)}">Xóa</button>
        </div>
      </article>`;
  }).join("");
  document.querySelector("#products-empty").classList.toggle("hidden", filtered.length > 0);
  if (!filtered.length && !products.length) {
    document.querySelector("#products-empty").textContent = "Chưa có sản phẩm nào. Bấm “Thêm sản phẩm” để bắt đầu.";
  } else {
    document.querySelector("#products-empty").textContent = "Chưa có sản phẩm nào phù hợp.";
  }
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Không rõ thời gian" : date.toLocaleString("vi-VN");
}

function getOrderItems(order) {
  return Array.isArray(order.items) ? order.items : [];
}

function renderOrders() {
  const query = document.querySelector("#order-search").value.trim().toLocaleLowerCase("vi");
  const statusFilter = document.querySelector("#order-filter").value;
  const filtered = orders.filter((order) => {
    const customer = order.customer || {};
    const status = order.status || "new";
    const itemsText = getOrderItems(order).map((item) => item.name).join(" ");
    const matchesText = `${order.id || ""} ${customer.name || ""} ${customer.email || ""} ${itemsText}`.toLocaleLowerCase("vi").includes(query);
    return matchesText && (statusFilter === "all" || statusFilter === status);
  });

  ordersList.innerHTML = filtered.map((order) => {
    const customer = order.customer || {};
    const items = getOrderItems(order);
    const quantity = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    const status = statuses.some((item) => item.value === (order.status || "new")) ? (order.status || "new") : "new";
    const options = statuses.map((item) =>
      `<option value="${item.value}"${item.value === status ? " selected" : ""}>${item.label}</option>`
    ).join("");
    return `
      <article class="order-row">
        <div>
          <p class="order-id">${escapeHTML(order.id || "Đơn hàng")}</p>
          <p class="row-meta">${formatDate(order.createdAt)}</p>
        </div>
        <div>
          <p class="order-person">${escapeHTML(customer.name || "Chưa có tên")}</p>
          <p class="order-summary-copy">${escapeHTML(customer.phone || "")} · ${escapeHTML(customer.email || "")}</p>
        </div>
        <div>
          <strong class="order-total">${formatPrice(order.total)}</strong>
          <p class="order-summary-copy">${quantity} sản phẩm · ${items.length} mặt hàng</p>
        </div>
        <select class="order-status" data-order-status="${escapeHTML(order.id || "")}" aria-label="Trạng thái đơn ${escapeHTML(order.id || "")}">${options}</select>
        <div class="row-actions">
          <button type="button" data-view-order="${escapeHTML(order.id || "")}">Chi tiết</button>
          <button type="button" data-delete-order="${escapeHTML(order.id || "")}">Xóa</button>
        </div>
      </article>`;
  }).join("");
  document.querySelector("#orders-empty").classList.toggle("hidden", filtered.length > 0);
  if (!filtered.length && !orders.length) {
    document.querySelector("#orders-empty").textContent = "Đơn hàng mới sẽ xuất hiện tại đây sau khi khách đặt hàng.";
  } else {
    document.querySelector("#orders-empty").textContent = "Không tìm thấy đơn hàng phù hợp.";
  }
}

function persistProducts(nextProducts) {
  if (!storageReady) {
    showNotice("Không thể lưu sản phẩm vì dữ liệu LocalStorage chưa sẵn sàng.", true);
    return false;
  }
  try {
    catalog.save(nextProducts);
    products = nextProducts;
    showNotice("Đã lưu sản phẩm. Danh mục cửa hàng được cập nhật.", false);
    updateStats();
    renderProducts();
    return true;
  } catch (error) {
    console.error("Không thể lưu danh mục sản phẩm:", error);
    showNotice("Không thể lưu danh mục sản phẩm vào LocalStorage.", true);
    return false;
  }
}

function persistOrders(nextOrders) {
  if (!storageReady) {
    showNotice("Không thể lưu đơn hàng vì dữ liệu LocalStorage chưa sẵn sàng.", true);
    return false;
  }
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(nextOrders));
    orders = nextOrders;
    showNotice("Đã cập nhật đơn hàng.", false);
    updateStats();
    renderOrders();
    return true;
  } catch (error) {
    console.error("Không thể lưu đơn hàng:", error);
    showNotice("Không thể lưu thay đổi đơn hàng vào LocalStorage.", true);
    return false;
  }
}

function setImagePreview(source) {
  const safeSource = safeImageSource(source);
  imagePreview.classList.remove("visible");
  imagePreviewEmpty.classList.remove("hidden");
  imagePreview.removeAttribute("src");
  if (!safeSource) return;

  imagePreview.onload = () => {
    imagePreview.classList.add("visible");
    imagePreviewEmpty.classList.add("hidden");
  };
  imagePreview.onerror = () => {
    imagePreview.classList.remove("visible");
    imagePreviewEmpty.classList.remove("hidden");
  };
  imagePreview.src = safeSource;
}

function openProductDialog(product) {
  productForm.reset();
  document.querySelector("#product-error").textContent = "";
  document.querySelector("#product-dialog-title").textContent = product ? "Sửa sản phẩm" : "Thêm sản phẩm";
  productForm.elements.id.value = product ? product.id : "";
  productForm.elements.name.value = product ? product.name : "";
  productForm.elements.category.value = product ? product.category : "tarot";
  productForm.elements.price.value = product ? product.price : "";
  productForm.elements.badge.value = product ? product.badge || "" : "";
  productForm.elements.description.value = product ? product.description : "";
  productForm.elements.image.value = product ? product.image : "";
  productForm.elements.detailImage.value = product ? product.detailImage || "" : "";
  productForm.elements.detail.value = product ? product.detail : "";
  setImagePreview(product ? product.image : "");
  productDialog.showModal();
}

function createProductId(name) {
  const base = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "san-pham";
  let candidate = base;
  let suffix = 2;
  while (products.some((product) => product.id === candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

function saveProduct(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const category = String(data.get("category") || "");
  const price = Number(data.get("price"));
  const description = String(data.get("description") || "").trim();
  const image = String(data.get("image") || "").trim();
  const detailImage = String(data.get("detailImage") || "").trim();
  const detail = String(data.get("detail") || "").trim();
  const error = document.querySelector("#product-error");

  if (!name || !categoryNames[category] || !Number.isInteger(price) || price <= 0 || !description || !detail) {
    error.textContent = "Vui lòng nhập tên, danh mục, giá hợp lệ, mô tả ngắn và mô tả chi tiết.";
    return;
  }
  if (!safeImageSource(image) || (detailImage && !safeImageSource(detailImage))) {
    error.textContent = "Ảnh cần là đường dẫn trong assets/ hoặc địa chỉ bắt đầu bằng http:// hay https://.";
    return;
  }

  const currentId = String(data.get("id") || "");
  const existing = products.find((product) => product.id === currentId);
  const product = {
    id: existing ? existing.id : createProductId(name),
    name,
    category,
    categoryName: categoryNames[category],
    price,
    badge: String(data.get("badge") || "").trim(),
    description,
    image,
    detailImage,
    detail
  };
  const nextProducts = existing
    ? products.map((item) => item.id === existing.id ? product : item)
    : [...products, product];
  if (persistProducts(nextProducts)) productDialog.close();
}

function showOrderDetails(id) {
  const order = orders.find((item) => item.id === id);
  if (!order) return;
  const customer = order.customer || {};
  const items = getOrderItems(order);
  const productRows = items.map((item) => {
    const image = safeImageSource(item.image);
    const lineTotal = (Number(item.price) || 0) * (Number(item.quantity) || 0);
    return `
      <div class="order-detail-product">
        ${image ? `<img src="${escapeHTML(image)}" alt="">` : `<span aria-hidden="true">✧</span>`}
        <div>${escapeHTML(item.name || "Sản phẩm")}<small>${formatPrice(item.price)} × ${Number(item.quantity) || 0}</small></div>
        <strong>${formatPrice(lineTotal)}</strong>
      </div>`;
  }).join("");
  document.querySelector("#order-dialog-content").innerHTML = `
    <p class="order-detail-meta"><strong>Mã đơn:</strong> ${escapeHTML(order.id)}<br>
      <strong>Ngày đặt:</strong> ${formatDate(order.createdAt)}<br>
      <strong>Trạng thái:</strong> ${statuses.find((item) => item.value === (order.status || "new"))?.label || "Chờ xử lý"}</p>
    <p class="order-detail-meta"><strong>Khách hàng:</strong> ${escapeHTML(customer.name || "")}<br>
      <strong>Điện thoại:</strong> ${escapeHTML(customer.phone || "")}<br>
      <strong>Email:</strong> ${escapeHTML(customer.email || "")}<br>
      <strong>Địa chỉ:</strong> ${escapeHTML(customer.address || "")}${customer.note ? `<br><strong>Ghi chú:</strong> ${escapeHTML(customer.note)}` : ""}</p>
    <div class="order-detail-products">${productRows || "<p>Không có sản phẩm trong đơn này.</p>"}</div>
    <div class="order-detail-total"><span>Tổng đơn hàng</span><span>${formatPrice(order.total)}</span></div>`;
  orderDialog.showModal();
}

function initializeAdmin() {
  document.querySelectorAll(".admin-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((tab) => tab.classList.toggle("active", tab === button));
      document.querySelector("#products-panel").classList.toggle("hidden", button.dataset.tab !== "products");
      document.querySelector("#orders-panel").classList.toggle("hidden", button.dataset.tab !== "orders");
    });
  });

  document.querySelector("#add-product").addEventListener("click", () => openProductDialog(null));
  document.querySelector("#product-search").addEventListener("input", renderProducts);
  document.querySelector("#order-search").addEventListener("input", renderOrders);
  document.querySelector("#order-filter").addEventListener("change", renderOrders);
  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!storageReady) {
      document.querySelector("#product-error").textContent = "Không thể sửa đổi vì LocalStorage chưa sẵn sàng.";
      return;
    }
    saveProduct(productForm);
  });
  productForm.elements.image.addEventListener("input", (event) => setImagePreview(event.currentTarget.value));

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const editButton = target.closest("[data-edit-product]");
    if (editButton) {
      const product = products.find((item) => item.id === editButton.dataset.editProduct);
      if (product) openProductDialog(product);
      return;
    }
    const deleteProductButton = target.closest("[data-delete-product]");
    if (deleteProductButton) {
      const product = products.find((item) => item.id === deleteProductButton.dataset.deleteProduct);
      if (!product || !window.confirm(`Xóa sản phẩm “${product.name}” khỏi cửa hàng?`)) return;
      persistProducts(products.filter((item) => item.id !== product.id));
      return;
    }
    const viewOrderButton = target.closest("[data-view-order]");
    if (viewOrderButton) {
      showOrderDetails(viewOrderButton.dataset.viewOrder);
      return;
    }
    const deleteOrderButton = target.closest("[data-delete-order]");
    if (deleteOrderButton) {
      const order = orders.find((item) => item.id === deleteOrderButton.dataset.deleteOrder);
      if (!order || !window.confirm(`Xóa đơn hàng “${order.id}” khỏi danh sách quản lý?`)) return;
      persistOrders(orders.filter((item) => item.id !== order.id));
      return;
    }
    const closeButton = target.closest("[data-close-dialog]");
    if (closeButton) document.querySelector(`#${closeButton.dataset.closeDialog}`).close();
  });

  ordersList.addEventListener("change", (event) => {
    const select = event.target.closest("[data-order-status]");
    if (!select) return;
    const order = orders.find((item) => item.id === select.dataset.orderStatus);
    if (!order) return;
    const previousStatus = order.status || "new";
    const nextOrders = orders.map((item) => item.id === order.id ? { ...item, status: select.value } : item);
    if (!persistOrders(nextOrders)) select.value = previousStatus;
  });

  window.addEventListener("storage", (event) => {
    try {
      if (event.key === catalog.storageKey) products = catalog.load();
      if (event.key === ORDERS_KEY) orders = readOrders();
      updateStats();
      renderProducts();
      renderOrders();
    } catch (error) {
      console.error("Không thể tải dữ liệu được cập nhật:", error);
      showNotice("Không thể đọc dữ liệu đã cập nhật từ LocalStorage.", true);
    }
  });

  try {
    products = catalog.load();
    orders = readOrders();
  } catch (error) {
    console.error("Không thể khởi tạo trang quản trị:", error);
    storageReady = false;
    products = catalog.defaults.map((product) => ({ ...product }));
    orders = [];
    showNotice("Không thể đọc dữ liệu LocalStorage. Hãy kiểm tra dữ liệu trình duyệt trước khi quản lý.", true);
    document.querySelector("#add-product").disabled = true;
  }

  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  updateStats();
  renderProducts();
  renderOrders();
}
