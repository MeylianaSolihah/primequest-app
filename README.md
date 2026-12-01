# PrimeQuest — versi siap dikonversi menjadi APK Android

Proyek ini tetap menggunakan Vite + HTML/CSS/JavaScript. Capacitor ditambahkan agar aplikasi web dapat dibungkus sebagai aplikasi Android.

## Persiapan
- Node.js versi LTS (disarankan Node 22).
- Android Studio versi terbaru yang stabil.
- Android SDK dan platform tools terpasang melalui Android Studio.

## Menjalankan versi web
```bash
npm install
npm run dev
```

## Membuat proyek Android (cukup sekali)
Buka terminal VS Code pada folder `primequest-app`, lalu jalankan:
```bash
npm install
npx cap add android
```
Jika perintah `cap add` berhasil, folder `android` akan dibuat.

## Memperbarui aplikasi Android setelah mengubah kode web
```bash
npm run android:sync
npm run android:open
```
Android Studio akan terbuka. Tunggu proses Gradle selesai.

## Membuat APK
Di Android Studio: pilih **Build > Build Bundle(s) / APK(s) > Build APK(s)**. Setelah selesai, klik **locate** pada notifikasi hasil build. APK debug biasanya berada di `android/app/build/outputs/apk/debug/app-debug.apk`.

## Catatan penting
- `applicationId` Android menggunakan `id.ac.untirta.primequest`; bisa disesuaikan jika kelompok memiliki ketentuan khusus.
- Progres menggunakan Local Storage, jadi tersimpan di perangkat/aplikasi yang sama dan tidak otomatis sinkron antarperangkat, sesuai proposal.
- Sebelum dibagikan, lakukan pengujian di HP Android: navigasi, enam level, jawaban benar/salah, skor, saringan Eratosthenes, faktorisasi, dan penyimpanan progres.
- APK debug cocok untuk uji coba. Untuk distribusi resmi, buat APK release dan atur signing key melalui Android Studio. Jangan membagikan file keystore atau password.
