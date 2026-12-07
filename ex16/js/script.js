const formViec = document.getElementById("form-viec");
const nhapViec = document.getElementById("nhap-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const thongKeEl = document.getElementById("thong-ke");

let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

function hienThiDanhSach() {
  danhSachEl.innerHTML = "";

  danhSachViec.forEach((viec) => {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", function () {
      viec.done = !viec.done;
      hienThiDanhSach();
    });

    nutXoa.addEventListener("click", function (event) {
      event.stopPropagation();
      danhSachViec = danhSachViec.filter((item) => item.id !== viec.id);
      hienThiDanhSach();
    });

    li.append(oKiem, tenViec, nutXoa);
    danhSachEl.appendChild(li);
  });

  const chuaHoanThanh = danhSachViec.filter((item) => !item.done).length;
  thongKeEl.textContent = `Còn ${chuaHoanThanh} việc chưa hoàn thành`;
}

formViec.addEventListener("submit", function (event) {
  event.preventDefault();
  const noiDung = nhapViec.value.trim();
  if (!noiDung) {
    return;
  }

  danhSachViec.push({
    id: nextId++,
    ten: noiDung,
    done: false
  });

  nhapViec.value = "";
  nhapViec.focus();
  hienThiDanhSach();
});

hienThiDanhSach();