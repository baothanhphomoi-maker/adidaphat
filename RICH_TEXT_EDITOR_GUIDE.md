# Hướng dẫn sử dụng Rich Text Editor

## GIỚI THIỆU

Hệ thống rich text editor đã được tích hợp vào Admin Dashboard, cho phép bạn viết bài với đầy đủ format:

- **Sapo in đậm** (đoạn mở đầu)
- **Trung đề in đậm, size lớn** (heading 2, 3, 4)
- **Text thường** (paragraph)
- **Chú thích ảnh** (size nhỏ hơn text, in nghiêng)
- **Hộp box màu vàng** (highlight box - warning, info, tip, note)
- **Nhiều ảnh ở nhiều vị trí khác nhau**
- **Trích dẫn** (pullquote)
- **Danh sách** (bullet list)
- **Ngăn cách** (divider)

---

## CÁCH SỬ DỤNG

### Bước 1: Tạo bài viết mới

1. Đăng nhập vào Admin Dashboard:
   ```
   https://your-domain.vercel.app/admin/login
   ```

2. Click tab **"Bài viết"** → **"Thêm bài viết mới"**

3. Điền thông tin cơ bản:
   - **Tiêu đề**: Tiêu đề bài viết
   - **Chuyên mục**: Chọn từ dropdown
   - **Tóm tắt**: Sapo ngắn (hiện ở trang chủ)
   - **Link ảnh**: URL ảnh thumbnail (upload từ Supabase Storage)
   - **Tác giả**: Tên bạn

4. Click **"Lưu"** để lưu thông tin cơ bản

### Bước 2: Mở Rich Text Editor

1. Trong danh sách bài viết, tìm bài vừa tạo

2. Click nút **"Sửa"** (biểu tượng bút chì)

3. Trong form sửa, click nút **"Viết nội dung chi tiết"** (màu xanh lá)

4. Rich Text Editor sẽ mở ra với giao diện:

```
┌─────────────────────────────────────────────┐
│  Rich Text Editor          [Preview] [Hủy] [Lưu] │
├─────────────────────────────────────────────┤
│  ─────── Thêm block ───────                 │
│  [Đoạn văn] [Tiêu đề] [Ảnh] [Trích dẫn]    │
│  [Box] [Danh sách] [Ngăn cách]             │
│                                             │
│  (Các block nội dung sẽ nằm ở đây)         │
└─────────────────────────────────────────────┘
```

---

## CÁC LOẠI BLOCK

### 1. ĐOẠN VĂN (PARAGRAPH)

**Công dụng:** Text thường, sapo, nội dung chính

**Cách dùng:**
1. Click nút **"Đoạn văn"**
2. Nhập nội dung vào textarea
3. Có thể tick vào:
   - ✅ **In đậm**: Dùng cho sapo, câu quan trọng
   - ✅ **In nghiêng**: Dùng cho chú thích, trích dẫn nhẹ

**Ví dụ:**
```
Đây là sapo in đậm ở đầu bài viết, tổng hợp các thông tin quan trọng.
[x] In đậm
```

### 2. TIÊU ĐỀ (HEADING)

**Công dụng:** Trung đề, tiêu đề phần, tiểu mục

**Cách dùng:**
1. Click nút **"Tiêu đề"**
2. Nhập nội dung tiêu đề
3. Chọn level:
   - **Heading 2 (Lớn)**: Trung đề chính
   - **Heading 3 (Trung)**: Tiêu đề phần con
   - **Heading 4 (Nhỏ)**: Tiểu mục

**Ví dụ:**
```
Chi tiết tình hình dự án Metro
Level: Heading 2 (Lớn)
```

### 3. ẢNH (IMAGE)

**Công dụng:** Chèn ảnh minh họa vào bất kỳ vị trí nào trong bài

**Cách dùng:**
1. Click nút **"Ảnh"**
2. Nhập URL ảnh (hoặc upload lên Supabase Storage → Copy URL)
3. Nhập chú thích ảnh (optional) - sẽ hiện nghiêng, size nhỏ hơn text

