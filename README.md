# PHUC PC — Website Redesign

Website tĩnh HTML / CSS / JavaScript, dùng trực tiếp trên GitHub Pages, không cần backend hoặc bước build.

## Cấu trúc thư mục

- `index.html`: các trang và khung giao diện.
- `css/style.css`: giao diện đen–đỏ, responsive, animation và hỗ trợ `prefers-reduced-motion`.
- `js/data.js`: dữ liệu gốc `componentPrices`, `shopeeLinks`, `buildsSource`, bộ gom `builds`, danh sách cấu hình mới `PC_BUILDS`, FPS database, game list, nhận diện GPU và fallback.
- `js/app.js`: menu, điều hướng, lọc giá, chi tiết linh kiện, popup mua hộ, sao chép tin nhắn, so sánh PC và tính FPS.
- `images/phucpc-cat-logo.jpg`: ảnh mèo gốc bạn đã gửi.

## Dữ liệu đã migrate

- 28 cấu hình: 14 PC Chính Đạo, 10 PC Tà Đạo, 4 PC X99.
- 228 dòng linh kiện trong các cấu hình.
- 172 mục giá linh kiện và 182 mục link Shopee trong các bảng gốc.
- 19 game, FPS database, `phucExtraGames`, `phucExtraFPS`, `phucGpuFallback`, `phucFPSGpuFallback`, và các hàm nhận diện GPU / tính FPS gốc.
- Giá cấu hình được tính bằng đúng hàm tổng giá linh kiện của website gốc. Tên linh kiện đầy đủ vẫn được giữ trong `fullName`; chỉ `displayName` được rút gọn để hiển thị.

Đã chạy kiểm tra Node.js: 28 cấu hình đều có bản ghi mới; 228 dòng linh kiện khớp tên gốc, giá và URL Shopee với dữ liệu nguồn; không phát hiện sai lệch giá/link hoặc cấu hình X99 bị xếp nhầm nhóm. Một số cấu hình/game không có dữ liệu FPS tương ứng sẽ được báo là chưa có dữ liệu, không tự tạo số liệu thay thế.

## Tài nguyên hình ảnh còn thiếu trong upload

Bạn mới đính kèm riêng logo mèo và file HTML, chưa đính kèm thư mục `images/` cũ. Vì vậy, file ZIP có logo mèo gốc nhưng chưa thể chứa các ảnh/logo cũ sau:

- `images/shopee-logo.png`
- `images/zalo-logo.png`
- `images/tiktok-logo.png`
- Ảnh 19 game, ví dụ `images/valorant.png`, `images/lol.png`, `images/minecraft.png`…

Các đường dẫn ảnh gốc đã được giữ trong mã nguồn. Trước khi deploy, hãy **merge thư mục `images/` cũ của website vào thư mục `images/` trong gói này**, giữ lại `phucpc-cat-logo.jpg`. `ASSET_NOTE.txt` liệt kê các file hình ảnh cần có. Phần xem trước game chỉ hiển thị ảnh gốc theo đường dẫn trong `fpsGames`; nếu file nào bị thiếu, ảnh đó sẽ được ẩn và ghi cảnh báo trong console, không thay bằng chữ cái hoặc emoji. Logo Shopee/Zalo/TikTok cũng cần giữ nguyên trong thư mục ảnh cũ.

## Thêm cấu hình mới

Mở `js/data.js`, tìm `// ADD NEW PC CONFIGURATIONS HERE` và thêm một object vào `PC_BUILDS`:

```js
PC_BUILDS.push({
  id: 'pc-new-001',
  category: 'chinh-dao', // chinh-dao | ta-dao | x99
  name: 'Tên cấu hình',
  totalPrice: 0,
  parts: [
    {
      type: 'CPU',
      fullName: 'TÊN GỐC ĐẦY ĐỦ',
      displayName: 'Tên hiển thị',
      price: 0,
      shopeeUrl: 'URL_SHOPEE_THẬT'
    }
  ]
});
```

Với cấu hình mới, cập nhật `totalPrice` cùng giá từng linh kiện và dùng URL Shopee thực tế. `fullName` là tên nội bộ; không dùng tên rút gọn làm khóa tra cứu.

