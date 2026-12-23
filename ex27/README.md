# ex27 – Trang sản phẩm với Card, Dialog & Accordion (Bootstrap 6)

![Demo](screenshots/demo.png)

## Description

Trang **Danh lam thắng cảnh** dựng bằng **Bootstrap 6.0.0-alpha.2** kết hợp lưới Card, Accordion (`<details name="faq">`) và hộp thoại Dialog (`<dialog>`). Bài 27 môn CSE122.

- Tiêu đề `h1.text-center.fg-danger` “Danh lam thắng cảnh”.
- Lưới thẻ `.row.g-7` với cột `.sm:col-6.lg:col-4`: Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha. Mỗi thẻ `.card.h-100.shadow-sm`, ảnh `.card-img-top` cao `180px` (`object-fit: cover`), nút “Chi tiết” `.btn-solid.theme-danger.mt-auto.w-100` (`data-bs-toggle="dialog"`, `data-bs-target="#dlg"`).
- Hộp thoại `<dialog class="dialog" id="dlg">` cập nhật tiêu đề `#dlgTitle` và nội dung `#dlgBody` theo `data-title` / `data-info` của nút vừa bấm qua sự kiện `show.bs.dialog`.
- Accordion `.accordion.theme-primary.mt-7.theme-sm` dùng thẻ `<details class="accordion-item" name="faq">` nguyên bản của trình duyệt (mục 1 mở sẵn, mục 2 đóng; tự đóng mục kia khi mở mục mới mà không cần JavaScript).

## Công nghệ

- Bootstrap 6.0.0-alpha.2: `card`, `dialog`, `accordion` (`<details>`/`<summary>`), lưới `.sm:col-6.lg:col-4`, `btn-solid.theme-*`
- JavaScript ES module: lắng nghe sự kiện `show.bs.dialog`

## Cấu trúc thư mục

```
ex27/
├── README.md
├── css/style.css
├── images/1-son-doong.jpg
├── images/2-mekong.jpg
├── images/3-phong-nha.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/manknogayy/cse122-2551271181.git
   ```
2. Mở thư mục `ex27/`.
3. Mở `index.html` qua máy chủ cục bộ (ví dụ **Live Server** trong VS Code).

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex27/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