**Workflow thêm ảnh từ máy local:**

**Bước 1:** Upload ảnh lên Supabase Storage
- Vào Supabase Dashboard → Storage → bucket "article-images"
- Click **Upload files** → Chọn ảnh từ máy
- Click vào ảnh → Copy URL

**Bước 2:** Thêm vào Rich Text Editor
- Paste URL vào trường "URL ảnh"
- Nhập chú thích ảnh (nếu muốn)

**Ví dụ:**
```
URL ảnh: https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-tp-hcm.jpg
Chú thích ảnh: Ảnh minh họa: Tuyến Metro số 1 Bến Thành - Suối Tiên
```

**Kết quả:**
- Ảnh hiện ở vị trí đã chèn
- Chú thích hiện bên dưới, in nghiêng, size nhỏ hơn text

### 4. TRÍCH DẪN (PULLQUOTE)

**Công dụng:** Trích dẫn quan trọng từ chuyên gia, nhân vật trong bài

**Cách dùng:**
1. Click nút **"Trích dẫn"**
2. Nhập nội dung trích dẫn
3. Nhập tác giả trích dẫn (optional)

**Ví dụ:**
```
Nội dung trích dẫn: Chúng tôi cam kết sẽ làm việc hết mình để mang lại cuộc sống tốt đẹp hơn cho người dân thành phố.
Tác giả trích dẫn: Chủ tịch UBND TP.HCM
```

**Kết quả:**
- Trích dẫn hiện trong box gradient xanh
- Chữ to, đậm, nổi bật
- Tác giả hiện bên dưới, có gạch đầu dòng

### 5. HỘP BOX (HIGHLIGHT BOX)

**Công dụng:** Nhấn mạnh thông tin quan trọng, cảnh báo, mẹo, ghi chú

**Các loại box:**
- **Xanh dương - Thông tin (Info)**: Thông tin bổ sung
- **Vàng - Cảnh báo (Warning)**: Lưu ý quan trọng
- **Xanh lá - Mẹo (Tip)**: Mẹo nhỏ, gợi ý
- **Xám - Ghi chú (Note)**: Ghi chú phụ

**Cách dùng:**
1. Click nút **"Box"**
2. Chọn loại box từ dropdown
3. Nhập tiêu đề box (vd: "Lưu ý", "Quan trọng", "Mẹo")
4. Nhập nội dung box

**Ví dụ:**
```
Loại box: Vàng - Cảnh báo
Tiêu đề box: LƯU Ý
Nội dung box: Người dân cần theo dõi thông tin chính thức từ các cơ quan chức năng để cập nhật tình hình mới nhất.
```

**Kết quả:**
- Box màu vàng với viền cam
- Tiêu đề "LƯU Ý" in đậm, uppercase
- Nội dung bên dưới

### 6. DANH SÁCH (LIST)

**Công dụng:** Liệt kê các điểm, đặc điểm, bước thực hiện

**Cách dùng:**
1. Click nút **"Danh sách"**
2. Nhập từng điểm
3. Click **"+ Thêm điểm mới"** để thêm dòng mới
4. Click nút **X** bên cạnh để xóa điểm

**Ví dụ:**
```
Điểm 1: Tăng cường hợp tác giữa các cơ quan nhà nước và doanh nghiệp
Điểm 2: Đẩy mạnh các chương trình an sinh xã hội
Điểm 3: Nâng cao chất lượng dịch vụ công
Điểm 4: Tối ưu hóa quy trình thủ tục hành chính
```

**Kết quả:**
- Danh sách hiện với chấm tròn màu xanh
- Mỗi điểm một dòng, căn lề trái

### 7. NGĂN CÁCH (DIVIDER)

**Công dụng:** Tạo đường kẽ ngang ngăn cách các phần

