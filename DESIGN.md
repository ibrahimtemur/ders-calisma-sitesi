# DESIGN.md — Ders Çalışma Konsolu (Dark-First Donanım / Stüdyo Sistemi)

Bu doküman, `site/` altındaki çevrimdışı çalışan ders çalışma sitesinin tek görsel ve etkileşim kaynağıdır. Tüm CSS değişkenleri (`site/assets/css/tokens.css`) ve bileşen stilleri (`components.css`, `base.css`, `print.css`) bu belgeye birebir uyar.

---

## 1. Tasarım Felsefesi ve Yasaklar

**Yön:** *Koyu Stüdyo / Hassas Donanım Aracı (Dark-First)* — Braun, Teenage Engineering ve Raycast çizgisinde; keskin `1px` saç teli çizgiler, dokunsal tuş hissi, yüksek veri netliği ve uzun çalışma seanslarında sıfır göz yorgunluğu.

**Temel İlkeler:**
- **%90 Nötr Monokrom:** Arayüzün büyük bölümü karbon/grafit nötr tonlardadır. Renk yalnızca aktif ders göstergesinde, sınav/ilerleme sayaçlarında ve doğru/yanlış geri bildiriminde kullanılır.
- **Sıfır Dekoratif Gürültü:** Ağır gölgeler, bulanık cam efektleri (`backdrop-filter`), gradyan arka planlar, parıltı (glow) ve dekoratif illüstrasyonlar yasaktır.
- **Kesin Yasaklar:**
  - Krem / fildişi + teal klişesi **YOK**.
  - Üstü renk şeritli 3 sütunlu standart SaaS kart ızgarası **YOK**.
  - Mor / eflatun / lavanta tonları **YOK**.
  - Kartların içine tekrar tekrar basılan sarı `"ÖRNEK"` rozetleri **YOK** (yer tutucu veri aktifse yalnızca üst çubukta tek ve sade bir `ÖRNEK VERİ` göstergesi yer alır).

---

## 2. Renk Sistemi ve Tema Token'ları

Varsayılan tema **Koyu Mod (`data-theme="dark"`)**, ikincil tema **Açık Mod (`data-theme="light"`)**. İlk boyamada titremeyi (FOUC) önlemek için tema `<head>` içinde inline script ile uygulanır (`localStorage["lesson:theme"]`, varsayılan `"dark"`).

### 2.1 Yüzey, Kenarlık ve Metin Token'ları

| Token | Koyu Mod (Varsayılan) | Açık Mod (Teknik Kağıt) | Kullanım |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0E1012` | `#F4F6F8` | Sayfa ana zemini (tam `#000` kullanılmaz) |
| `--bg-surface` | `#15181C` | `#FFFFFF` | Satırlar, soru panelleri, yan ray, gezgin |
| `--bg-elevated` | `#1D2127` | `#ECEFF3` | Aktif satır, tuş yüzeyi, kod/formül bloğu, hover |
| `--bg-inset` | `#0B0D0F` | `#E6EAEF` | Metin alanı (`textarea`), ilerleme rayı içi |
| `--border-subtle` | `#232830` | `#E1E6EC` | İç ayırıcılar, tablo satırları |
| `--border-default` | `#2A3038` | `#D5DBE3` | Standart `1px` saç teli kenarlıklar |
| `--border-strong` | `#3B434F` | `#B4BECB` | Odak/hover kenarlık, tuş kenarı |
| `--text-primary` | `#E8ECF1` | `#121519` | Ana başlıklar, soru metni, özet gövdesi |
| `--text-secondary` | `#939CA8` | `#525B66` | Yardımcı metin, tarih, kaynak etiketi, alt bilgi |
| `--text-muted` | `#636C78` | `#7A8491` | Pasif kısayol ipucu, devre dışı metin |

### 2.2 5 Derse Özel Teknik Vurgu Rengi (Donanım / Enstrüman Tonları)

Tüm renkler koyu yüzey (`#15181C`) ve açık yüzey (`#FFFFFF`) üzerinde **WCAG AA (≥ 4.5:1)** kontrast sağlar. Ders sayfasında `<body data-course="cse309">` üzerinden `--accent` ve `--accent-soft` dinamik atanır.

