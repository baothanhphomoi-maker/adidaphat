# Hướng dẫn thêm Bài viết và Audio cho Website đã Deploy

## GIỚI THIỆU

Website của bạn hiện đã deploy trên Vercel và sử dụng Supabase database. Có 2 cách để thêm nội dung:

| Cách | Ưu điểm | Nhược điểm |
|------|--------|------------|
| **Cách 1: Admin Dashboard** (Khuyên dùng) | Không cần code, thêm trực tiếp trên web, không cần deploy lại | Cần tạo tài khoản admin trước |
| **Cách 2: VS Code + Database** | Linh hoạt, tùy chỉnh đầy đủ | Cần sửa code, phải deploy lại |

---

## CÁCH 1: SỬ DỤNG ADMIN DASHBOARD (KHUYÊN DÙNG)

### Bước 1: Tạo tài khoản Admin

1. Mở browser, truy cập Supabase Dashboard:
   ```
   https://supabase.com/dashboard
   ```

2. Chọn project của bạn (tìm project có URL giống trong file `.env`)

3. Vào mục **Authentication** → **Users**

4. Click **Add user** → **Create new user**

5. Điền thông tin:
   ```
   Email: admin@yourdomain.com
   Password: [Mật khẩu mạnh, nhớ kỹ]
   ✅ Auto Confirm User (check vào ô này)
   ```

6. Click **Create user**

### Bước 2: Đăng nhập Admin Dashboard

1. Truy cập URL admin của website:
   ```
   https://your-domain.vercel.app/admin/login
   ```

2. Nhập email và password đã tạo ở Bước 1

3. Click **Đăng nhập**

### Bước 3: Thêm Bài viết qua Admin Dashboard

**Trong Admin Dashboard:**

1. Click tab **"Bài viết"**

2. Click nút **"Thêm bài viết mới"** (nút màu xanh lá)

3. Điền form:

   - **Tiêu đề**: Tiêu đề bài viết
   - **Chuyên mục**: Chọn từ dropdown
     - Thành phố hôm nay
     - 168 Phường-Xã
     - Đời sống
     - Góc nhìn
     - Giải trí
   - **Tóm tắt**: Mô tả ngắn (hiển thị ở trang chủ)
   - **Link ảnh**: URL hình ảnh thumbnail
     - Dùng Pexels: https://images.pexels.com/photos/[ID]/pexels-photo.jpeg
     - Hoặc upload lên Supabase Storage
   - **Tác giả**: Tên bạn

4. Click **Lưu**

5. ✅ **Hoàn tất!** Bài viết tự động xuất hiện trên website ngay lập tức (không cần deploy lại)

### Bước 4: Thêm Audio Episode qua Admin Dashboard

**Trong Admin Dashboard:**

1. Click tab **"Radio Episodes"**

2. Click nút **"Thêm episode mới"**

3. Điền form:

   - **ID Episode**: Mã định danh (v.d. `ep-009`, `ep-010`)
   - **Tiêu đề**: Tên episode
   - **Mô tả**: Nội dung chi tiết
   - **Tên Host**: Người dẫn chương trình
   - **Thời lượng (giây)**: 1800 = 30 phút, 3600 = 60 phút

4. Click **Lưu**

5. **QUAN TRỌNG**: Admin Dashboard chỉ lưu thông tin cơ bản vào database. Bạn cần bổ sung thêm:

   - `audioUrl`: Link file audio
   - `thumbnail`: Link ảnh
   - `category`, `categoryColor`: Thể loại
   - `host.name`, `host.avatar`: Chi tiết host
   - `tags`: Tags liên quan

6. Cách bổ sung: Xem **CÁCH 2** bên dưới

---

## CÁCH 2: SỬ DỤNG VS CODE + SUPABASE (CHO AUDIO)

### Workflow cho AUDIO EPISODES (Cần sửa code)

**Bước 1: Chuẩn bị file audio**

1. Mở VS Code
2. Tổ chức thư mục audio:
   ```
   options:
   a) Upload lên Supabase Storage (khuyên dùng)
   b) Upload lên CDN (Cloudinary, AWS S3)
   c) Dùng link từ server của bạn
   ```

**Bước 2: Upload audio lên Supabase Storage**

1. Truy cập Supabase Dashboard → **Storage**

2. Nếu chưa có bucket:
   - Click **Create a new bucket**
   - Name: `radio-audio`
   - ✅ Public bucket
   - Click **Create bucket**

