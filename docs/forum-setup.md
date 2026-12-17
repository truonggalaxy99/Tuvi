# Setup Forum Cộng đồng (Supabase)

## 1. Tạo project
1. Vào https://supabase.com → New project
2. Đợi project ready

## 2. Schema + Storage
1. SQL Editor → New query
2. Dán toàn bộ nội dung `docs/supabase-forum.sql` → Run
3. Chạy thêm `docs/supabase-forum-v2.sql` (likes + chat realtime)
4. Chạy `docs/supabase-forum-v3-recall.sql` (thu hồi + yahoo)
5. Chạy `docs/supabase-forum-v4-pin-media.sql` (ghim + ảnh chat)
6. Chạy `docs/supabase-forum-v5-auth-rooms.sql` (đăng nhập + nhóm riêng)
7. Script đã tạo bucket `chart-shares` (public, max 2MB/ảnh)

Nếu `alter publication` báo đã có bảng `chat_messages`, bỏ qua dòng đó.

### Auth (bắt buộc cho nhóm riêng)
1. Supabase → **Authentication** → **Sign In / Providers**
   - **Allow new users to sign up**: bật
   - **Confirm email**: **TẮT**
2. Providers → **Email**: bật + bật **Magic links and email OTP**
3. **URL Configuration** → Site URL = `https://tuvi-plum.vercel.app`
4. **Bắt buộc để nhận mã 6 số** — Authentication → **Emails** (hoặc Email Templates) → template **Magic Link** đổi thành:

```html
<h2>Mã đăng nhập Tử Vi</h2>
<p>Mã của bạn là: <strong>{{ .Token }}</strong></p>
<p>Mã hết hạn sau 1 giờ. Không chia sẻ mã này.</p>
```

(Không dùng `{{ .ConfirmationURL }}` nếu muốn OTP thay vì link.)

5. Nếu từng gặp `Database error saving new user`: chạy `docs/supabase-forum-v5b-fix-auth-trigger.sql`
6. Nếu chat báo `infinite recursion`: chạy `docs/supabase-forum-v5c-fix-rls-recursion.sql`
7. Chạy `docs/supabase-forum-v6-delete-room-saved-charts.sql` (xóa nhóm + lưu lá số + siết thu hồi)
8. Chạy `docs/supabase-forum-v7-site-presence.sql` (đếm truy cập + đang online góc dưới trái)
9. App → Chat → Đăng nhập → nhập email → **Gửi mã 6 số** → nhập mã → Xác nhận
10. Sau login: **＋** tạo nhóm, **🔑** vào bằng mã, **🗑** xóa nhóm (chủ), **Lưu vào tài khoản** / **Lá đã lưu**

## 3. Dán key vào app
1. Project Settings → API
2. Copy **Project URL** và **anon public** key
3. Mở `supabase-config.js` và điền:

```js
window.TuviSupabaseConfig = {
  url: "https://xxxx.supabase.co",
  anonKey: "eyJhbGciOi...",
  bucket: "chart-shares",
  // ...
};
```

4. Hard-refresh / redeploy Vercel

## 4. Kiểm tra
1. Lập lá số → tab **Cộng đồng**
2. Không còn màn “Chưa kết nối Supabase”
3. Đăng bài thử + đính PNG từ nút **Tải lá số**

## Ghi chú
- Anon key là public (RLS chặn update/delete).
- **Không** commit `service_role` key.
- Khi đông user: siết `INSERT` theo `auth.uid()` (phase auth sau).
