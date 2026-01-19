document.addEventListener("DOMContentLoaded", function () {
  // --- 1. ĐỒNG BỘ GIỎ HÀNG (Để hiện số lượng trên menu) ---
  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    const cartIcon = document.querySelector(".fa-cart-shopping");

    if (cartIcon) {
      // Xóa badge cũ nếu có
      const oldBadge = cartIcon.parentElement.querySelector(".badge-count");
      if (oldBadge) oldBadge.remove();

      if (cart.length > 0) {
        const badge = document.createElement("span");
        badge.classList.add("badge-count");
        badge.textContent = cart.length;

        // Style số lượng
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
  updateCartBadge();

  // --- 2. XỬ LÝ FORM ĐĂNG KÝ ---
  const registerForm = document.querySelector(".register-section form");

  // Lấy các ô input dựa trên thứ tự hoặc type trong HTML
  const inputs = registerForm.querySelectorAll("input");
  const nameInput = inputs[0];
  const emailInput = inputs[1];
  const phoneInput = inputs[2];
  const passInput = inputs[3];
  const confirmPassInput = inputs[4];

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Chặn gửi form mặc định

    // Lấy giá trị và xóa khoảng trắng thừa
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passInput.value.trim();
    const confirmPass = confirmPassInput.value.trim();

    // --- VALIDATION (Kiểm tra dữ liệu) ---

    // 1. Kiểm tra Tên
    if (name.length < 2) {
      alert("Vui lòng nhập Họ và Tên đầy đủ!");
      nameInput.focus();
      return;
    }

    // 2. Kiểm tra Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Email không hợp lệ!");
      emailInput.focus();
      return;
    }

    // 3. Kiểm tra Số điện thoại (Đơn giản: bắt đầu bằng 0, có 10 số)
    const phoneRegex = /^0\d{9}$/;
    if (!phoneRegex.test(phone)) {
      alert("Số điện thoại không hợp lệ (Phải có 10 số và bắt đầu bằng số 0)!");
      phoneInput.focus();
      return;
    }

    // 4. Kiểm tra Mật khẩu
    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      passInput.focus();
      return;
    }

    // 5. Kiểm tra Nhập lại mật khẩu
    if (password !== confirmPass) {
      alert("Mật khẩu xác nhận không khớp!");
      confirmPassInput.value = ""; // Xóa ô xác nhận đi để nhập lại
      confirmPassInput.focus();
      return;
    }

    // --- XỬ LÝ THÀNH CÔNG ---

    // Tạo đối tượng User mới
    const newUser = {
      name: name,
      email: email,
      phone: phone,
      password: password,
    };

    // Lưu vào localStorage (Giả lập server lưu database)
    // Lưu ý: Thực tế không ai lưu password thô vào localStorage, đây chỉ là bài tập giả lập.
    localStorage.setItem("registeredUser", JSON.stringify(newUser));

    alert(
      "Đăng ký tài khoản thành công! \nBạn sẽ được chuyển đến trang Đăng nhập.",
    );

    // Chuyển hướng sang trang đăng nhập
    window.location.href = "dangnhap.html";
  });

  // --- 3. HIỆU ỨNG NÚT SOCIAL & EMAIL FOOTER ---
  const socialBtns = document.querySelectorAll(
    ".register-section .btn-outline-secondary",
  );
  socialBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Chức năng đăng ký nhanh đang bảo trì!");
    });
  });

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
