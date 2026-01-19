document.addEventListener("DOMContentLoaded", function () {
  // --- KHỞI TẠO GIỎ HÀNG TỪ LOCALSTORAGE ---
  // Lấy dữ liệu cũ nếu có, nếu không thì tạo mảng rỗng
  let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  updateCartCount(); // Cập nhật số lượng hiển thị ngay khi vào trang

  // --- 1. CHỨC NĂNG THÊM VÀO GIỎ HÀNG ---
  const addToCartBtns = document.querySelectorAll(".btn-add-to-cart");

  addToCartBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation(); // Ngăn click nhầm vào thẻ cha

      // Lấy thông tin sản phẩm từ thẻ cha (.product-card)
      const card = this.closest(".product-card");
      const img = card.querySelector(".product-img").src;
      const name = card.querySelector(".product-name").textContent.trim();
      // Lấy giá và xử lý chuỗi để chỉ lấy số (nếu cần tính toán sau này)
      const priceText = card
        .querySelector(".product-price")
        .childNodes[0].textContent.trim();

      // Tạo đối tượng sản phẩm
      const product = {
        image: img,
        name: name,
        price: priceText,
        id: new Date().getTime(), // Tạo ID ngẫu nhiên bằng thời gian
      };

      // Thêm vào mảng giỏ hàng
      cart.push(product);

      // Lưu vào bộ nhớ trình duyệt
      localStorage.setItem("shoppingCart", JSON.stringify(cart));

      // Cập nhật giao diện và thông báo
      updateCartCount();
      alert('Đã thêm "' + name + '" vào giỏ hàng!');
    });
  });

  // --- HÀM CẬP NHẬT SỐ LƯỢNG TRÊN ICON GIỎ HÀNG ---
  function updateCartCount() {
    const cartIcon = document.querySelector(".fa-cart-shopping");
    if (cartIcon) {
      // Tìm xem đã có thẻ số lượng chưa (badge)
      let badge = cartIcon.parentElement.querySelector(".badge-count");

      // Nếu chưa có thì tạo mới
      if (!badge) {
        badge = document.createElement("span");
        badge.classList.add("badge-count");
        // Style cho số lượng (bạn có thể đưa vào CSS)
        badge.style.position = "absolute";
        badge.style.top = "-8px";
        badge.style.right = "-8px";
        badge.style.backgroundColor = "red";
        badge.style.color = "white";
        badge.style.borderRadius = "50%";
        badge.style.padding = "2px 6px";
        badge.style.fontSize = "10px";
        badge.style.fontWeight = "bold";

        // Đặt vị trí cha là relative để badge nằm đúng chỗ
        cartIcon.parentElement.style.position = "relative";
        cartIcon.parentElement.appendChild(badge);
      }

      // Cập nhật số
      badge.textContent = cart.length;
    }
  }

  // --- 2. XEM GIỎ HÀNG (Khi click vào icon) ---
  const cartIconBtn = document.querySelector(".fa-cart-shopping").parentElement;
  if (cartIconBtn) {
    cartIconBtn.style.cursor = "pointer";
    cartIconBtn.addEventListener("click", function () {
      if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
      } else {
        // Hiển thị danh sách đơn giản
        let list = "GIỎ HÀNG CỦA BẠN:\n";
        let total = 0;
        cart.forEach((item, index) => {
          list += `${index + 1}. ${item.name} - ${item.price}\n`;
        });

        // Hỏi người dùng có muốn xóa giỏ không
        if (
          confirm(
            list +
              "\n\nNhấn OK để THANH TOÁN & XÓA GIỎ HÀNG\nNhấn Cancel để đóng.",
          )
        ) {
          cart = []; // Xóa mảng
          localStorage.removeItem("shoppingCart"); // Xóa bộ nhớ
          updateCartCount();
          alert("Cảm ơn bạn đã mua hàng!");
        }
      }
    });
  }

  // --- 3. CÁC CHỨC NĂNG CŨ (Tìm kiếm, Chọn màu, Scroll) ---

  // Tìm kiếm
  const searchInput = document.querySelector(".search-group input");
  const searchBtn = document.querySelector(".search-group button");
  const productItems = document.querySelectorAll(".col-6.col-md-3");

  function handleSearch() {
    const keyword = searchInput.value.toLowerCase().trim();
    productItems.forEach((item) => {
      const productName = item
        .querySelector(".product-name")
        .textContent.toLowerCase();
      item.style.display = productName.includes(keyword) ? "block" : "none";
    });
  }
  if (searchBtn) searchBtn.addEventListener("click", handleSearch);
  if (searchInput)
    searchInput.addEventListener(
      "keyup",
      (e) => e.key === "Enter" && handleSearch(),
    );

  // Chọn màu
  const colorDots = document.querySelectorAll(".dot-img");
  colorDots.forEach((dot) => {
    dot.style.cursor = "pointer";
    dot.addEventListener("click", function (e) {
      e.stopPropagation();
      const siblings = this.parentElement.querySelectorAll(".dot-img");
      siblings.forEach((sib) => {
        sib.style.border = "none";
        sib.style.transform = "scale(1)";
      });
      this.style.border = "2px solid #000";
      this.style.borderRadius = "50%";
      this.style.transform = "scale(1.2)";
    });
  });

  // Scroll Mua ngay
  const buyNowBtn = document.querySelector(".btn-buy");
  const productSection = document.querySelector(".container.my-5");
  if (buyNowBtn && productSection) {
    buyNowBtn.addEventListener("click", (e) => {
      e.preventDefault();
      productSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Đăng ký Email
  const emailBtn = document.querySelector(".footer-input + button");
  const emailInp = document.querySelector(".footer-input");
  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      alert(
        emailInp.value.includes("@")
          ? "Đăng ký thành công!"
          : "Email không hợp lệ!",
      );
    });
  }
});
