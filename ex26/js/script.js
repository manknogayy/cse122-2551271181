// ===== Bài 26: Kiểm tra và xử lý Form đăng ký CLB (Bootstrap 6) =====

const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        ketQua.classList.add("d-none");
        form.reportValidity();
        const oSai = form.querySelector(":invalid");
        if (oSai) {
            oSai.focus();
        }
        return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const kyNangChon = form.querySelector('input[name="kn"]:checked');
    const kyNang = kyNangChon ? kyNangChon.value : "";

    ketQua.textContent = "Đăng ký thành công: " + hoTen + " (" + maSv + " – " + lop + ") | Kỹ năng " + kyNang;
    ketQua.classList.remove("d-none");
});

form.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
});