**Cách dùng:**
1. Click nút **"Ngăn cách"**
2. Đường kẽ ngang sẽ xuất hiện

**Công dụng:**
- Phân tách các phần nội dung
- Tạo cảm giác thoáng cho bài viết

---

## QUẢN LÝ BLOCKS

### Di chuyển block

Mỗi block có 2 nút di chuyển:
- **↑**: Di chuyển lên trên
- **↓**: Di chuyển xuống dưới

**Cách dùng:**
1. Hover vào block
2. Click nút di chuyển tương ứng

### Sửa block

1. Click nút **bút chì** trên block
2. Block sẽ chuyển sang chế độ edit
3. Sửa nội dung
4. Click lại nút bút chì để xem preview

### Xóa block

1. Click nút **X** trên block
2. Block sẽ bị xóa ngay lập tức

---

## PREVIEW MODE

**Công dụng:** Xem trước bài viết trước khi lưu

**Cách dùng:**
1. Click nút **"Preview"** ở header
2. Xem bài viết với đầy đủ format
3. Click **"Edit Mode"** để quay lại chỉnh sửa

---

## WORKFLOW HOÀN CHỈNH

### Ví dụ: Viết bài về "Metro TP.HCM"

**1. Tạo bài viết cơ bản:**
```
Tiêu đề: "Metro Số 1: Dự Án Vịnh Biển Sắp Hoàn Thành"
Chuyên mục: Thành phố hôm nay
Tóm tắt: Sau hơn 10 năm thi công, tuyến Metro số 1 đã hoàn thành hơn 99%...
Link ảnh: https://... (ảnh thumbnail)
Tác giả: Minh Tuấn
```

**2. Mở Rich Text Editor:**
- Click "Viết nội dung chi tiết"

**3. Thêm nội dung theo thứ tự:**

**Block 1 - Sapo (Đoạn văn):**
```
Sau hơn một thập kỷ chờ đợi, dự án Metro số 1 Bến Thành - Suối Tiên đang tiến đến giai đoạn hoàn thành quan trọng nhất. Đây là tuyến đường sắt đô thị đầu tiên tại TP.HCM với tổng mức đầu tư hơn 43.700 tỷ đồng.
[x] In đậm
```

**Block 2 - Ảnh minh họa:**
```
URL: https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-ben-thanh.jpg
Chú thích: Tuyến Metro số 1 Bến Thành - Suối Tiên (Ảnh: VNA)
```

**Block 3 - Tiêu đề phần:**
```
Chi tiết tình hình dự án
Level: Heading 2
```

**Block 4 - Đoạn văn thường:**
```
Theo báo cáo mới nhất từ Ban Quản lý Đường sắt đô thị, đến tháng 5/2026, dự án đã hoàn thành 99% khối lượng công việc...
```

**Block 5 - Trích dẫn:**
```
Nội dung: "Chúng tôi cam kết sẽ vận hành an toàn, đúng tiến độ để phục vụ người dân thành phố."
Tác giả: Giám đốc Ban Quản lý Đường sắt đô thị
```

**Block 6 - Tiêu đề phần:**
```
Các thông số kỹ thuật
Level: Heading 2
```

**Block 7 - Danh sách:**
```
Tuyến đường dài 19,7km
14 nhà ga (11 ga trên cao, 3 ga ngầm)
Vận tải 160.000 hành khách/ngày
Giờ vận hành: 5h00 - 23h00
```

**Block 8 - Box cảnh báo:**
```
Loại box: Vàng - Cảnh báo
Tiêu đề: LƯU Ý
Nội dung: Người dân cần theo dõi thông tin chính thức từ Ban Quản lý để cập nhật lịch vận hành chính xác.
```

**Block 9 - Ảnh thứ 2:**
```
URL: https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-ga-ngam.jpg
Chú thích: Nhà ga ngầm Bến Thành (Ảnh minh họa)
```