| Ders | Enstrüman Tonu | Koyu Mod `--accent` (Kontrast) | Açık Mod `--accent` (Kontrast) | `--accent-soft` (Koyu / Açık) |
| :--- | :--- | :--- | :--- | :--- |
| `CSE317` | Sinyal Turuncusu | `#FF7A33` (~7.2:1) | `#C2410C` (~5.2:1) | `rgba(255,122,51,0.14)` / `rgba(194,65,12,0.10)` |
| `CSE305` | Teknik Nane / Zümrüt | `#34D399` (~9.8:1) | `#047857` (~5.5:1) | `rgba(52,211,153,0.14)` / `rgba(4,120,87,0.10)` |
| `CSE414` | Buz Mavisi / Siyan | `#38BDF8` (~8.9:1) | `#0369A1` (~5.9:1) | `rgba(56,189,248,0.14)` / `rgba(3,105,161,0.10)` |
| `CSE309` | Kehribar / Osiloskop Sarısı | `#F5B82E` (~10.6:1) | `#9A6700` (~5.0:1) | `rgba(245,184,46,0.14)` / `rgba(154,103,0,0.10)` |
| `CSE321` | Mercan / Sinyal Kırmızısı | `#F87171` (~6.9:1) | `#B91C1C` (~6.5:1) | `rgba(248,113,113,0.14)` / `rgba(185,28,28,0.10)` |

### 2.3 Anlamsal (Geri Bildirim) Token'ları

| Token | Koyu Mod | Açık Mod | Kullanım |
| :--- | :--- | :--- | :--- |
| `--status-correct` | `#34D399` | `#047857` | Doğru şık, tam puan rubrik, doğru gezgin tuşu |
| `--status-correct-bg` | `rgba(52,211,153,0.12)` | `rgba(4,120,87,0.09)` | Doğru açıklama / şık zemini |
| `--status-wrong` | `#F87171` | `#B91C1C` | Yanlış şık, yanlış gezgin tuşu, taşma uyarısı |
| `--status-wrong-bg` | `rgba(248,113,113,0.12)` | `rgba(185,28,28,0.09)` | Yanlış şık / çürütme kutusu zemini |
| `--status-flag` | `#F5B82E` | `#9A6700` | İşaretli (`F`) soru göstergesi |

---

## 3. Tipografi ve Çevrimdışı Font Stratejisi

Site `file://` altında internetsiz çalışacağı için **harici Google Fonts CDN çağrısı yapılmaz**. Net, geometrik/grotesk sistem yığını kullanılır (isteğe bağlı olarak `Inter` ve `JetBrains Mono` `.woff2` dosyaları ileride `site/vendor/fonts/` içine yerel kopyalanabilir).

```css
--font-sans: "Inter", "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
--font-mono: "JetBrains Mono", "IBM Plex Mono", "Cascadia Code", ui-monospace, SFMono-Regular, Consolas, monospace;
```

### Tipografi Ölçeği

| Rol | Font | Boyut | Ağırlık | Satır Yüksekliği | Ek Özellik |
| :--- | :--- | :---: | :---: | :---: | :--- |
| Sayfa Başlığı (`h1`) | `--font-sans` | `24px` (`1.5rem`) | `600` | `1.25` | `letter-spacing: -0.02em` |
| Bölüm Başlığı (`h2`) | `--font-sans` | `18px` (`1.125rem`) | `600` | `1.35` | `letter-spacing: -0.015em` |
| Soru Kökü (EN) | `--font-sans` | `16px` (`1rem`) | `500` | `1.55` | `max-width: 65ch` |
| Özet / Açıklama Gövdesi (TR) | `--font-sans` | `15.5px` (`0.97rem`) | `400` | `1.65` | `max-width: 65ch` |
| Ders Kodu / Büyük İndeks | `--font-mono` | `15px–20px` | `600` | `1.1` | `tabular-nums`, `letter-spacing: 0.02em` |
| Sayaç / Puan / Gezgin Tuşu | `--font-mono` | `13px` (`0.8125rem`) | `500` | `1.2` | `font-variant-numeric: tabular-nums` |
| Kaynak Etiketi / Kısayol İpucu | `--font-mono` | `12px` (`0.75rem`) | `400` | `1.4` | Minimum okunaklılık tabanı `12px` |

---

## 4. Boşluk, Köşe Yarıçapı ve Dokunsal Yüzey Kuralları

- **Temel ızgara:** `4px` birim katları (`4, 8, 12, 16, 20, 24, 32, 40px`).
- **Köşe Yarıçapı:** Keskin ama sert olmayan donanım köşeleri:
  - `--radius-xs: 3px` (klavye kısayol tuşu `<kbd>`, küçük etiket)
  - `--radius-sm: 4px` (butonlar, gezgin tuşları, giriş alanları)
  - `--radius-md: 6px` (paneller, soru kartları, odak şeridi)
