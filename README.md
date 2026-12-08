# Landing page Vitamin D3 K2 Pure Vitality 30ml

Trang bán Pure Vitality Vitamin D3 with K2 + NZ Apple trên polome.vn. Vuốt để xoay lọ 3D, mỗi mặt hiện một nhóm thông tin: công dụng, cách dùng, thời gian, thành phần.

Đây là **trang tĩnh**: HTML, CSS, JavaScript và ảnh, dưới 1 MB. Không cần build, không có máy chủ, không dùng thư viện ngoài.

## Lấy code

```bash
git clone https://github.com/qanh140303-design/d3k2-landing.git d3k2
```

Hoặc trên GitHub: bấm **Code**, chọn **Download ZIP**.

## Đưa lên polome.vn

Đường dẫn dự kiến: **https://polome.vn/d3k2/**

1. Chép `index.html`, `css/`, `js/`, `img/`, `fonts/` vào thư mục `d3k2` trong thư mục file tĩnh của web Polome.
2. Đường dẫn phải có dấu `/` ở cuối, vì trang dùng đường dẫn tương đối.

Express (đặt trước route 404):

```js
app.use('/d3k2', express.static('/duong/dan/toi/d3k2'));
```

Nginx:

```nginx
location = /d3k2 { return 301 /d3k2/; }
location /d3k2/ { alias /duong/dan/toi/d3k2/; index index.html; }
```

Nếu đặt ở đường dẫn khác, sửa `https://polome.vn/d3k2/` trong phần `<head>` của `index.html`.

## Nút mua

- **Trên polome.vn:** cho đúng gói vào giỏ (`localStorage`, khoá `cart`, dạng `{ id: "15", v, q }`) rồi mở `/gio-hang`. `v`: 0 là 1 lọ, 1 là 2 lọ, 2 là 1 lọ và 1 hộp váng sữa canxi.
- **Ở nơi khác:** mở trang sản phẩm trên Polome.
- Đổi thứ tự phân loại trên Polome thì phải sửa theo trong `js/site.js`.

## Kiểm tra sau khi deploy

- Vuốt ngang trên lọ hoặc phần thông tin: lọ xoay, thông tin đổi theo. Để yên: lọ tự quay chậm, khoảng 8 giây rưỡi sang một phần, vạch nhỏ dưới tên phần chạy dần. Nút tròn để dừng.
- Phần "Nhà mình dùng một lọ được bao lâu?": bấm cộng, trừ, số ngày đổi theo.
- Bấm mua cả ba gói, xem giỏ có đúng gói, số lượng và giá.
- Bấm "Xem hồ sơ" để chắc link PDF còn chạy.
- Dán link vào Zalo hoặc Facebook để xem ảnh xem trước.

Máy không chạy được 3D thì trang tự dùng ảnh phẳng.

Độ nét của lọ 3D được chọn một lần lúc tải trang, không đổi giữa chừng. Đừng giảm độ nét dựa trên số hình mỗi giây: iPhone bật tiết kiệm pin luôn chạy 30 hình/giây dù máy khoẻ, và mỗi lần đổi độ nét khách sẽ thấy lọ nhảy.

## Sửa nội dung

- **Giá:** sửa dòng `GIA` ở đầu `js/site.js`, rồi tìm giá cũ trong `index.html` (dạng `390.000₫` và `390000`).
- **Chữ:** sửa trong `index.html`.
- **Tốc độ tự quay:** `QUAY` và `DOC` (mili giây) trong `js/site.js`.
- Sửa file CSS hoặc JS xong, tăng số `?v=` của file đó trong `index.html`.

## Lưu ý về nội dung

- Độ tuổi, liều dùng, công dụng, hàm lượng lấy theo hồ sơ công bố 6605/2024/ĐKSP. **Không ghi "dùng từ sơ sinh"**: hồ sơ ghi trẻ từ 1 tuổi trở lên.
- Không ghi "tim mạch", "tăng chiều cao", "brain health": không có trong công dụng đã công bố.
- Luôn giữ câu "Thực phẩm này không phải là thuốc, không có tác dụng thay thế thuốc chữa bệnh".
- Nhãn trên lọ 3D là mẫu nhãn trong hồ sơ công bố, thân lọ là ảnh sản phẩm trên Polome.
- Chưa có đánh giá trên Polome nên trang không có phần đánh giá.
- Font Be Vietnam Pro dùng giấy phép SIL Open Font License 1.1.
