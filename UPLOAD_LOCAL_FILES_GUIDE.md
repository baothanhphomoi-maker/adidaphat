# Hướng dẫn Chi tiết: Upload Ảnh và Audio từ Máy Local

## GIỚI THIỆU

Bạn có:
- Bài viết tự viết với nội dung dài
- Ảnh lưu trong máy cá nhân
- Audio file lưu trong máy cá nhân

Giải pháp: **Upload tất cả lên Supabase Storage** (miễn phí hosting + CDN)

---

## PHẦN 1: SETUP SUPABASE STORAGE

### Bước 1: Tạo Buckets

1. Mở Supabase Dashboard: https://supabase.com/dashboard

2. Chọn project của bạn

3. Vào mục **Storage** trong sidebar trái

4. Click **Create a new bucket**

**Tạo 2 buckets:**

#### Bucket 1: "article-images" (cho ảnh bài viết)
```
Name: article-images
Public bucket: ✅ (CHECK vào ô này)
File size limit: 5242880 (5MB)
Allowed MIME types: image/*
```

#### Bucket 2: "radio-audio" (cho audio)
```
Name: radio-audio
Public bucket: ✅ (CHECK vào ô này)
File size limit: 52428800 (50MB)
Allowed MIME types: audio/*
```

5. Click **Create bucket** cho mỗi bucket

---

## PHẦN 2: UPLOAD ẢNH TỪ MÁY LOCAL

### Cách 1: Upload qua Supabase Dashboard (Dễ nhất)

**Bước 1: Upload ảnh**

1. Vào Storage → Click bucket **"article-images"**

2. Click nút **Upload files**

3. Chọn ảnh từ máy tính của bạn:
   - Có thể chọn nhiều ảnh cùng lúc
   - Hỗ trợ: .jpg, .jpeg, .png, .webp, .gif
   - Kích thước tối đa: 5MB/ảnh

4. Click **Upload** → Chờ upload xong

**Bước 2: Copy URL ảnh**

1. Click vào ảnh đã upload

2. Click nút **Copy URL** hoặc copy từ sidebar phải:
   ```
   https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/your-image.jpg
   ```

3. Lưu URL này để dùng khi thêm bài viết

**Ví dụ URL thực tế:**
```
https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-tp-hcm.jpg
https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/radio-studio.png
```

### Cách 2: Upload qua VS Code (Nâng cao)

**Yêu cầu:** Cài Supabase CLI (không bắt buộc, chỉ dùng nếu bạn thích command line)

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Upload file
supabase storage upload article-images ./my-image.jpg --project-ref kajhhletefflhzcjxhzo
```

---

## PHẦN 3: UPLOAD AUDIO TỪ MÁY LOCAL

### Upload qua Supabase Dashboard

**Bước 1: Upload audio file**

1. Vào Storage → Click bucket **"radio-audio"**

2. Click **Upload files**

3. Chọn file audio từ máy:
   - Hỗ trợ: .mp3, .m4a, .wav, .ogg
   - Kích thước tối đa: 50MB

4. Click **Upload**

**Bước 2: Copy URL audio**

1. Click vào file đã upload

2. Copy URL:
   ```
   https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/episode-009.mp3
   ```

3. Lưu URL này để thêm vào code

**Ví dụ URL audio:**
```
https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/interview-expert.mp3
https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/news-morning.m4a
```

---

## PHẦN 4: THÊM BÀI VIẾT DÀI VỚI ẢNH LOCAL

### Workflow hoàn chỉnh:

**Bước 1: Chuẩn bị ảnh**

1. Mở thư mục chứa ảnh trên máy tính

2. Kiểm tra định dạng và kích thước:
   - Định dạng: .jpg, .jpeg, .png (tốt nhất là .jpg)
   - Kích thước: Khuyên dùng 800x450px hoặc 16:9 ratio
   - File size: < 5MB

3. Rename ảnh tiếng Việt không dấu (để dễ quản lý):
   ```
   metro-ben-thanh.jpg (tốt)
   metro-bến-thành.jpg (tránh)
   ảnh 1.jpg (tránh)
   ```

**Bước 2: Upload ảnh lên Supabase Storage**

Làm theo **PHẦN 2** ở trên

**Bước 3: Viết bài trong Supabase Dashboard**

1. Vào **Table Editor** → **articles**

2. Click **Insert row**

3. Điền các trường:

```sql
-- THÔNG TIN CƠ BẢN
title: "Tiêu đề bài viết dài của bạn"
excerpt: "Đoạn tóm tắt ngắn gọn (hiển thị ở trang chủ, khoảng 150-200 ký tự)..."

