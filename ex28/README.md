# ex28 – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

![Demo](screenshots/demo.png)

## Description

Trang **Khám phá điểm đến** trình chiếu ảnh kết hợp các tab nội dung dựng bằng **Bootstrap 6.0.0-alpha.2**. Bài 28 môn CSE122.

- `.container` giới hạn chiều rộng `900px`, tiêu đề `.text-center.fg-primary.fw-bold`.
- Carousel `#trinh` (`.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow`) với `data-bs-autoplay="true"`, 3 slide (`1-vinh-ha-long.jpg`, `2-son-doong.jpg`, `3-thac-ban-gioc.jpg`), ảnh cao `360px` (`object-fit: cover`), chú thích dùng các lớp tiện ích `position-absolute bottom-0 start-50 translate-middle-x mb-10 bg-black bg-opacity-50 fg-white`.
- Cụm điều khiển `.carousel-overlay-controls` gồm nút Trước, `.carousel-indicators` (3 nút), nút Tiếp.
- Thanh `.nav.nav-pills` căn giữa dùng `data-bs-toggle="tab"` chuyển 3 khung `.tab-pane` (`#t1` Giới thiệu, `#t2` Lịch trình, `#t3` Chi phí) trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.

## Công nghệ

- Bootstrap 6.0.0-alpha.2: `carousel-overlay`, `carousel-overlay-controls`, `nav-pills`, `tab-content`/`tab-pane`, utilities (`fg-primary`, `bg-black bg-opacity-50`, `px-7`, `py-5`…)

## Cấu trúc thư mục

```
ex28/
├── README.md
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/2-son-doong.jpg
├── images/3-thac-ban-gioc.jpg
├── index.html
└── screenshots/demo.png
```

## Installation / Usage

1. Clone repository:
   ```bash
   git clone https://github.com/manknogayy/cse122-2551271181.git
   ```
2. Mở thư mục `ex28/`.
3. Mở `index.html` qua máy chủ cục bộ (ví dụ **Live Server** trong VS Code).

**Demo trực tiếp (GitHub Pages):** https://manknogayy.github.io/cse122-2551271181/ex28/

## Author / Contact

- Họ tên: Hồ Bá Mạnh
- MSSV: 2551271181
- Môn học: CSE122
- GitHub: [manknogayy](https://github.com/manknogayy)
