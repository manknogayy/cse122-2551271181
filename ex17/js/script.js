const formDk = document.getElementById("form-dk");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const ketQuaGui = document.getElementById("ket-qua-gui");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
  if (hopLe) {
    inputEl.classList.remove("loi");
    inputEl.classList.add("ok");
    tbEl.classList.remove("loi");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.remove("ok");
    inputEl.classList.add("loi");
    tbEl.classList.remove("ok");
    tbEl.classList.add("loi");
    tbEl.textContent = `✗ ${thongBao}`;
  }
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (giaTri === "") {
    datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
    return false;
  }
  if (giaTri.length < 2) {
    datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
    return false;
  }
  datTrangThai(hoTenInput, tbHoTen, true);
  return true;
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (giaTri === "") {
    datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
    return false;
  }
  if (!giaTri.includes("@")) {
    datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    return false;
  }
  if (!emailRegex.test(giaTri)) {
    datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    return false;
  }
  datTrangThai(emailInput, tbEmail, true);
  return true;
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (giaTri.length < 6) {
    datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  datTrangThai(matKhauInput, tbMatKhau, true);
  return true;
}

function kiemTraXacNhan() {
  const giaTri = xacNhanInput.value;
  if (giaTri === "") {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng nhập xác nhận mật khẩu");
    return false;
  }
  if (giaTri !== matKhauInput.value) {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  datTrangThai(xacNhanInput, tbXacNhan, true);
  return true;
}

hoTenInput.addEventListener("input", () => {
  ketQuaGui.textContent = "";
  kiemTraHoTen();
});

emailInput.addEventListener("input", () => {
  ketQuaGui.textContent = "";
  kiemTraEmail();
});

matKhauInput.addEventListener("input", () => {
  ketQuaGui.textContent = "";
  kiemTraMatKhau();
  if (xacNhanInput.value !== "" || xacNhanInput.classList.contains("loi") || xacNhanInput.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});

xacNhanInput.addEventListener("input", () => {
  ketQuaGui.textContent = "";
  kiemTraXacNhan();
});

formDk.addEventListener("submit", function (event) {
  event.preventDefault();
  const okHoTen = kiemTraHoTen();
  const okEmail = kiemTraEmail();
  const okMatKhau = kiemTraMatKhau();
  const okXacNhan = kiemTraXacNhan();

  if (okHoTen && okEmail && okMatKhau && okXacNhan) {
    ketQuaGui.textContent = "✓ Đăng ký tài khoản thành công!";
  } else {
    ketQuaGui.textContent = "";
  }
});