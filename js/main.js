document.addEventListener("DOMContentLoaded", function () {
  // --- 1. CHỨC NĂNG TÌM KIẾM SẢN PHẨM ---
  const searchInput = document.querySelector(".search-group input");
  const searchBtn = document.querySelector(".search-group button");
  const productCards = document.querySelectorAll(".col-12.col-sm-6.col-md-4"); // Chọn cột chứa sản phẩm để ẩn/hiện

  function searchProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    let found = false;

    productCards.forEach((col) => {
      const productName = col
        .querySelector(".product-name")
        .textContent.toLowerCase();

      if (productName.includes(searchText)) {
        col.style.display = "block";
        found = true;
      } else {
        col.style.display = "none";
      }
    });

    if (!found && searchText !== "") {
      alert("Không tìm thấy sản phẩm nào khớp với từ khóa: " + searchText);
    }
  }

  // Sự kiện click nút tìm kiếm
  searchBtn.addEventListener("click", searchProducts);

  // Sự kiện ấn Enter trong ô input
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      searchProducts();
    }
  });

  // --- 2. CHỨC NĂNG CHỌN MÀU SẮC (Hiệu ứng viền) ---
  const colorThumbs = document.querySelectorAll(".color-thumb");

  colorThumbs.forEach((thumb) => {
    thumb.addEventListener("click", function (e) {
      // Ngăn chặn sự kiện click lan ra ngoài (nếu thẻ cha cũng có sự kiện)
      e.stopPropagation();

      // Tìm thẻ cha chứa các màu của sản phẩm này
      const parent = this.closest(".color-options");

      // Xóa class 'active' (viền) ở các màu khác trong cùng sản phẩm
      parent.querySelectorAll(".color-thumb").forEach((t) => {
        t.style.border = "1px solid #ddd"; // Reset viền
        t.style.transform = "scale(1)";
      });

      // Thêm hiệu ứng cho màu được chọn
      this.style.border = "2px solid #000";
      this.style.transform = "scale(1.2)";
    });
  });

  // --- 3. CHỨC NĂNG ĐĂNG KÝ EMAIL (FOOTER) ---
  const emailInput = document.querySelector(".footer-input");
  const emailBtn = document.querySelector(".footer-input + button");

  emailBtn.addEventListener("click", function () {
    const email = emailInput.value;
    if (email.includes("@") && email.includes(".")) {
      alert(
        "Cảm ơn bạn đã đăng ký! Thông tin mới nhất sẽ được gửi tới: " + email,
      );
      emailInput.value = ""; // Xóa ô nhập
    } else {
      alert("Vui lòng nhập địa chỉ email hợp lệ!");
    }
  });

  // --- 4. SCROLL MƯỢT KHI ẤN "MUA NGAY" Ở BANNER ---
  const buyNowBtn = document.querySelector(".banner-wrapper .btn-buy");
  const productSection = document.querySelector(".product-section");

  if (buyNowBtn && productSection) {
    buyNowBtn.addEventListener("click", function (e) {
      e.preventDefault(); // Ngăn chặn hành vi mặc định của thẻ a
      productSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // --- 5. HIỆU ỨNG THÊM VÀO GIỎ HÀNG (GIẢ LẬP) ---
  // Vì HTML chưa có nút thêm vào giỏ, ta giả lập click vào ảnh sản phẩm
  const productImages = document.querySelectorAll(
    ".product-card .img-wrapper img",
  );

  productImages.forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", function () {
      const name =
        this.closest(".product-card").querySelector(
          ".product-name",
        ).textContent;
      alert("Bạn đang xem chi tiết sản phẩm: \n" + name);
      // Ở đây sau này bạn có thể điều hướng sang trang chi tiết (product-detail.html)
    });
  });
});