-- NỘI DUNG ĐẦY ĐỦ
content: "
Đây là đoạn mở đầu của bài viết...

Đây là đoạn thứ hai với nội dung chi tiết...

Đây là đoạn thứ ba...

[và tiếp tục với bao nhiêu đoạn tùy thích]
"

-- CHUYÊN MỤC
category: "Thành phố hôm nay"
category_id: "thanh-pho"
category_slug: "/thanh-pho"

-- ẢNH (URL từ Supabase Storage)
image: "https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-tp-hcm.jpg"

-- TÁC GIẢ
author: "Tên Bạn"

-- TAGS
tags: ["Metro", "Giao thông", "TP.HCM", "Hạ tầng"]

-- BREAKING NEWS (optional)
is_breaking: false
```

4. Click **Save**

5. ✅ **Hoàn tất!** Bài viết xuất hiện ngay trên website

### Mẹo viết bài dài:

**Option 1: Viết trực tiếp trong Supabase Dashboard**
- Dễ nhất, nhưng không có format
- Viết từng đoạn, ngăn cách bằng xuống dòng

**Option 2: Viết trong VS Code, rồi paste vào**
- Dùng VS Code hoặc Notepad để viết
- Copy toàn bộ nội dung
- Paste vào trường `content` trong Supabase

**Option 3: Viết trong Word/Google Docs**
- Viết và format trong Word/Docs
- Copy text (không format)
- Paste vào Supabase

**Lưu ý:**
- Database hỗ trợ TEXT không giới hạn độ dài
- Có thể viết bao nhiêu đoạn tùy thích
- Xuống dòng bằng `\n` hoặc viết trực tiếp

---

## PHẦN 5: THÊM AUDIO VỚI FILE LOCAL

### Workflow hoàn chỉnh:

**Bước 1: Chuẩn bị audio file**

1. Mở thư mục chứa audio trên máy

2. Kiểm tra:
   - Định dạng: .mp3 (tốt nhất), .m4a, .wav
   - Kích thước: < 50MB (nếu lớn hơn, cần nén)
   - Chất lượng: 128kbps hoặc 192kbps (đủ tốt cho web)

3. Rename file không dấu:
   ```
   phỏng-vấn-chuyên-gia.mp3 (tránh tiếng Việt)
   interview-expert.mp3 (tốt nhất)
   ```

**Bước 2: Upload audio lên Supabase Storage**

Làm theo **PHẦN 3** ở trên

**Bước 3: Upload ảnh thumbnail cho audio**

1. Chuẩn bị ảnh thumbnail (800x800px hoặc vuông)

2. Upload lên bucket **"article-images"**

3. Copy URL ảnh

**Bước 4: Thêm episode vào database**

1. Supabase Dashboard → Table Editor → radio_episodes

2. Insert row:

```sql
id: "ep-009"
title: "Tiêu đề Episode của Bạn"
description: "Mô tả chi tiết về nội dung episode, có thể viết dài..."
host_name: "Tên Host"
duration: 1800  -- Tính bằng giây (30 phút = 1800s)
```

**Bước 5: Tính thời lượng audio**

Mở file audio trong media player → Xem duration:

```
Ví dụ:
- 15 phút = 900 giây
- 30 phút = 1800 giây
- 45 phút = 2700 giây
- 60 phút = 3600 giây
- 90 phút = 5400 giây
```

Hoặc dùng tool online: https://www.mp3duration.com

**Bước 6: Cập nhật code trong VS Code**

1. Mở file: `src/data/radioEpisodes.ts`

2. Thêm object mới vào mảng:

```typescript
{
  id: 'ep-009',  // PHẢI GIỐNG với id trong database
  title: 'Tiêu đề Episode của Bạn',
  description: 'Mô tả chi tiết về nội dung episode...',
  thumbnail: 'https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/audio-thumbnail-009.jpg',
  audioUrl: 'https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/interview-expert.mp3',
  duration: 1800,  // PHẢI GIỐNG với database
  category: 'Thời Sự',
  categoryColor: '#1E3A8A',
  host: {
    name: 'Tên Host',
    avatar: 'TH',  // 2 chữ cái đầu tên
  },
  publishDate: '2026-05-30',
  publishTime: '10:00',
  tags: ['News', 'Interview', 'TP.HCM'],
}
```

**Bước 7: Deploy lên Vercel**

```bash
# Trong VS Code terminal
npm run build

