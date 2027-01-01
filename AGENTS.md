# Ders Çalışma Sitesi — Proje Kuralları (AGENTS.md)

Bu proje, çalışma alanındaki ders klasörlerinden statik ve çevrimdışı çalışan bir ders çalışma sitesi üretmek için kullanılır. Aşağıdaki 11 kural tüm görevlerde ve tüm skill'lerde bağlayıcıdır.

## Zorunlu Kurallar

1. **Yalnızca Ders Dosyaları (Kapalı Kaynak İlkesi):** Sitedeki her bilgi, özet, soru, şık, cevap ve açıklama **yalnızca** ilgili dersin klasöründeki dosyalardan gelir. İnternet, web araması (`search_web`), Tavily ve genel model bilgisi **kesinlikle kullanılmaz**. Yalnızca harici web bağlantısı içeren kaynak dosyalarında (ör. tek satırlık `.txt`) dış içerik çekilmez; durum özette dürüstçe belirtilir ve `site/data/<ders>.js` içine çevrimdışı/URL kuralını bozan literal `http://` veya `https://` yazılmaz.
2. **Zorunlu Kaynak Gösterimi:** Her özet maddesi, her alıştırma sorusu, her sınav sorusu, her cevap ve her kopya kağıdı maddesi açık kaynak gösterir: `dosya adı + sayfa/slayt numarası` (ör. `Lecture #3.pptx, Slayt 14` veya `04_Gauss_Pivoting_LU_r.pdf, Sayfa 7`).
3. **Uydurma Yasağı:** Kaynakta olmayan hiçbir tanımı, formülü, tarihi, örneği veya detayı uydurma. Eksik veya kaynakta geçmeyen bir bilgi istendiğinde bunu açıkça `"kaynakta yok"` diyerek kullanıcıya bildir.
4. **Okunamayan Dosyaları Raporlama:** Okuyamadığın dosyayı (taranmış PDF, bozuk/şifreli dosya, açılmayan slayt vb.) asla sessizce atlama; tam dosya yolu ve neden okunamadığıyla birlikte kullanıcıya listele.
5. **Salt Okunur Ders Klasörleri ve Çıktı Konumu:** Ders klasörleri **salt okunurdur** — içlerine dosya eklenmez, silinmez, yeniden adlandırılmaz veya değiştirilmez. Üretilen tüm site dosyaları, veri dosyaları ve kaynak takip kayıtları yalnızca `site/` klasörü altına yazılır.
6. **Statik ve Çevrimdışı Çalışan Site Mimarisi:**
   - Site saf statik HTML/CSS/JS olarak üretilir; `site/index.html` dosyasına çift tıklandığında (`file://`) internet bağlantısı olmadan eksiksiz çalışır.
   - İçerikler `site/data/<ders>.js` dosyalarında JavaScript verisi olarak tutulur (`fetch` ile harici JSON okuma yapılmaz).
   - Harici CDN bağlantısı kullanılmaz; kütüphane veya font gerekiyorsa yerel kopyası `site/` içine konulur.
7. **Dil Kuralları:**
   - **Arayüz:** Türkçe.
   - **Özetler:** Anlatım Türkçe, teknik terimler İngilizce.
   - **Tüm örnek sınavlar ve alıştırma soruları:** İngilizce.
   - **Cevap açıklamaları (özellikle yanlış cevapta gösterilen açıklama):** Türkçe, teknik terimler İngilizce.
8. **Tek Ders Odaklı Çalışma:** Bir seferde yalnızca tek bir ders üzerinde çalışılır. Aynı oturumda birden fazla dersin içeriği karıştırılmaz.
9. **Git, Gizlilik ve Dağıtım (Deploy):**
   - GitHub reposu her zaman **herkese açık (`public`)** tutulur.
   - Ders klasörleri, PDF/PPTX/DOCX/CSV kaynak dosyaları, `.env` dosyaları ve token/anahtarlar **asla commit edilmez** (`.gitignore` ile hariç tutulur).
   - Her ders tamamlandığında `commit` ve `push` yapılır.
   - Vercel'e **yalnızca `site/` klasörü** gönderilir.
