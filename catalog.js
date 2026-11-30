"use strict";

window.CaiTiemTarotCatalog = {
  storageKey: "caiTiemTarotProducts",
  defaults: [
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
    return products;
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