- **Gölgeler:** Arayüz panellerinde **sıfır ağır gölge** (`box-shadow: none`). Yalnızca dokunsal tuşlarda (`1px` alt kenar veya `inset 0 1px 0 rgba(255,255,255,0.04)`) ve koyu masa üzerindeki A4 beyaz kağıt önizlemesinde (`0 8px 28px rgba(0,0,0,0.45)`) kullanılır.
- **Odak Halkası (Erişilebilirlik):** `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`.
- **Dokunma Hedefleri:** Tüm buton, şık satırı, sekme ve mobil gezgin tuşları en az `44px` yükseklikte (masaüstünde sıkı tuş takımı `36px × 36px`).

---

## 5. Sayfa ve Bileşen Mimarisi

### 5.1 Üst Çubuk (Global Topbar — `48px` sabit yükseklik)
- Solda: Konsol adı (`DERS ÇALIŞMA KONSOLU`) + aktif rota izi (breadcrumb).
- Sağda: Yer tutucu veri yüklüyse **tek ve sade** `ÖRNEK VERİ` monospaced göstergesi (kartlara tekrarlanmaz) + tema anahtarı (`KOYU / AÇIK`).

### 5.2 Ana Sayfa (Sınav Odaklı Konsol)
- **Klasik 3 sütunlu kart grid'i YOK.**
- **Üst Odak Şeridi (`Sıradaki Sınav`):** En yakın finali (varsayılan `CSE317 — Numerical Analysis`, `11 Oca 2027 · 16:00–17:30`) öne çıkaran yatay şerit: sol kenarda `3px` ders rengi, büyük `tabular-nums` kalan gün sayacı, tarih/saat, en iyi deneme skoru ve doğrudan `"Çalışmaya Devam Et"` / `"Örnek Sınavlar"` eylemleri.
- **Sıralama Çubuğu:** `Sınav Tarihine Göre` (varsayılan) | `Ders Koduna Göre`.
- **5 Dersin Yatay Çalışma Satırları (Stacked Rows):** Her ders tam genişlikte, `1px` çerçeveli, taranabilir tek satır:
  - Sol: `3px` dikey vurgu çubuğu + `01`–`05` indeks + büyük monospaced ders kodu (`CSE317`, `CSE305`, `CSE414`, `CSE309`, `CSE321`).
  - Orta: İngilizce + Türkçe ders adı + ince tek çizgi ilerleme çubuğu (özet/sınav durumu).
  - Sağ: Final tarihi & saati (tıklanabilir tarih düzenleme ikonu, `localStorage` kaydı) + kalan gün sayacı + doğrudan sekme kısayol butonları (`Özetler`, `Alıştırmalar`, `Sınavlar`, CSE309'da `A4`).

### 5.3 Ders Sayfası ve Sol Ray
- **Masaüstü (`> 1024px`):** Solda dar, sabit **ders/bölüm rayı** (`208px` genişlik): 5 ders arasında tek tıkla geçiş (aktif derste `2px` `--accent` göstergesi) + aktif dersin sekmeleri (`Özetler`, `Alıştırmalar`, `Örnek Sınavlar 1–5`, CSE309'da `A4 Kopya`).
- **Tablet/Mobil (`≤ 1024px`):** Sol ray gizlenir; üstte kompakt ders seçici + yatay kaydırılabilir sekme şeridi görünür.
- **CSE309 Period Filtresi:** Sekme başlığının hemen altında 3 parçalı dokunsal anahtar (`Tümü` | `Vize Öncesi` | `Vize Sonrası`).
  - *Özetler, Alıştırmalar, A4 Kopya:* Filtre dışı maddeleri gizler.
  - *Örnek Sınavlar:* 15 soruluk yapıyı korur; filtre dışı soruları soluklaştırır (`opacity: 0.42`), gezginde noktalı işaretler ve puan çubuğunda **Tüm Sınav** + **Filtreli** puanı ayrı gösterir.
- **Özetler:** Dosya başına açılır/kapanır teknik akordeon; 4 bölüm (`Konu Başlıkları`, `Tanımlar`, `Formüller ve Kurallar`, `Sınavda Çıkabilecek Noktalar`). Gövde `max-width: 65ch`, `line-height: 1.65`. Matematik ifadeleri yerel KaTeX ile `--bg-elevated` bloklarda render edilir. Her maddenin altında monospaced kaynak etiketi (`Lecture #3.pptx · Slayt 14`).

### 5.4 Sınav Ekranı ve Fiziksel Tuş Takımı Gezgini
- **Üst Puan Çubuğu:** Sınav adı (`Örnek Sınav 1`), canlı `tabular-nums` puan dökümü (`Otomatik`, `Öz Değerlendirme`, `Toplam / 100`, CSE309'da filtreli puan), `İlerlemeyi Sıfırla` butonu.
- **Ana Soru Sütunu (`max-width: 68ch`):**
  - **MCQ (Anında Geri Bildirim):** İngilizce soru kökü + `A/B/C/D` dokunsal şık satırları. Seçim yapılınca kilitlenir; yanlışsa seçilen şık `--status-wrong`, doğru şık `--status-correct` olur ve hemen altında **Türkçe açıklama paneli** DOM'a eklenir (*Seçtiğiniz şık neden yanlış?* + *Doğru şık neden doğru?*).
  - **Klasik / Problem / Multipart:** İngilizce senaryo/soru + `--bg-inset` cevap yazma alanı (`textarea`, `localStorage` otomatik kayıt) + `Cevabımı Kontrol Et` butonu → açılınca sırayla **Model Answer (EN)**, **Türkçe Açıklama**, **İşaretlenebilir Puanlama Maddeleri (Rubric)** (her maddede puan ağırlığı + kaynak).
  - **Kaynak Alt Bilgisi:** Her sorunun altında tek satır monospaced `Kaynak: dosya · sayfa/slayt` (çoklu kaynakta `·` ile ayrılmış).
- **Soru Gezgini (Keypad Grid):**
  - Masaüstünde sağda sabit (`264px`), mobilde altta yüzen durum çubuğu + açılır çekmece (`bottom sheet`).
  - 5 sütunlu fiziksel tuş takımı (`1–15` veya `1–25`); her tuşun net durumu:
    - Boş: `--bg-elevated` + `--border-default`
    - Aktif: `2px` `--accent` çerçeve
    - Doğru: `--status-correct-bg` + `--status-correct` metin
    - Yanlış: `--status-wrong-bg` + `--status-wrong` metin
    - Öz puanlandı / Cevaplandı: nötr dolgulu + küçük `--accent` nokta
    - İşaretli (`F`): sağ üst köşede `4px` `--status-flag` üçgen/nokta
    - Period dışı (CSE309): `opacity: 0.35`, kesikli kenarlık
  - Altında klavye kısayol satırı: `<kbd>←</kbd> Önceki` · `<kbd>→</kbd> Sonraki` · `<kbd>F</kbd> İşaretle`.

### 5.5 CSE309 Çift Yüz A4 Kopya Önizleme ve Baskı (`print.css`)
- **Çalışma Masası Metaforu:** Koyu modda bile A4 önizleme alanı koyu çalışma masası (`--bg-inset`) üzerinde duran **iki gerçek beyaz A4 kağıdı** (`#FFFFFF` zemin, `#111317` siyah mürekkep, `aspect-ratio: 210 / 297`) olarak görünür:
  - **Ön Yüz (Sayfa 1):** `priority: 1` (Kritik formüller, temel tablolar, ödev kuralları).
  - **Arka Yüz (Sayfa 2):** `priority: 2` ve `3` (Karşılaştırmalar, dönüşümler, hatırlatıcı notlar).
- **Üst Kontroller:** Önem filtresi (`1` | `1–2` | `1–2–3`), `Period` filtresi, `Kaynakları yazdır` anahtarı (varsayılan kapalı/küçük gri), `A4 Yazdır` butonu.
- **Taşma Denetimi:** Render sonrası `scrollHeight > clientHeight` ise ilgili sayfanın üst kenarında `--status-wrong` taşma uyarısı gösterilir.
- **Baskı Kuralları (`@media print`):**
  - `@page { size: A4 portrait; margin: 0; }`
  - Global üst çubuk, sol ray, filtreler ve gölgeler gizlenir (`display: none`).
  - Her `.a4-page` tam `210mm × 297mm`, `padding: 8mm`, `break-after: page` (son sayfada `auto`) ile tam **2 sayfa** olarak yazdırılır.
  - KaTeX formülleri baskıda siyah mürekkeple net çıkar.

---

## 6. Kırılım Noktaları (Responsive)

| Kırılım | Düzen |
| :--- | :--- |
| `> 1024px` (Masaüstü) | Sol ders/bölüm rayı + ana sütun + sınavda sağ yapışkan tuş takımı gezgini; A4 sayfaları yan yana. |
| `641px – 1024px` (Tablet) | Üst sekme çubuğu; sınav gezgini altta açılır çekmece; A4 sayfaları alt alta. |
| `≤ 640px` (Telefon) | Tek sütun, tam genişlik butonlar (`≥ 44px`), yatay kaydırılabilir sekmeler, alt yüzen gezgin çubuğu + çekmece; yatay taşma (`overflow-x`) kesinlikle yok. |
