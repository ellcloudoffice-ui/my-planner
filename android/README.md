# My Planner DI — Android & Teacher Password
APK sedia ada menggunakan Android Custom Tabs dan membuka portal yang sama. Tidak perlu bina APK baharu untuk perubahan login.

## Admin: aktifkan kata laluan
1. Cloudflare Dashboard > Workers & Pages > my-planner > Settings > Variables and Secrets > Production. Tambah secret (encrypted) TEACHER_PASSWORD, sekurang-kurangnya 16 aksara, maksimum 256. Gunakan frasa yang panjang dan sukar diteka, atau kata laluan rawak. Jangan letak dalam GitHub, kod JavaScript, chat atau konfigurasi awam. Opsyen tambahan: TEACHER_SESSION_KEY ialah secret rawak berasingan untuk menandatangani sesi.
2. Redeploy production. Jika Cloudflare Access lama pernah diaktifkan, pastikan polisi lama tidak lagi menyekat skrin login bersama, tetapi jangan matikan polisi lain.
3. Uji dalam incognito: domain utama menghala ke /teacher, kata laluan salah ditolak, kata laluan betul membuka dashboard, API AI tanpa cookie ditolak, log keluar menyekat dashboard semula. Uji production dan preview. Preview tanpa secret sengaja dikunci.
4. Edarkan kata laluan melalui saluran dalaman guru sahaja. Tukar secret dan redeploy jika bocor; perubahan kata laluan membatalkan sesi lama selepas deployment aktif. Sesi tamat selepas 12 jam. Rate limit dalam proses hanya perlindungan tambahan (bukan had global); gunakan WAF/rate limiting di domain sendiri jika tersedia.
5. Semak dan gunakan konfigurasi Pages yang fail closed jika kuota Functions habis, sebelum mengedar. Jangan gunakan untuk rekod sensitif sehingga konfigurasi dan pengasingan pengguna disahkan.

Login ini ialah akses bersama, bukan identiti guru per individu. Tiada sync awan; data kekal pada profil pelayar/origin yang sama. Guru mesti menggunakan profil peribadi, jangan berkongsi profil. Sandarkan RPH sebelum menukar peranti.
