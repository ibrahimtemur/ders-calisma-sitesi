# Kalıcı Yardımcı Script'ler (`scripts/`)

Bu klasör, `AGENTS.md` Kural 11 uyarınca tekrar kullanılacak kalıcı geliştirme ve doğrulama araçlarını barındırır. Git reposuna commit edilir ancak Vercel'e gönderilmez (yalnızca `site/` yayınlanır).

## Script Listesi

- **`validate_data.js`**: `site/data/*.js` ders verilerinin şema uyumluluğunu, `id` tekilliğini, zorunlu `source` alanlarını, rubrik/sınav puan toplamlarını ve `CSE309` `period`/`side` kurallarını doğrular.
  - Ders verileri: `node scripts/validate_data.js`
  - Örnek yer tutucu veri: `node scripts/validate_data.js --fixture`