# Nếu build thành công
git add .
git commit -m "Add audio episode ep-009"
git push
```

Chờ 1-2 phút → Episode xuất hiện trên website!

---

## PHẦN 6: VÍ DỤ THỰC TẾ TOÀN DIỆN

### Ví dụ 1: Bài viết dài về "Metro TP.HCM"

**Chuẩn bị:**
- Ảnh: `metro-ben-thanh.jpg` (trong máy)
- Nội dung: Đã viết sẵn trong Word

**Thực hiện:**

1. **Upload ảnh:**
   - Storage → article-images → Upload `metro-ben-thanh.jpg`
   - Copy URL: `https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-ben-thanh.jpg`

2. **Thêm vào database:**
   ```
   title: "Metro Số 1 Bến Thành - Suối Tiên: Dự Án Vịnh Biển Sắp Hoàn Thành"
   excerpt: "Sau hơn 10 năm thi công, tuyến Metro số 1 đã hoàn thành hơn 99% khối lượng, dự kiến vận hành thương mại vào cuối năm 2026."
   content: "
   Sau hơn một thập kỷ chờ đợi, dự án Metro số 1 Bến Thành - Suối Tiên đang tiến đến giai đoạn hoàn thành quan trọng nhất. Đây là tuyến đường sắt đô thị đầu tiên tại TP.HCM với tổng mức đầu tư hơn 43.700 tỷ đồng.

   Theo báo cáo mới nhất từ Ban Quản lý Đường sắt đô thị, đến tháng 5/2026, dự án đã hoàn thành 99% khối lượng công việc. Các công trình nhà ga, depot, hệ thống điện,的信 hiệu đã cơ bản xong.

   Tuyến Metro dài 19,7km với 14 nhà ga (11 ga trên cao và 3 ga ngầm). Điểm khởi hành từ Suối Tiên (Quận 9) đến Bến Thành (Quận 1), đi qua các khu vực trọng điểm của thành phố như: Phước Long, Công viên phần mềm, Rạch Chiếc...

   Dự kiến vận hành thương mại vào tháng 12/2026, với công suất vận chuyển khoảng 160.000 hành khách/ngày đêm. Lộ trình vận hành từ 5h00 đến 23h00 hàng ngày.

   Vé lượt khoảng 10.000-15.000 đồng, vé tháng từ 300.000-500.000 đồng tùy chặng. Đặc biệt, có ưu đãi cho học sinh, sinh viên, người cao tuổi.

   Dự án không chỉ giải quyết vấn đề giao thông mà còn thúc đẩy phát triển kinh tế khu vực phía Đông TP.HCM.
   "
   category: "Thành phố hôm nay"
   category_id: "thanh-pho"
   category_slug: "/thanh-pho"
   image: "https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/metro-ben-thanh.jpg"
   author: "Minh Tuấn"
   tags: ["Metro", "Giao thông", "TP.HCM", "Hạ tầng", "Bến Thành"]
   is_breaking: false
   ```

### Ví dụ 2: Audio episode "Phỏng vấn Chuyên gia Smart City"

**Chuẩn bị:**
- Audio file: `interview-smart-city.mp3` (45 phút, trong máy)
- Thumbnail: `smart-city-thumb.jpg` (ảnh vuông 800x800px)

**Thực hiện:**

1. **Upload audio:**
   - Storage → radio-audio → Upload `interview-smart-city.mp3`
   - Copy URL: `https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/interview-smart-city.mp3`

2. **Upload thumbnail:**
   - Storage → article-images → Upload `smart-city-thumb.jpg`
   - Copy URL: `https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/smart-city-thumb.jpg`

3. **Thêm vào database:**
   ```
   id: "ep-010"
   title: "Góc Nhìn Chuyên Gia: Tương Lai Smart City Việt Nam"
   description: "Phỏng vấn chuyên sâu với TS. Nguyễn Văn B về tầm nhìn xây dựng thành phố thông minh tại Việt Nam. Chúng ta sẽ thảo luận về cơ hội, thách thức và lộ trình phát triển smart city tại TP.HCM và các đô thị lớn."
   host_name: "Lan Anh"
   duration: 2700  -- 45 phút
   ```

4. **Cập nhật code (VS Code):**

Mở `src/data/radioEpisodes.ts`, thêm:

```typescript
{
  id: 'ep-010',
  title: 'Góc Nhìn Chuyên Gia: Tương Lai Smart City Việt Nam',
  description: 'Phỏng vấn chuyên sâu với TS. Nguyễn Văn B về tầm nhìn xây dựng thành phố thông minh tại Việt Nam...',
  thumbnail: 'https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/article-images/smart-city-thumb.jpg',
  audioUrl: 'https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/interview-smart-city.mp3',
  duration: 2700,
  category: 'Chuyên Gia',
  categoryColor: '#047857',
  host: {
    name: 'Lan Anh',
    avatar: 'LA',
  },
  publishDate: '2026-05-30',
  publishTime: '14:00',
  tags: ['Smart City', 'Technology', 'Vietnam', 'Interview'],
}
```

5. **Deploy:**
   ```bash
   git add .
   git commit -m "Add ep-010 Smart City interview"
   git push
   ```

---

## PHẦN 7: TỔNG QUAN WORKFLOW

### Cho BÀI VIẾT (3 bước):

```
1. Upload ảnh từ máy → Supabase Storage → Copy URL
2. Supabase Dashboard → Table Editor → articles → Insert row
   → Điền title, content (dài), image URL → Save