## Cập nhật game và FPS

Tìm phần `// GAME AND FPS DATABASE` trong `js/data.js`. Các mảng FPS luôn theo thứ tự `[LOW, MEDIUM, HIGH]`. Ảnh game dùng đường dẫn `images/` cũ. FPS trên trang chỉ là số tham khảo từ dữ liệu gốc.

## Đưa lên GitHub Pages

1. Giải nén gói ZIP.
2. Merge các ảnh/logo từ thư mục `images/` cũ vào `PHUC-PC/images/`.
3. Chép nội dung thư mục `PHUC-PC/` vào thư mục gốc repo GitHub Pages (giữ nguyên cấu trúc `css/`, `js/`, `images/`).
4. Commit và push. Các đường dẫn đều là đường dẫn tương đối nên hoạt động cả khi repo được host dưới một subdirectory.

Bạn có thể mở `index.html` trực tiếp để xem giao diện; dùng GitHub Pages để kiểm tra đầy đủ các ảnh/logo đã merge.


## Tinh chỉnh giao diện — 21/12/2026

Bản này được tinh chỉnh trên nền website hiện tại, không thay thế cấu trúc hay bộ dữ liệu gốc:

- Khôi phục font `Arial, Helvetica, sans-serif` theo đúng CSS của phiên bản website trước; không thêm font tải ngoài.
- Tăng cỡ chữ và khoảng cách ở tên cấu hình, MAIN, CPU, RAM, VGA, giá linh kiện, nút thao tác, bộ lọc và bảng FPS. Tên linh kiện dài được phép xuống dòng tự nhiên.
- Làm rõ trạng thái, viền, vùng bấm và focus bàn phím của các nút; tăng kích thước nút hamburger và mục điều hướng.
- Bỏ các nhãn kỹ thuật/trang trí nhỏ không cần thiết quanh tiêu đề và thẻ cấu hình.
- Sửa lỗi Trang Chủ: mọi nút có `data-route` dùng chung hàm `navigate()`, gồm cả nút Trang Chủ trong trang danh mục; logo PHUC PC cũng điều hướng trực tiếp về `#home`. Menu tự đóng sau khi chọn trang. Điều hướng vẫn dùng URL hash để hỗ trợ mở trực tiếp, refresh và Back/Forward của trình duyệt.
- Giữ nguyên `js/data.js`; số lượng cấu hình, linh kiện, dữ liệu FPS, giá và Shopee không bị thay đổi trong lần tinh chỉnh này.

## Kiểm tra sau tinh chỉnh

Đã kiểm tra cú pháp JavaScript, phân tích cú pháp CSS, cấu trúc HTML (không có ID trùng), đúng 3 thẻ danh mục ở trang chủ, 4 mục điều hướng, và dữ liệu có 28 cấu hình / 228 linh kiện / 19 game. Việc chạy thử tương tác trực tiếp trong trình duyệt tự động không hoàn tất được trong môi trường thực thi hiện tại; bạn nên kiểm tra luồng mở cấu hình → Quay lại danh sách → Trang Chủ và Back/Forward sau khi mở website trên máy hoặc GitHub Pages.


## Bản tinh chỉnh font tiếng Việt và ảnh game

- Font giao diện dùng **Be Vietnam Pro** trước Inter/Manrope và các font hệ thống dự phòng (`Segoe UI`, `system-ui`, Arial). Font được nạp qua Google Fonts với `display=swap`; nếu không có kết nối mạng, trình duyệt dùng `Segoe UI`, Arial hoặc sans-serif để chữ vẫn hiển thị. Be Vietnam Pro có bộ ký tự tiếng Việt.
- Đã bỏ rule CSS cũ áp `Arial` lên mọi phần tử, vốn ghi đè font giao diện được khai báo trước đó.
- Chuỗi động được chuẩn hóa Unicode NFC trước khi hiển thị/sao chép để hạn chế lỗi dấu do dữ liệu Unicode phân rã. Cụm kiểm tra “Mua hộ” và “Mua hộ linh kiện” được giữ nguyên tiếng Việt.
- Logo/ảnh game dùng đúng các tên file đã có trong source gốc: `valorant.png`, `lol.png`, `minecraft.png`, `deltaforce.png`, `cs2.png`, `genshin.png`, `honkai.png`, `wukong.png`, `freefire.png`, `wuthering.png`, `callofduty.png`, `roblox.png`, `fortnite.png`, `gta5.png`, `apex.png`, `dota2.png`, `eldenring.png`, `rocketleague.png`. `Minecraft + Shader` dùng chung ảnh Minecraft như website gốc.
- Các đường dẫn ảnh vẫn là tương đối (`images/...`) để hoạt động trong thư mục dự án GitHub Pages. **Giữ nguyên thư mục `images/` hiện có trên GitHub khi cập nhật các file website**; ZIP bạn tải lên không có bản sao các ảnh game từ repo.
- Ảnh game trong khu vực xem trước dùng `object-fit: contain`, không nhuộm màu hay kéo méo ảnh. Khi ảnh không tải được, ký tự dự phòng vẫn còn.

