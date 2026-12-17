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
3. **URL Configuration**
   - Site URL = `https://tuvi-plum.vercel.app`
   - Redirect URLs thêm: `https://tuvi-plum.vercel.app/**` (và `http://localhost:5500/**` nếu test local)
4. **Google (khuyến nghị — không cần domain email)**
   1. [Google Cloud Console](https://console.cloud.google.com/) → tạo project (hoặc chọn sẵn)
   2. **APIs & Services** → **OAuth consent screen** → External → điền app name `Tử Vi` + email hỗ trợ → Save
   3. **Credentials** → **Create credentials** → **OAuth client ID** → Application type **Web application**
   4. Authorized JavaScript origins: `https://tuvi-plum.vercel.app` (+ `http://localhost:5500` nếu cần)
   5. Authorized redirect URIs (bắt buộc đúng callback Supabase):
      `https://esiogvfperbwmxwvkaoy.supabase.co/auth/v1/callback`
   6. Copy **Client ID** + **Client Secret**
   7. Supabase → Authentication → Providers → **Google** → Enable → dán Client ID/Secret → Save
   8. App: nút **Đăng nhập bằng Google** → chọn tài khoản → về lại site đã login
5. **Bắt buộc để nhận mã 6 số (email OTP — tùy chọn nếu đã có Google)** — Authentication → **Emails** (hoặc Email Templates) → template **Magic Link** đổi thành:

```html
<h2>Mã đăng nhập Tử Vi</h2>
<p>Mã của bạn là: <strong>{{ .Token }}</strong></p>
<p>Mã hết hạn sau 1 giờ. Không chia sẻ mã này.</p>
```

(Không dùng `{{ .ConfirmationURL }}` nếu muốn OTP thay vì link.)

6. Nếu từng gặp `Database error saving new user`: chạy `docs/supabase-forum-v5b-fix-auth-trigger.sql`
7. Nếu chat báo `infinite recursion`: chạy `docs/supabase-forum-v5c-fix-rls-recursion.sql`
8. Chạy `docs/supabase-forum-v6-delete-room-saved-charts.sql` (xóa nhóm + lưu lá số + siết thu hồi)
9. Chạy `docs/supabase-forum-v7-site-presence.sql` (đếm truy cập + đang online góc dưới trái)
10. App → **Đăng nhập bằng Google** (hoặc email → **Gửi mã 6 số** → nhập mã)
11. Sau login: **＋** tạo nhóm, **🔑** vào bằng mã, **🗑** xóa nhóm (chủ), **Lưu vào tài khoản** / **Lá đã lưu**

### Nếu báo `Error sending magic link email`
Mail mặc định của Supabase (free) hay bị chặn / hết hạn mức. Nên gắn SMTP riêng:

1. Tạo API key tại [Resend](https://resend.com) (hoặc SMTP khác)
2. Supabase → **Project Settings** → **Authentication** → **SMTP Settings** → bật Custom SMTP
3. Host `smtp.resend.com`, port `465` (SSL) hoặc `587`, user `resend`, password = API key Resend
4. Sender email phải là domain đã verify trên Resend (hoặc dùng địa chỉ test của Resend lúc đầu)
5. Thử lại **Gửi mã 6 số** trên app

Cũng kiểm tra: Providers → Email bật; template Magic Link có `{{ .Token }}`; Site URL đúng `https://tuvi-plum.vercel.app`.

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