3. ✅ Hoàn tất! Tự động xuất hiện
```

### Cho AUDIO (7 bước):

```
1. Chuẩn bị audio file (.mp3) + thumbnail ảnh
2. Upload audio → Supabase Storage (bucket: radio-audio) → Copy URL
3. Upload thumbnail → Supabase Storage (bucket: article-images) → Copy URL
4. Tính thời lượng audio (phút × 60 = giây)
5. Supabase Dashboard → Table Editor → radio_episodes → Insert row
   → Điền id, title, description, host_name, duration → Save
6. VS Code → src/data/radioEpisodes.ts → Thêm object mới
   → Điền đầy đủ: id, title, audioUrl, thumbnail, duration, etc.
7. Deploy: git add . → git commit → git push
```

---

## PHẦN 8: MẸO & BEST PRACTICES

### 1. Tổ chức file trong máy:
```
your-website/
├── articles/
│   ├── article-001/
│   │   ├── thumbnail.jpg
│   │   └── content.txt (đã viết sẵn)
│   └── article-002/
│       ├── image1.jpg
│       ├── image2.jpg
│       └── content.txt
└── audio/
    ├── ep-009.mp3
    ├── ep-010.mp3
    └── thumbnails/
        ├── ep-009.jpg
        └── ep-010.jpg
