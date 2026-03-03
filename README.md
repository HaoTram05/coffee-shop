"# Website Bán Nguyên Liệu Coffee

Website bán nguyên liệu coffee được xây dựng bằng HTML, CSS, JavaScript thuần túy.

## Cấu trúc thư mục

```
website/
├── index.html              # Trang chủ
├── products.html           # Trang sản phẩm
├── about.html              # Trang giới thiệu
├── contact.html            # Trang liên hệ
├── css/
│   ├── style.css          # CSS chính
│   ├── responsive.css     # CSS responsive
│   └── animations.css     # CSS animations
├── js/
│   ├── main.js            # JavaScript chính
│   ├── products.js        # Dữ liệu sản phẩm
│   └── modal.js           # Xử lý modal
└── img/
    ├── hero-bg.jpg        # Ảnh banner
    ├── about-bg.jpg       # Ảnh giới thiệu
    └── products/          # Ảnh sản phẩm
        ├── coffee1.jpg
        ├── coffee2.jpg
        └── ...
```

## Tính năng

### Trang chủ (index.html)
- Hero banner với call-to-action
- Danh mục sản phẩm (4 loại)
- Sản phẩm nổi bật
- Giới thiệu ngắn về cửa hàng

### Trang sản phẩm (products.html)
- Hiển thị tất cả sản phẩm (25 sản phẩm)
- Lọc theo danh mục (Hạt Coffee, Bột Coffee, Máy Pha, Dụng Cụ)
- Tìm kiếm sản phẩm
- Sắp xếp theo tên và giá
- Click vào sản phẩm để xem chi tiết trong modal

### Trang giới thiệu (about.html)
- Câu chuyện về cửa hàng
- Giá trị cốt lõi
- Cam kết chất lượng

### Trang liên hệ (contact.html)
- Thông tin liên hệ
- Form liên hệ (hiển thị thông báo thành công)
- Giờ làm việc

### Modal chi tiết sản phẩm
- Hình ảnh sản phẩm
- Thông tin đầy đủ (giá, xuất xứ, hương vị, hạn sử dụng)
- Sản phẩm liên quan

## Hướng dẫn chạy

### Cách 1: Mở trực tiếp
1. Tìm file `index.html` trong thư mục `website/`
2. Double click để mở trong trình duyệt

### Cách 2: Sử dụng Live Server (Khuyến nghị)
1. Cài đặt extension \"Live Server\" trong VS Code
2. Mở thư mục `website/` trong VS Code
3. Right-click vào `index.html` → \"Open with Live Server\"
4. Website sẽ tự động mở tại http://127.0.0.1:5500/

### Cách 3: Sử dụng Python HTTP Server
```bash
cd website/
python -m http.server 8000
# Truy cập http://localhost:8000/
```

## Công nghệ sử dụng

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Animations
- **JavaScript**: ES6+, DOM manipulation
- **Google Fonts**: Playfair Display, Open Sans

## Tính năng responsive

Website hoạt động tốt trên:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## Màu sắc chủ đạo

- Primary: #6F4E37 (Coffee Bean Brown)
- Secondary: #C8A882 (Latte)
- Accent: #2D5016 (Coffee Leaf Green)
- Cream: #F5F1ED

## Danh mục sản phẩm

### Hạt Coffee (6 sản phẩm)
- Arabica Đà Lạt, Sơn La
- Robusta Buôn Ma Thuột
- Culi Đặc Biệt
- Blend

### Bột Coffee (6 sản phẩm)
- Espresso
- Cappuccino
- Latte
- Mocha
- Phin truyền thống

### Máy Pha (6 sản phẩm)
- Máy Espresso (Delonghi, Breville)
- Máy Drip (Hario, French Press)
- Máy Xay (Hario, Timemore)

### Dụng Cụ (7 sản phẩm)
- Phin pha
- Giấy lọc
- Cân điện tử
- Tamper
- Bình đựng sữa
- Nhiệt kế
- Hũ đựng coffee

## Tương lai phát triển

- [ ] Thêm chức năng giỏ hàng
- [ ] Backend với Node.js
- [ ] Database để lưu sản phẩm
- [ ] Đăng nhập/đăng ký
- [ ] Thanh toán online
- [ ] Admin dashboard

## Tác giả

Đồ án Lập trình Web Cơ Bản - 2025

## License

MIT License - Tự do sử dụng cho mục đích học tập
"