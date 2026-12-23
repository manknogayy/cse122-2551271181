# ex26 – Form đăng ký với Bootstrap 6

![Demo](screenshots/demo.png)

## Description

Form đăng ký **Câu lạc bộ Lập trình Web** dựng bằng **Bootstrap 6.0.0-alpha.2**. Bài 26 môn CSE122.

- Đặt trong `.card.club-card.shadow-sm.mx-auto` (`max-width: 680px`), header `.bg-success.fg-contrast-success.fw-bold.fs-lg`.
- Biểu mẫu `#frmClb` dùng `.row.g-5` và thuộc tính `data-bs-validate` (`:user-invalid` khi người dùng đã tương tác), các ô chia `.md:col-6` và `.col-12` với `.form-field`, `.form-label.fw-semibold`, `.form-control`.
- Gồm: Họ và tên (`#hoTen`), Mã sinh viên (`#maSv`), Email (`#email`), Lớp (`select#lop.form-control`: `66KTMT1`, `66KTMT2`, `66CNTT1`, `66CNTT2`), nhóm radio `input.radio` (“HTML5 / CSS3”, “JavaScript”, “Bootstrap 6”), `textarea.form-control`, checkbox `input.check`, và cặp nút `.btn-solid.theme-secondary` (“Nhập lại”) / `.btn-solid.theme-success` (“Đăng ký”).
- Khi bấm **Đăng ký**, `js/script.js` chặn gửi mặc định, gọi `checkValidity()`; hợp lệ thì hiện `#ketQua` (`.alert.theme-success`). Khi bấm **Nhập lại**, ẩn thông báo `#ketQua`.

## Công nghệ

- Bootstrap 6.0.0-alpha.2: card, `form-field`, `form-control`, `radio`, `check`, `data-bs-validate`, `btn-solid`, `alert.theme-success`
- JavaScript: Constraint Validation API (`checkValidity`, `reportValidity`), sự kiện `submit` / `reset`

## Cấu trúc thư mục

```
ex26/
├── README.md
├── css/style.css
├── index.html
├── js/script.js
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/manknogayy/cse122-2551271181.git
   ```
2. Mở thư mục `ex26/`.
3. Mở `index.html` qua máy chủ cục bộ (ví dụ **Live Server** trong VS Code).

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex26/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