3. Click vào bucket `radio-audio`

4. Click **Upload files** → Chọn file audio (.mp3)

5. Upload xong, click vào file → Copy **Public URL**
   ```
   Ví dụ: https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/your-audio.mp3
   ```

**Bước 3: Thêm episode vào database**

1. Supabase Dashboard → **Table Editor** → **radio_episodes**

2. Click **Insert row**

3. Điền:
   ```
   id: ep-009
   title: Tiêu đề episode
   description: Mô tả chi tiết
   host_name: Tên Host
   duration: 1800 (30 phút)
   ```

**Bước 4: Cập nhật code trong VS Code**

1. Mở file: `src/data/radioEpisodes.ts`

2. Thêm object mới vào MẢNG `radioEpisodes`:

```typescript
{
  id: 'ep-009',  // PHẢI GIỐNG với id trong database
  title: 'Tiêu đề Episode của Bạn',
  description: 'Mô tả chi tiết về nội dung episode...',
  thumbnail: 'https://images.pexels.com/photos/1478685/pexels-photo-1478685.jpeg',
  audioUrl: 'https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/your-audio.mp3',
  duration: 1800, // GIÂY - phải khớp với database
  category: 'Thời Sự',
  categoryColor: '#1E3A8A', // Màu sắc
  host: {
    name: 'Tên Host',
    avatar: 'TH', // 2 chữ cái đầu tên
  },
  publishDate: '2026-05-30',
  publishTime: '10:00',
  tags: ['News', 'TP.HCM', 'Vietnam'],
}
```

**Bước 5: Deploy lên Vercel**

1. Lưu file trong VS Code (`Ctrl+S` hoặc `Cmd+S`)

2. Mở terminal trong VS Code:
   ```bash
   # Kiểm tra code không có lỗi
   npm run build

   # Nếu build thành công, commit và push
   git add .
   git commit -m "Add new radio episode ep-009"
   git push
   ```

3. Vercel sẽ tự động deploy lại website (mất khoảng 1-2 phút)

4. ✅ **Hoàn tất!** Episode xuất hiện trên website

---

## WORKFLOW CHO BÀI VIẾT (KHÔNG CẦN CODE)

### Cách 1A: Qua Admin Dashboard (Dễ nhất)

Xem **CÁCH 1 - Bước 3** ở trên

### Cách 1B: Qua Supabase Dashboard (Trực tiếp)

1. Truy cập: https://supabase.com/dashboard

2. Chọn project → **Table Editor** → **articles**

3. Click **Insert row**

4. Điền các trường:

```
title: "Tiêu đề bài viết của bạn"
excerpt: "Mô tả ngắn gọn..."
content: "Nội dung đầy đủ (optional)"
category: "Thành phố hôm nay"
category_id: "thanh-pho"
category_slug: "/thanh-pho"
image: "https://images.pexels.com/photos/1100962/pexels-photo-1100962.jpeg"
author: "Tên Bạn"
is_breaking: false
tags: ["tag1", "tag2"]
```

5. Click **Save**

6. ✅ **Hoàn tất!** Bài viết tự động xuất hiện, KHÔNG cần deploy lại

---

## DANH SÁCH CATEGORY ĐÃ CÓ

| Category Name | category_id | category_slug |
|---------------|-------------|---------------|
| Thành phố hôm nay | thanh-pho | /thanh-pho |
| 168 Phường-Xã | 168-phuong-xa | /168-phuong-xa |
| Đời sống | doi-song | /doi-song |
| Góc nhìn | goc-nhin | /goc-nhin |
| Giải trí | giai-tri | /giai-tri |

---

## MẸO LẤY ẢNH TỪ PEXELS

1. Truy cập: https://www.pexels.com

2. Tìm kiếm với từ khóa:
   - "ho chi minh city"
   - "vietnam"
   - "asia city"
   - "news"
   - "journalism"
   - "people"
   - "technology"

3. Chọn ảnh phù hợp

4. Click vào ảnh → Click **Download** (không cần download thật)

5. Copy URL từ browser address bar, hoặc:
   - Right-click vào ảnh → **Copy image address**
   - URL có dạng: `https://images.pexels.com/photos/[ID]/pexels-photo.jpeg`

6. Paste vào trường `image` (bài viết) hoặc `thumbnail` (audio)

---

## TÓM TẮT NHANH

