const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);

  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Ngày tháng năm không hợp lệ!");
    return;
  }

  const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
  }).format(date);

  hienNam.textContent = nam;
  hienThang.textContent = `Tháng ${thang}`;
  hienNgay.textContent = ngay;
  hienThu.textContent = dinhDangThu.charAt(0).toUpperCase() + dinhDangThu.slice(1);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);
  inLich(ngay, thang, nam);
});

capNhatLoiChao();
inLich(
  parseInt(inputNgay.value, 10),
  parseInt(inputThang.value, 10),
  parseInt(inputNam.value, 10)
);