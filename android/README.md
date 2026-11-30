# My Planner DI — Android & Teacher Access

APK ini ialah aplikasi Android pembungkus portal menggunakan Android Custom Tabs (bukan WebView, bukan aplikasi luar talian penuh). Pengesahan Google/OTP berlaku di pelayar, bukan dalam aplikasi. Gunakan profil pelayar asal supaya localStorage lama boleh diakses jika pelayar dan origin sama.

## Build
GitHub Actions → Build My Planner Android APK → run latest → Artifacts → My-Planner-DI-test-APK. Ekstrak ZIP, pasang APK. Build percubaan ditandatangani debug. Kunci debug CI boleh berubah, jadi binaan percubaan tidak dijamin boleh dikemas kini tanpa uninstall. Gunakan keystore release yang stabil sebelum edaran rasmi.
Local: Java 17, Android SDK 35, Gradle 8.9; cd android && gradle :app:assembleDebug.

## Aktifkan log masuk guru (pentadbir Cloudflare)
1. Sandarkan RPH dan gunakan profil pelayar berasingan bagi setiap guru.
2. Cloudflare Pages > projek my-planner > Settings > General > Enable access policy untuk preview.
3. Zero Trust > Access controls > Applications: edit aplikasi Pages, tambah production hostname my-planner-32z.pages.dev dan lindungi *.my-planner-32z.pages.dev. Pastikan tiada policy bypass, allowlist alamat e-mel guru yang diluluskan sahaja. Pilih One-time PIN, atau Google Workspace jika telah dikonfigurasi. Jangan benarkan semua domain murid.
4. Di Pages > Settings > Variables and Secrets, tambah TEACHER_ACCESS_TEAM (nama team sahaja, tanpa .cloudflareaccess.com) dan TEACHER_ACCESS_AUD (Application Audience dari Access). Jika production dan preview mempunyai AUD berbeza, gunakan binding per environment yang sepadan; sebaiknya satu Access app dengan kedua-dua hostname.
5. Redeploy dan uji melalui incognito: e-mel guru yang diluluskan diterima, e-mel lain ditolak, API tanpa sesi ditolak, log keluar berfungsi. Jangan edarkan kepada guru sebelum ujian ini lulus.
Teacher page memaparkan identiti hanya selepas token Access disahkan secara kriptografi. Jika belum dikonfigurasi, ia menyatakan status dengan jelas. Access edge policy ialah kawalan akses utama; login page tidak menggantikan polisi.
Rekod sedia ada kekal di localStorage (tiada sync awan atau pemisahan akaun dalam profil browser yang sama). Jangan kongsi profil dengan guru lain. Sandarkan JSON sebelum menukar peranti.
Docs: https://developers.cloudflare.com/pages/platform/known-issues/ ; https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/
