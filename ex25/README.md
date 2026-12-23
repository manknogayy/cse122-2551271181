# ex25 – Trang du lịch với Navbar & Grid (Bootstrap 6)

![Demo](screenshots/demo.png)

## Description

Trang du lịch **CSE.TLU Travel** dựng bằng **Bootstrap 6.0.0-alpha.2** (nạp CSS và ES module JS qua CDN). Bài 25 môn CSE122 (Chương 4 – Bootstrap 6).

- Navbar `navbar lg:navbar-expand bg-primary` (`data-bs-theme="dark"`), brand `CSE.TLU Travel`, menu 3 mục (**Trang chủ · Điểm đến · Liên hệ**); dưới `1024px` thu gọn thành nút `btn-icon navbar-toggler` mở `<dialog class="drawer drawer-end">` từ bên phải.
- Hero nằm trong `.container.py-7`, khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm`: tiêu đề `h1.fs-3xl.fw-bold` “Khám phá Việt Nam” và mô tả `p.fg-3.mb-0`.
- Lưới 3 thẻ `.row.g-7` + `.md:col-4`: `.card.h-100.shadow-sm` gồm ảnh `.card-img-top` (`height: 180px; object-fit: cover;`), tiêu đề `h5.card-title`, mô tả `.card-text.fg-3` và nút `a.btn.btn-outline.theme-primary.btn-sm.align-self-start`.
- Footer `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

## Công nghệ

- Bootstrap 6.0.0-alpha.2: navbar, drawer (`<dialog>`), container, row/col (`md:col-4`), card, utilities (`bg-1`, `fs-3xl`, `fg-3`, `py-7`, `rounded-5`…)
- CSS bổ sung: cố định chiều cao ảnh thẻ `180px` với `object-fit: cover`

## Cấu trúc thư mục

```
ex25/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/3-thac-ban-gioc.jpg
├── images/4-fansipan.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/manknogayy/cse122-2551271181.git
   ```
2. Mở thư mục `ex25/`.
3. Mở `index.html` qua máy chủ cục bộ (ví dụ extension **Live Server** trong VS Code — cần HTTP để nạp `<script type="module">`).

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex25/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