```

### 2. Nén file audio lớn (> 50MB):

Dùng tool: https://www.freeconvert.com/audio-compressor
- Bitrate: 128kbps (đủ tốt cho podcast)
- Format: MP3
- Kết quả: File giảm từ 80MB → 30MB

### 3. Resize ảnh thumbnail:

Dùng tool: https://www.iloveimg.com/resize-image
- Audio thumbnail: 800x800px (vuông)
- Article thumbnail: 800x450px (16:9)
- Article nội dung: 1200x800px (ngang)

### 4. Đặt tên file:

```
✅ TỐT:
- metro-tp-hcm.jpg
- interview-expert-009.mp3
- smart-city-thumbnail.png

❌ TRÁNH:
- Ảnh 1.jpg (không mô tả)
- metro bến thành.jpg (có dấu cách)
- phỏng vấn.mp3 (tiếng Việt)
```

### 5. Backup database:

Supabase Dashboard → Settings → Database → Backups → Create backup

---

## PHẦN 9: TROUBLESHOOTING

### Upload ảnh lỗi?

**Lỗi: "File size too large"**
- Giải pháp: Nén ảnh về < 5MB
- Tool: https://www.iloveimg.com/compress-image

**Lỗi: "Invalid MIME type"**
- Giải pháp: Chuyển sang .jpg hoặc .png
- Paint → Open → Save as → JPEG

**Lỗi: "Storage quota exceeded"**
- Giải pháp: Supabase free tier có 1GB storage
- Xóa file cũ trong Storage → Manage files

### Upload audio lỗi?

**Lỗi: "Payload too large"**
- Giải pháp: Nén audio về < 50MB
- Tool: https://www.freeconvert.com/audio-compressor

**Audio không chạy trên web?**
- Kiểm tra URL có đúng không
- Mở URL trong browser → xem có tải được không
- Thử format khác (.mp3 thay vì .m4a)

### Bài viết không hiện?

- Kiểm tra `category_slug` có `/` ở đầu: `/thanh-pho`
- Kiểm tra RLS policies:
  - Supabase Dashboard → Authentication → Policies
  - Phải có policy cho `articles` (SELECT to public)

### Audio không hiện?

- Kiểm tra `id` episode khớp giữa database và code
- Kiểm tra `duration` khớp (tính bằng giây)
- Kiểm tra `audioUrl` đúng
- Chạy `npm run build` trong VS Code xem có lỗi không

---

## PHẦN 10: CHECKLIST

### Trước khi upload:

- [ ] Ảnh: định dạng .jpg/.png,サイズ < 5MB
- [ ] Audio: định dạng .mp3, độ dài < 50MB
- [ ] File name: không dấu, không cách
- [ ] Thumbnail audio: 800x800px

### Khi upload bài viết:

- [ ] Upload ảnh → Copy URL
- [ ] Table Editor → articles → Insert
- [ ] Điền: title, excerpt, content, category, image URL, author, tags
- [ ] Save → Kiểm tra website

### Khi upload audio:

- [ ] Upload audio → Copy URL
- [ ] Upload thumbnail → Copy URL
- [ ] Tính thời lượng (phút × 60)
- [ ] Table Editor → radio_episodes → Insert (id, title, desc, host, duration)
- [ ] VS Code → radioEpisodes.ts → Thêm object
- [ ] npm run build → git push

---

## KẾT LUẬN

**Workflow đơn giản nhất:**

| Nội dung | Bước thực hiện | Công cụ |
|----------|---------------|---------|
| **Bài viết** | Upload ảnh → Thêm vào database | Supabase Dashboard |
| **Audio** | Upload files → Database → Code → Deploy | Supabase + VS Code |

**Lưu ý quan trọng:**
- Bài viết: KHÔNG cần code, chỉ dùng Supabase Dashboard
- Audio: CẦN 2 nơi (database + code trong VS Code)
- Deploy lại: Chỉ khi sửa code (audio), không cần cho bài viết

**Hỗ trợ:** Xem file WORKFLOW_GUIDE.md và VSCODE_GUIDE.md để biết thêm chi tiết!
