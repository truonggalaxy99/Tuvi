# Android app — Lá Số Tử Vi

App thật (Capacitor WebView): **không** mở Chrome / không thanh địa chỉ.

## Mô hình
- **Offline:** lập lá số + luận bình thường (asset đóng trong APK)
- **Online:** chat / forum / OTP / đếm truy cập

## Yêu cầu máy build
1. JDK 21+ (đã có thể cài Temurin 21)
2. Android SDK / Android Studio
3. Node.js 20+

## Build nhanh
```bash
npm install
npm run android:apk
```

APK debug:
`android/app/build/outputs/apk/debug/app-debug.apk`

Mở Android Studio:
```bash
npm run android:open
```

## Biến môi trường (Windows)
```text
JAVA_HOME = C:\Program Files\Eclipse Adoptium\jdk-21...
ANDROID_HOME = %LOCALAPPDATA%\Android\Sdk
```

Thêm vào PATH: `%ANDROID_HOME%\platform-tools` và `%ANDROID_HOME%\cmdline-tools\latest\bin`

## Ghi chú
- Mỗi lần sửa web: `npm run cap:sync`
- Package id: `app.tuvi.truong99`
- Bản quyền: xem `LICENSE` / `dieu-khoan.html`
