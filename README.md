# My Planner DI · Studio Guru

Portal pengajaran terbeza untuk telefon dan komputer. Rancangan disimpan menggunakan kunci localStorage versi asal. Gunakan domain dan pelayar yang sama untuk mengakses rancangan lama, atau pindahkan melalui Eksport / Import JSON.

## Penerbitan
Ekstrak pakej dan muat naik kandungannya ke root ellcloudoffice-ui/my-planner, menggantikan fail versi lama. Cloudflare Pages boleh menyajikan folder ini sebagai laman statik tanpa build. Selepas deployment, muat semula portal untuk mengaktifkan kemas kini PWA.

## Studio AI
Isi subjek, tahun/kelas dan topik. Buka studio AI, pilih jenis cadangan dan bahasa. Untuk pilihan Gemini, masukkan kunci Gemini API peribadi daripada Google AI Studio dan tekan Jana cadangan. Kunci hanya berada dalam tab semasa. Permintaan dihantar terus kepada Google dan menggunakan kuota kunci tersebut. Jangan masukkan kunci dalam kod atau GitHub.

Untuk ChatGPT, tekan Sediakan arahan, tampal dalam ChatGPT dan salin jawapan JSON kembali ke studio. Semak dan pilih medan sebelum memasukkannya ke borang. Simpan Rancangan selepas menyunting.

Planner boleh digunakan luar talian selepas pemasangan cache di HTTPS. Penjanaan AI memerlukan internet.

## Cloudflare Workers AI (pilihan lalai)
Pastikan folder functions/api disertakan di root repositori. Deploy melalui integrasi Git Cloudflare Pages. Dalam Workers & Pages, pilih projek My Planner, Settings → Bindings → Add → Workers AI. Namakan binding AI, simpan dan redeploy untuk persekitaran yang digunakan. Uji pada URL Pages dengan subjek, tahun dan topik.
Guru menekan Jana cadangan tanpa kunci peribadi. Permintaan menggunakan kuota akaun Cloudflare projek. Jika portal terbuka, pelawat juga boleh menggunakan kuota tersebut. Untuk penggunaan dalaman, hadkan akses kepada pengguna sekolah melalui tetapan akses projek.