| Nội dung | Cách thêm | Cần deploy lại? |
|----------|-----------|-----------------|
| **Bài viết** | Admin Dashboard hoặc Supabase Dashboard | ❌ KHÔNG |
| **Audio - Database** | Admin Dashboard hoặc Supabase Dashboard (chỉ title, desc, host) | ❌ KHÔNG |
| **Audio - Metadata đầy đủ** | Sửa `src/data/radioEpisodes.ts` trong VS Code | ✅ CẦN (git push) |
| **Ảnh** | Pexels.com → Copy URL | ❌ KHÔNG |
| **File audio** | Supabase Storage → Upload → Copy URL | ❌ KHÔNG |

---

## TROUBLESHOOTING

### Bài viết không hiện?

1. Kiểm tra `category_slug` có đúng format: `/thanh-pho` (có dấu `/` đầu)
2. Kiểm tra RLS policies trong Supabase:
   - Vào **Authentication** → **Policies**
   - Đảm bảo có policy cho `articles` table
3. Xem console log: F12 trong browser → Console tab

### Audio không chạy?

1. Kiểm tra URL audio có tải được không (mở URL trong browser)
2. Kiểm tra format file (.mp3, .m4a được hỗ trợ)
3. Kiểm tra `duration` trong code khớp với database
4. Kiểm tra `id` episode trong code khớp với database

### Admin Dashboard không vào được?

1. Đảm bảo đã tạo user trong Supabase Authentication
2. Đảm bảo ✅ **Auto Confirm User** đã check
3. Xóa cache browser: Ctrl+Shift+Delete
4. Thử lại với email/password đúng

---

## VÍ DỤ THỰC TẾ

### Ví dụ 1: Thêm bài viết "Metro TP.HCM"

**Qua Supabase Dashboard:**

```
title: "Metro Số 1: Dự Án Vịnh Biển Sắp Hoàn Thành"
excerpt: "Sau nhiều năm chậm trễ, tuyến Metro số 1 Bến Thành - Suối Tiên đang đến giai đoạn hoàn thành..."
category: "Thành phố hôm nay"
category_id: "thanh-pho"
category_slug: "/thanh-pho"
image: "https://images.pexels.com/photos/1100962/pexels-photo-1100962.jpeg"
author: "Minh Tuấn"
tags: ["Metro", "Giao thông", "TP.HCM"]
```

Click **Save** → Bài viết xuất hiện ngay!

### Ví dụ 2: Thêm audio "Phỏng vấn Chuyên gia"

**Bước 1: Upload audio lên Supabase Storage**
- Upload file: `interview-smart-city.mp3`
- Copy URL: `https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/interview-smart-city.mp3`

**Bước 2: Thêm vào database (Supabase Dashboard)**
```
id: ep-010
title: "Góc Nhìn Chuyên Gia: Tương Lai Smart City Việt Nam"
description: "Phỏng vấn TS. Nguyễn Văn B về tầm nhìn thành phố thông minh..."
host_name: "Lan Anh"
duration: 2400 (40 phút)
```

**Bước 3: Thêm vào code (VS Code)**

Mở `src/data/radioEpisodes.ts`, thêm vào mảng:

```typescript
{
  id: 'ep-010',
  title: 'Góc Nhìn Chuyên Gia: Tương Lai Smart City Việt Nam',
  description: 'Phỏng vấn TS. Nguyễn Văn B về tầm nhìn thành phố thông minh...',
  thumbnail: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg',
  audioUrl: 'https://kajhhletefflhzcjxhzo.supabase.co/storage/v1/object/public/radio-audio/interview-smart-city.mp3',
  duration: 2400,
  category: 'Chuyên Gia',
  categoryColor: '#047857',
  host: {
    name: 'Lan Anh',
    avatar: 'LA',
  },
  publishDate: '2026-05-30',
  publishTime: '14:00',
  tags: ['Smart City', 'Technology', 'Vietnam'],
}
```

**Bước 4: Deploy**
```bash
git add .
git commit -m "Add ep-010 Smart City interview"
git push
```

Chờ 1-2 phút → Episode xuất hiện!

---

## KẾT LUẬN

- **Bài viết**: Dùng Admin Dashboard hoặc Supabase Dashboard → KHÔNG cần code
- **Audio**: Dùng Admin Dashboard cho database基础, nhưng cần code cho metadata đầy đủ
- **Deploy lại**: Chỉ cần khi sửa code (thêm audio metadata), không cần khi thêm bài viết

Xem thêm file `VSCODE_GUIDE.md` và `ADMIN_GUIDE.md` để biết chi tiết!
