const h1 = document.getElementById("h1");
const h2 = document.getElementById("h2");
const m1 = document.getElementById("m1");
const m2 = document.getElementById("m2");
const s1 = document.getElementById("s1");
const s2 = document.getElementById("s2");
const loiChao = document.getElementById("loi-chao");

function anhSo(chuSo) {
  return `images/0${chuSo}.gif`;
}

function capNhat() {
  const hienTai = new Date();
  const gio = hienTai.getHours();
  const phut = hienTai.getMinutes();
  const giay = hienTai.getSeconds();

  h1.src = anhSo(Math.floor(gio / 10));
  h2.src = anhSo(gio % 10);

  m1.src = anhSo(Math.floor(phut / 10));
  m2.src = anhSo(phut % 10);

  s1.src = anhSo(Math.floor(giay / 10));
  s2.src = anhSo(giay % 10);

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều";
  } else {
    loiChao.textContent = "Chào buổi tối";
  }
}

capNhat();
setInterval(capNhat, 1000);