10. **Sürekli Kaynak Güncelleme:** Dersler dönem boyunca devam ettiği için kaynak klasörleri güncellenecektir. Kullanıcı `"Yeni sunum ekledim, kaynakları dahil et"` veya benzeri bir güncelleme istediğinde mutlaka `kaynak-guncelle` skill'i çalıştırılır.
11. **Çalışma Alanı Hijyeni (Geçici Dosyalar ve Kalıcı Yardımcılar):**
    - Ajan tek seferlik geçici script, ara çıktı, OCR görseli veya döküm dosyası oluşturduğunda bunları kök dizine değil `%TEMP%` veya git-ignore'lu `.tmp/` klasörüne yazar ve **iş biter bitmez, kullanıcı hatırlatmadan kendisi otomatik siler**. Görev sonunda `.tmp/` boş olmalı/silinmiş olmalı ve kök dizinde geçici dosya kalmamalıdır.
    - Tekrar kullanılacak kalıcı yardımcılar (ör. kaynak çıkarma, hash hesaplama, veri doğrulama script'leri) kök dizine değil, düzenli şekilde `scripts/` klasörüne, açıklayıcı adla ve kısa kullanım notuyla konur.
    - `scripts/` git reposuna commit edilir ancak Vercel'e gönderilmez (yalnızca `site/` gönderilir).

## Ders Klasörleri ve Skill Eşleşmesi

| Ders Kodu | Ders Klasörü (Salt Okunur) | Veri Dosyası | Kaynak Takip Dosyası | Sınav Skill'i | Ek Skill |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cse305` | `CSE305_Software_Engineering/` | `site/data/cse305.js` | `site/kaynaklar/cse305.json` | `sinav-yazilim` | — |
| `cse309` | `CSE309_Computer_Architecture/` | `site/data/cse309.js` | `site/kaynaklar/cse309.json` | `sinav-mimari` | `kopya-kagidi` |
| `cse317` | `CSE317_Numerical_Analysis/` | `site/data/cse317.js` | `site/kaynaklar/cse317.json` | `sinav-numerik` | — |
| `cse321` | `CSE321_PM_EE/` | `site/data/cse321.js` | `site/kaynaklar/cse321.json` | `sinav-test` | — |
| `cse414` | `CSE414_System_Analysis_and_Design/` | `site/data/cse414.js` | `site/kaynaklar/cse414.json` | `sinav-test` | — |

## Ortak Çalışma Akışı (Her Ders İçin)

1. `kaynak-okuma` ile birincil olarak **`lossless-context-guard` (`lcg_index` + `lcg_read(mode="exact", ocr="auto")`)** kullanarak ders klasöründeki kaynakları sayfa/slayt numaralarını koruyarak kayıpsız oku; okunamayanları raporla (`scripts/extract_course_sources.py` manifest üretimi ve `lcg_*` erişilemezse yedek çıkarıcı olarak kullanılır).
2. `ozet-yazma` ile her kaynak dosya için özet üret.
3. `alistirma-uretme` ile konu bazlı alıştırmaları üret.
4. İlgili sınav skill'i (`sinav-test`, `sinav-numerik`, `sinav-mimari` veya `sinav-yazilim`) ile 5 deneme sınavı üret (`exams` dizisi `1..5` artan sırada yazılır).
5. Ders `CSE309` ise `kopya-kagidi` ile A4 final notlarını üret.
6. `dogrulama` ile tüm kaynak referanslarını, cevap anahtarlarını ve yerel KaTeX ifadelerini doğrula (`node scripts/validate_data.js` ve `python scripts/verify_course.py --course <ders> --check-clean`).
7. `scripts/extract_course_sources.py --manifest-out "site/kaynaklar/<ders>.json"` ile dosya adları + SHA-256 hash manifestini kaydet, geçici dosyaları sil, commit ve push yap.

## Kesinleşen Kapsam, Format ve Özel Kurallar

- **CSE309 A4 Kopya Kağıdı (Çift Yüz):** Tek bir A4 yaprağı **ön + arka yüz (çift yüz / 2 sayfa)** olarak hazırlanır. Arayüzde ön yüz ve arka yüz ayrı iki A4 oranında önizleme ve yazdırılabilir sayfa olarak gösterilir. **`priority: 1`** (en kritik) maddeler **ön yüzde**, **`priority: 2` ve `3`** maddeleri **arka yüzde** dengeli dağılır.
- **CSE309 Final Kapsamı (Kümülatif + Dönem Etiketli):** Hoca kapsamı henüz kesinleştirmediği için şimdilik kümülatif (`Lecture #1–#5`, `Homework #1–#3` ve eklenecek yeniler) varsayılır; ancak tüm özetler, sorular ve A4 kopya maddeleri vize öncesi / vize sonrası (`period`) etiketi taşır ki kapsam daraltılırsa kolayca filtrelenebilsin.
- **CSE309 Sınav Formatı:** Tam olarak 5 deneme × **15 soru** = **8 çoktan seçmeli (test) + 4 klasik + 3 problem** (her denemede en az 3 soru `Homeworks/` PDF'lerinden türetilir).
- **Hariç Tutulan ve Bağlam Dosyaları:**
  - Not listeleri (ör. `CSE317_MT+HW1_Grades.pdf`) ve **sınav salon/oturma listeleri** (ve ileride eklenecek benzerleri) hiçbir özet, soru veya site içeriğine **kesinlikle alınmaz**; bu dosyalardaki öğrenci adları `scripts/verify_course.py` ile isim sızıntısı taramasından geçirilir (`0` sızıntı).
  - `Syllabus` ve `Organizational Issues` dosyaları yalnızca ders kapsamı/kuralları için **bağlam** olarak kullanılır; bunlardan özet veya soru üretilmez.
- **Mükerrer Dosya Kuralı (`CSE321`):** `EngineeringEconomy.pptx` ana kaynak alınır; aynı sunumun PDF kopyası olan `EngineeringEconomy_SALİHCAN_AYDOĞDU.pdf` mükerrer sayılır ve tekrar özetlenmez (farklı/ek bilgi varsa `site/envanter.md` içinde not edilir).
- **Kayıpsız Okuma ve İki Aşamalı OCR (`lossless-context-guard` Birincil):** PDF, PPTX ve DOCX kaynakları birincil olarak **`lcg_index` + `lcg_read(mode="exact", ocr="auto")`** ile okunur (sayfa/slayt bazlı kırpılmasız metin + konuşmacı notları + görsel/düşük metinli sayfalarda >=200 DPI RapidOCR + `~/.lossless_context_guard/cache/` üzerinde SHA-256 önbellekleme). `lcg_read` düşük OCR güveni nedeniyle `preview_image` döndürürse (özellikle `CSE317` formüllerinde ve `CSE309` diyagramlarında) ilgili PNG doğrudan görsel olarak (`read_file`) doğrulanır. `lcg_*` MCP aracı oturumda erişilemezse yedek olarak `scripts/extract_course_sources.py` kullanılır. Her iki yöntemle de kesin okunamayan sayfalar uydurulmaz, raporlanır.
