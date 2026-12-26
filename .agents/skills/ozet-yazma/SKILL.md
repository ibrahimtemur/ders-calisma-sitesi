---
name: ozet-yazma
description: >-
  Okunmuş ders PDF ve PPTX kaynaklarından her dosya için ayrı, yapılandırılmış
  özetler üretir (konu başlıkları, tanımlar, formüller ve sınavda çıkabilecek
  noktalar). Anlatım Türkçe, teknik terimler İngilizce olur ve her madde
  dosya adı + sayfa/slayt numarası ile kaynak gösterir.
---

# Özet Yazma (`ozet-yazma`)

Her kaynak dosya (PDF, PPTX, DOCX) için öğrencinin hızlıca tekrar edebileceği, yalnızca ders materyaline dayalı ve tam kaynaklı özetler üretir.

## Zorunlu Kurallar

- **Yalnızca Ders Kaynağı:** Özetlerde tek bir dış bilgi, web kaynağı veya varsayım bulunmaz. Kaynakta yer almayan bir başlık/formül sorulursa `"kaynakta yok"` olarak belirtilir. Yalnızca harici bağlantı içeren dosyalar için dış web içeriği çekilmeden dürüst bir özet kartı oluşturulur (`noFormulas: true` uygulanabilir); alan adı veya yol anılacaksa literal `http://`/`https://` yazılmaz.
- **Dil:** Anlatım açık ve akıcı **Türkçe**; teknik terimler, kavram adları, algoritma/yöntem adları ve formül sembolleri **İngilizce** yazılır (ör. *"Encapsulation, sınıf içi verilerin dışarıdan doğrudan erişime kapatılmasıdır."*).
- **Zorunlu Kaynak Etiketi:** Her özet maddesi, her tanım, her formül ve her sınav ipucu mutlaka kaynak taşır:
  - Örnek: `04_Gauss_Pivoting_LU_r.pdf, Sayfa 12` veya `Lecture #3.pptx, Slayt 8`.
- **Çıktı Hedefi:** Özet verileri `site/data/<ders>.js` dosyasına yazılacak yapıya uygun hazırlanır.
- **Hariç Tutulan / Bağlam / Mükerrer Dosyalar:**
  - Not listeleri (ör. `CSE317_MT+HW1_Grades.pdf`) **özetlenmez** ve site içeriğine alınmaz.
  - `Syllabus` ve `Organizational Issues` dosyaları yalnızca kapsam/kural bağlamı içindir; **özet kartı üretilmez**.
  - Mükerrer kopyalar (ör. `CSE321/Sunumlar/EngineeringEconomy_SALİHCAN_AYDOĞDU.pdf`, ana kaynak `EngineeringEconomy.pptx`) tekrar özetlenmez.
- **Dönem Etiketi (`CSE309`):** Final kapsamı kesinleşmediği için `CSE309` özetlerinde her kaynak ve madde `period` (`"midterm"` | `"final"` | `"both"`) etiketi taşır.

## Her Kaynak Dosya İçin Zorunlu Bölümler

Her PDF/PPTX dosyası ayrı bir kart/bölüm olarak aşağıdaki 4 başlık altında özetlenir:

1. **Konu Başlıkları (Topics):** Dosyada işlenen ana ve alt konular, slayt/sayfa aralıklarıyla birlikte.
2. **Tanımlar (Definitions):** Kaynakta geçen tüm temel kavramların Türkçe açıklaması + İngilizce terim adı + kaynak (dosya + sayfa/slayt).
3. **Formüller ve Kurallar (Formulas & Rules):** Matematiksel formüller, denklemler, sözde kodlar, karmaşıklık ifadeleri veya mimari/tasarım kuralları + değişken açıklamaları + kaynak. Dosyada formül yoksa bu bölüm `"Bu kaynakta formül bulunmamaktadır"` şeklinde işaretlenir.
4. **Sınavda Çıkabilecek Noktalar (Exam Highlights):** Kaynakta özellikle vurgulanan karşılaştırmalar, avantaj/dezavantajlar, sık karıştırılan ayrımlar, örnek çözümler ve hocanın altını çizdiği uyarılar + kaynak.

## Adımlar

1. `kaynak-okuma` çıktısını dosya dosya incele.
2. Her dosya için yukarıdaki 4 bölümü oluştur; uzun paragraflar yerine taranabilir madde işaretleri ve tablolar kullan.
3. Her maddenin yanına tam kaynak referansını (`dosya adı + sayfa/slayt`) ekle.
4. Özetlerde yeni eklenen/güncellenen maddeler için (`kaynak-guncelle` kapsamında) `isNew: true` bayrağını destekle.
5. `site/data/<ders>.js` içindeki `summaries` yapısına kaydet.

## Doğrulama

- Ders klasöründeki okunabilen her sunum/PDF dosyasının özetinin mevcut olduğunu kontrol et.
- Kaynaksız (`sayfa/slayt` bilgisi eksik) tek bir madde kalmadığını doğrula.
- Dil kuralını kontrol et: Türkçe anlatım, İngilizce teknik terimler.
