"use strict";

window.CaiTiemTarotCatalog = {
  storageKey: "caiTiemTarotProducts",
  defaults: [
    {
      id: "da-thach-anh-tim", name: "Đá thạch anh tím thô", category: "crystal", categoryName: "Tinh thể",
      price: 20000, badge: "Mới", description: "Viên đá thạch anh tím thô, mang vẻ đẹp huyền bí và thư giãn.",
      image: "assets/images/da-thach-anh-tim.jpg",
      detail: "Viên đá thạch anh tím thô tự nhiên, thích hợp để trang trí góc thiền, đặt bàn làm việc hoặc đồng hành trong những khoảnh khắc tĩnh lặng."
    },
    {
      id: "da-thach-anh-hong", name: "Đá thạch anh hồng thô", category: "crystal", categoryName: "Tinh thể",
      price: 20000, badge: "Mới", description: "Viên đá thạch anh hồng thô, ngọt ngào và mang năng lượng dịu dàng.",
      image: "assets/images/da-thach-anh-hong.jpg",
      detail: "Viên đá thạch anh hồng thô tự nhiên, thích hợp để trang trí góc thiền, đặt bàn làm việc hoặc đồng hành trong những khoảnh khắc thư giãn."
    },
    {
      id: "rider-waite-smith", name: "Bộ bài Rider Waite Smith", category: "tarot", categoryName: "Tarot",
      price: 147000, badge: "Phổ biến", description: "Bộ tarot kinh điển với hình ảnh biểu tượng dễ nhận biết.",
      image: "assets/images/rider-waite-smith-box.webp",
      detailImage: "assets/images/rider-waite-smith-cards.webp",
      detail: "Bộ bài Rider Waite Smith kinh điển, phù hợp để bắt đầu làm quen với tarot hoặc bổ sung vào bộ sưu tập của bạn."
    },
    {
      id: "hanh-trinh-tarot", name: "Bộ bài Hành Trình Tarot", category: "tarot", categoryName: "Tarot",
      price: 120000, badge: "Mới", description: "Bộ bài tarot với thiết kế Hành Trình độc đáo, đậm chất huyền bí.",
      image: "assets/images/hanh-trinh-tarot.webp",
      detail: "Bộ bài Hành Trình Tarot với thiết kế minh họa huyền bí, là lựa chọn thú vị để khám phá và đồng hành cùng hành trình tarot của bạn."
    }
  ],
  load() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored === null) return this.defaults.map((product) => ({ ...product }));
    const products = JSON.parse(stored);
    if (!Array.isArray(products)) throw new TypeError("Danh mục sản phẩm đã lưu không hợp lệ.");
    const knownIds = new Set(products.map((product) => product?.id));
    const missingDefaults = this.defaults
      .filter((product) => !knownIds.has(product.id))
      .map((product) => ({ ...product }));
    return [...products, ...missingDefaults];
  },
  save(products) {
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  },
  escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }
};
