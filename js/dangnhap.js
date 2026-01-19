document.addEventListener("DOMContentLoaded", function () {
  // --- 1. HIỂN THỊ SỐ LƯỢNG GIỎ HÀNG (Đồng bộ với các trang khác) ---
  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    const cartIcon = document.querySelector(".fa-cart-shopping");

    if (cartIcon) {
      // Xóa badge cũ nếu có để vẽ lại
      const oldBadge = cartIcon.parentElement.querySelector(".badge-count");
      if (oldBadge) oldBadge.remove();

      if (cart.length > 0) {
        const badge = document.createElement("span");
        badge.classList.add("badge-count");
        badge.textContent = cart.length;

        // Style cho số lượng
        Object.assign(badge.style, {
          position: "absolute",
          top: "-8px",
          right: "-8px",
          backgroundColor: "red",
          color: "white",
          borderRadius: "50%",
          padding: "2px 6px",
          fontSize: "10px",
          fontWeight: "bold",
        });

        cartIcon.parentElement.style.position = "relative";
        cartIcon.parentElement.appendChild(badge);
      }
    }
  }
  updateCartBadge(); // Chạy ngay khi vào trang

  // --- 2. XỬ LÝ FORM ĐĂNG NHẬP ---
  const loginForm = document.querySelector(".login-section form");
  const emailInput = loginForm.querySelector('input[type="email"]');
  const passwordInput = loginForm.querySelector('input[type="password"]');
  const rememberCheckbox = document.getElementById("rememberMe");

  // Tự động điền email nếu người dùng đã chọn "Ghi nhớ" trước đó
  const savedEmail = localStorage.getItem("rememberedEmail");
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberCheckbox.checked = true;
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Ngăn trang web tải lại ngay lập tức

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Kiểm tra dữ liệu đầu vào (Validation)
    if (!email) {
      alert("Vui lòng nhập Email!");
      emailInput.focus();
      return;
    }

    if (!validateEmail(email)) {
      alert("Email không hợp lệ! Vui lòng kiểm tra lại.");
      emailInput.focus();
      return;
    }

    if (!password) {
      alert("Vui lòng nhập Mật khẩu!");
      passwordInput.focus();
      return;
    }

    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      passwordInput.focus();
      return;
    }

    // --- GIẢ LẬP ĐĂNG NHẬP THÀNH CÔNG ---
    // Ở thực tế, bạn sẽ gửi dữ liệu này lên Server để kiểm tra

    // Xử lý "Ghi nhớ đăng nhập"
    if (rememberCheckbox.checked) {
      localStorage.setItem("rememberedEmail", email);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    // Lưu trạng thái đã đăng nhập (để dùng cho các trang khác nếu cần)
    const user = {
      email: email,
      name: email.split("@")[0], // Lấy tên từ email
      isLoggedIn: true,
    };
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Đăng nhập thành công! Chào mừng " + user.name);

    // Chuyển hướng về trang chủ
    window.location.href = "index.html";
  });

  // Hàm kiểm tra định dạng email bằng Regex
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // --- 3. XỬ LÝ NÚT SOCIAL (GOOGLE/FACEBOOK) ---
  const socialBtns = document.querySelectorAll(
    ".login-section .btn-outline-secondary",
  );
  socialBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const platform = this.querySelector("span").textContent;
      alert(
        `Chức năng đăng nhập bằng ${platform} đang được bảo trì. Vui lòng sử dụng Email!`,
      );
    });
  });

  // --- 4. FOOTER EMAIL (Giữ lại tính năng này cho đồng bộ) ---
  const footerBtn = document.querySelector(".footer-input + button");
  const footerInput = document.querySelector(".footer-input");
  if (footerBtn) {
    footerBtn.addEventListener("click", () => {
      alert(
        footerInput.value.includes("@")
          ? "Đăng ký nhận tin thành công!"
          : "Email không hợp lệ!",
      );
    });
  }
});