**Block 10 - Đoạn kết:**
```
Dự kiến vận hành thương mại vào tháng 12/2026, Metro số 1 sẽ mở ra kỷ nguyên mới cho giao thông đô thị tại TP.HCM...
```

**4. Preview:**
- Click **"Preview"** để xem bài hoàn chỉnh
- Kiểm tra format, vị trí ảnh, màu sắc

**5. Lưu:**
- Click **"Lưu"** để lưu vào database
- Bài viết tự động cập nhật trên website

---

## TIPS & BEST PRACTICES

### 1. Sắp xếp block logic:

```
[ Sapo in đậm ]
[ Ảnh minh họa lớn ]
[ Tiêu đề phần 1 ]
[ Đoạn văn 1 ]
[ Trích dẫn ]
[ Đoạn văn 2 ]
[ Danh sách ]
[ Tiêu đề phần 2 ]
[ Box cảnh báo ]
[ Ảnh minh họa 2 ]
[ Đoạn kết ]
```

### 2. Sử dụng heading phù hợp:

- **Heading 2**: Trung đề chính (2-3 lần/bài)
- **Heading 3**: Phần con (3-5 lần/bài)
- **Heading 4**: Tiểu mục (ít dùng)

### 3. Chú thích ảnh:

- Luôn thêm chú thích ảnh
- Ghi nguồn ảnh (nếu có)
- Ngắn gọn, súc tích

### 4. Sử dụng box thông minh:

- **Info**: Thông tin bổ sung
- **Warning**: Cảnh báo quan trọng
- **Tip**: Mẹo nhỏ, gợi ý
- **Note**: Ghi chú phụ

### 5. Trích dẫn:

- Dùng cho statement quan trọng
- Luôn ghi tác giả
- Không lạm dụng (1-2 trích dẫn/bài)

---

## TROUBLESHOOTING

### Lỗi: Ảnh không hiện?

**Nguyên nhân:** URL ảnh không đúng

**Giải pháp:**
1. Mở URL trong browser → xem có tải được không
2. Kiểm tra URL có đúng format: `https://...supabase.co/storage/v1/object/public/article-images/...`
3. Upload lại ảnh lên Supabase Storage

### Lỗi: Block bị sai vị trí?

**Giải pháp:**
1. Click nút ↑ hoặc ↓ để di chuyển block
2. Sắp xếp lại theo thứ tự mong muốn

### Lỗi: Preview không giống mong đợi?

**Giải pháp:**
1. Kiểm tra type block đã đúng chưa
2. Kiểm tra các trường đã điền đủ chưa
3. Xem ArticleContentRenderer component để hiểu format

### Lỗi: Content không lưu?

**Nguyên nhân:** Lỗi database connection

**Giải pháp:**
1. Kiểm tra console log (F12) trong browser
2. Kiểm tra Supabase credentials trong `.env`
3. Kiểm tra RLS policies trong Supabase Dashboard

---

## TÓM TẮT

| Thành phần | Giao diện | Màu sắc |
|------------|-----------|---------|
| Sapo | In đậm, font thường | Đen |
| Heading 2 | Size 26px, đậm | Đen |
| Heading 3 | Size 22px, đậm | Đen |
| Đoạn văn | Size 17px | Xám đậm |
| Chú thích ảnh | Size 14px, nghiêng | Xám nhạt |
| Trích dẫn | Box gradient xanh, size 20px | Xanh |
| Box Warning | Box vàng + viền cam | Vàng/Đen |
| Box Info | Box xanh + viền xanh | Xanh/Đen |
| Box Tip | Box xanh lá + viền xanh lá | Xanh lá/Đen |
| Box Note | Box xám + viền xám | Xám/Đen |
| Danh sách | Chấm tròn xanh | Xanh/Đen |

**Workflow:**
1. Tạo bài → Lưu thông tin cơ bản
2. Mở Rich Text Editor → Thêm blocks
3. Preview → Kiểm tra
4. Lưu → Tự động cập nhật website
