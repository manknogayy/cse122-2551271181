# ex29 – Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

![Demo](screenshots/demo.png)

## Description

Trang **Bảng kết quả học tập** gồm bảng dữ liệu sinh viên có huy hiệu trạng thái và thanh phân trang, dựng bằng **Bootstrap 6.0.0-alpha.2**. Bài 29 môn CSE122.

- Bọc trong `.container > .card.shadow-sm > .card-body`; dòng tiêu đề `.d-flex.justify-content-between.align-items-center.mb-5` gồm `h4.fw-bold.mb-0` và `span.badge.badge-lg.theme-primary` (“Học kỳ 2 - 2026”).
- Bảng `.table.table-striped.table-hover.align-middle` nằm trong `.table-responsive`, phần đầu `<thead data-bs-theme="dark">` (thay cho `.table-dark` đã bỏ ở Bootstrap 6), 5 sinh viên (`2251172801` – `2251172805`), cột trạng thái dùng `.badge.theme-success` (“Đạt”) và `.badge.theme-warning` (“Thi lại”).
- Thanh phân trang `.pagination.justify-content-center.mb-0` (Trước, `1`, `2`, `3`, Sau) kèm đoạn `<script type="module">` chuyển trạng thái `.active` và `aria-current="page"` khi bấm trang.

## Công nghệ

- Bootstrap 6.0.0-alpha.2: `table`, `table-responsive`, `data-bs-theme="dark"`, `badge.theme-*`, `pagination`
- JavaScript ES module: chuyển trạng thái trang đang chọn

## Cấu trúc thư mục

```
ex29/
├── README.md
├── css/style.css
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/manknogayy/cse122-2551271181.git
   ```
2. Mở thư mục `ex29/`.
3. Mở `index.html` qua máy chủ cục bộ (ví dụ **Live Server** trong VS Code).

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex29/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