### Xác minh tài nguyên từ repository

Đã đối chiếu các đường dẫn game nói trên với tên file được tham chiếu trong website gốc và mở kiểm tra các ảnh ở `https://raw.githubusercontent.com/phucpc1309/PHUCPC913/main/images/`. Các hình ảnh hiện có không phải tất cả đều là logotype chữ thuần; một số là icon/ảnh nhận diện game trong kho hiện tại. Website dùng nguyên ảnh repository, không tự tạo hoặc thay bằng ảnh ngẫu nhiên.

## Cập nhật trang chủ — ảnh lựa chọn lối chơi

- `images/home-pc-chinh-dao.webp`: panel PC Chính Đạo được cắt từ ảnh ghép do người dùng cung cấp.
- `images/home-pc-ta-dao.webp`: panel PC Tà Đạo được cắt từ cùng ảnh ghép.
- `images/home-pc-x99-x79.webp`: toàn bộ panel PC X99 & PC X79, giữ hai bộ máy cùng trong một ảnh như yêu cầu.

Ba ảnh được tách theo các đường phân cách có sẵn và lưu WebP lossless; không tái tạo, thay màu hoặc kéo giãn artwork. Trang chủ sử dụng `object-fit: contain` để giữ trọn khung hình. Chỉ ba khung ảnh trong phần lựa chọn lối chơi được thay; tên danh mục, nút và `data-category` không thay đổi.

Typography được điều chỉnh nhẹ ở các tiêu đề, thông tin cấu hình và nút; hệ font Be Vietnam Pro cùng fallback hiện có được giữ nguyên.


## Bản tinh chỉnh tiếp theo — ảnh PC, logo game và danh mục Tà Đạo

- Ảnh Chính Đạo, Tà Đạo và X99/X79 dùng `object-fit: contain`; vùng ảnh được nới cao hơn, bỏ phóng to khi hover và không cắt khung ảnh. Ảnh X99/X79 giữ nguyên toàn bộ bố cục hai máy trong cùng một ảnh.
- Phần xem trước game chỉ nạp ảnh qua `game.icon` từ đường dẫn gốc `images/*.png`. Không còn chữ cái đầu/emoji giả làm logo khi ảnh không tải được.
- `fpsGames` tiếp tục gồm 19 game và 18 tệp ảnh riêng; Minecraft + Shader dùng chung `images/minecraft.png`.
- Trang PC Tà Đạo có mô tả riêng về NVIDIA CMP 30HX, CMP 40HX, P104-100, P106-100 và ví dụ CPU Intel Xeon E5-1230 v5. Nội dung nhắc người xem kiểm tra từng cấu hình cụ thể, không tuyên bố tương thích chung.
- Quy tắc phân loại tiếp tục ưu tiên X99; bổ sung nhận diện P106-100 và E5-1230 v5 để hỗ trợ cấu hình mới. Dữ liệu cấu hình, giá, link Shopee và FPS hiện hữu không được sửa.
- Khi cập nhật GitHub Pages, giữ nguyên thư mục `images/` hiện có. ZIP nguồn không chứa lại toàn bộ logo game gốc do thư mục đó không có trong tệp ZIP được gửi; các đường dẫn trong mã vẫn dùng chính xác tên file của repository.
