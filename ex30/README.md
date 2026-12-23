# ex30 – Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

![Demo](screenshots/demo.png)

## Description

Bảng điều khiển **CSE.TLU Admin** dựng bằng **Bootstrap 6.0.0-alpha.2**. Bài 30 môn CSE122.

- Bố cục toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100`.
- Sidebar `aside.sidebar.bg-inverse.fg-white.p-5` rộng `250px`, tiêu đề `CSE.TLU Admin` và menu dọc `ul.nav.flex-column.gap-1.mt-5` (mục `Tổng quan` nổi bật bằng `.active.bg-primary.fg-white.rounded`, các mục khác `.fg-white.fg-opacity-50`).
- Khu nội dung chính `main.col.p-7`: thanh tiêu đề “Bảng điều khiển học phần Web” + nút `+ Thêm bài tập` (`.btn-solid.theme-primary.btn-sm`), 4 thẻ thống kê `.row.g-5.mb-7 > .md:col-3` (Sinh viên 128, Đã nộp 96, Chưa nộp 32, Điểm TB 7.8) kèm thanh `.progress` (`.progress-bar.theme-*`), và khối “Tiến độ theo chương” dùng `.list-group.list-group-flush` với `.badge.theme-*`.

## Công nghệ

- Bootstrap 6.0.0-alpha.2: `bg-inverse`, `fg-white`, `fg-opacity-50`, `md:col-3`, `btn-solid.theme-*`, `progress-bar.theme-*`, `list-group`, `badge.theme-*`

## Cấu trúc thư mục

```
ex30/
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
2. Mở thư mục `ex30/`.
3. Mở `index.html` qua máy chủ cục bộ (ví dụ **Live Server** trong VS Code).

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex30/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
