const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinh = false;

function capNhatManHinh(ketQua = null) {
  phepTinhEl.textContent = bieuThuc || "\u00A0";
  if (ketQua !== null) {
    ketQuaEl.textContent = ketQua;
  } else {
    ketQuaEl.textContent = bieuThuc || "0";
  }
}

function xoaTatCa() {
  bieuThuc = "";
  vuaTinh = false;
  capNhatManHinh("0");
}

function themNgoac() {
  if (vuaTinh) {
    bieuThuc = "";
    vuaTinh = false;
  }

  const mo = (bieuThuc.match(/\(/g) || []).length;
  const dong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = bieuThuc.slice(-1);

  if (mo > dong && /[0-9)%]/.test(kyTuCuoi)) {
    bieuThuc += ")";
  } else {
    if (/[0-9)]/.test(kyTuCuoi)) {
      bieuThuc += "×(";
    } else {
      bieuThuc += "(";
    }
  }

  capNhatManHinh();
}

function themKyTu(giaTri) {
  const laToanTu = ["+", "−", "×", "÷", "%"].includes(giaTri);

  if (vuaTinh) {
    if (laToanTu && ketQuaEl.textContent !== "Lỗi") {
      bieuThuc = ketQuaEl.textContent;
    } else {
      bieuThuc = "";
    }
    vuaTinh = false;
  }

  if (giaTri === ".") {
    const phanSoCuoi = bieuThuc.split(/[+\−×÷%()]/).pop();
    if (phanSoCuoi.includes(".")) {
      return;
    }
    if (phanSoCuoi === "") {
      bieuThuc += "0";
    }
  }

  const kyTuCuoi = bieuThuc.slice(-1);
  if (laToanTu && ["+", "−", "×", "÷"].includes(kyTuCuoi) && giaTri !== "%") {
    bieuThuc = bieuThuc.slice(0, -1) + giaTri;
  } else {
    bieuThuc += giaTri;
  }

  capNhatManHinh();
}

function tinhKetQua() {
  if (!bieuThuc) {
    return;
  }

  try {
    let chuoiTinh = bieuThuc
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/(\d+(?:\.\d+)?)%(?![0-9.(])/g, "($1/100)");

    if (!/^[0-9+\-*/%.()\s]+$/.test(chuoiTinh)) {
      throw new Error("Invalid expression");
    }

    const giaTri = Function('"use strict"; return (' + chuoiTinh + ")")();

    if (typeof giaTri !== "number" || !Number.isFinite(giaTri)) {
      throw new Error("Math error");
    }

    const ketQuaDep = String(Number(giaTri.toFixed(10)));
    phepTinhEl.textContent = bieuThuc;
    ketQuaEl.textContent = ketQuaDep;
    vuaTinh = true;
  } catch (err) {
    phepTinhEl.textContent = bieuThuc;
    ketQuaEl.textContent = "Lỗi";
    vuaTinh = true;
  }
}

banPhim.addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (!nut) {
    return;
  }

  const action = nut.dataset.action;
  const value = nut.dataset.value;

  if (action === "clear") {
    xoaTatCa();
  } else if (action === "paren") {
    themNgoac();
  } else if (action === "equal") {
    tinhKetQua();
  } else if (value) {
    themKyTu(value);
  }
});

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (/^[0-9.]$/.test(key)) {
    themKyTu(key);
  } else if (key === "+") {
    themKyTu("+");
  } else if (key === "-") {
    themKyTu("−");
  } else if (key === "*") {
    themKyTu("×");
  } else if (key === "/") {
    event.preventDefault();
    themKyTu("÷");
  } else if (key === "%") {
    themKyTu("%");
  } else if (key === "(" || key === ")") {
    themNgoac();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    tinhKetQua();
  } else if (key === "Escape" || key === "c" || key === "C") {
    xoaTatCa();
  } else if (key === "Backspace") {
    if (!vuaTinh && bieuThuc.length > 0) {
      bieuThuc = bieuThuc.slice(0, -1);
      capNhatManHinh();
    }
  }
});