# ex18 – Bông điên điển – món ngon mùa nước nổi

![Demo](screenshots/demo.png)

## Description

Trang bài viết “Bông điên điển – món ngon mùa nước nổi” kèm khối “Hương vị miền Nam” liệt kê
7 món đặc sản. Bài 18 môn CSE122 (Chương 3 – CSS3).

- Tiêu đề màu cam `#E65100`, cỡ lớn, kèm phụ đề.
- Chữ cái đầu đoạn mở đầu là **drop cap** màu `#E65100` (`p::first-letter`).
- Ảnh hoa nổi bên phải (`float: right`), bo góc, có chú thích.
- Khối `aside` “Hương vị miền Nam”: viền `#2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng màu
  `#2E7D32`, danh sách **chia 2 cột** bằng `columns: 2`, dấu đầu dòng là ảnh `icon_list_c.gif`.
- Điện thoại: ảnh nằm giữa, danh sách về 1 cột.

## Công nghệ

- HTML5: `article`, `header`, `figure/figcaption`, `aside`, `ul`
- CSS3: `::first-letter`, `float`, `columns`, `list-style-image`, `break-inside`, media query

## Cấu trúc thư mục

```
ex18/
├── README.md
├── css/style.css
├── images/Diendien.jpg
├── images/icon_list_c.gif
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/manknogayy/cse122-2551271181.git
   ```
2. Mở thư mục `ex18/`.
3. Mở `index.html` bằng trình duyệt, dùng extension **Live Server** trong VS Code,
   hoặc chạy `npm run ex18` ở thư mục gốc.

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex18/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
