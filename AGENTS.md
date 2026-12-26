# Ders Çalışma Sitesi — Proje Kuralları (AGENTS.md)

Bu proje, çalışma alanındaki ders klasörlerinden statik ve çevrimdışı çalışan bir ders çalışma sitesi üretmek için kullanılır. Aşağıdaki 10 kural tüm görevlerde ve tüm skill'lerde bağlayıcıdır.

## Zorunlu Kurallar

1. **Yalnızca Ders Dosyaları (Kapalı Kaynak İlkesi):** Sitedeki her bilgi, özet, soru, şık, cevap ve açıklama **yalnızca** ilgili dersin klasöründeki dosyalardan gelir. İnternet, web araması (`search_web`), Tavily ve genel model bilgisi **kesinlikle kullanılmaz**.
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
   - GitHub reposu **özel (`private`)** olarak tutulur.
   - Ders klasörleri, PDF/PPTX/DOCX/CSV kaynak dosyaları, `.env` dosyaları ve token/anahtarlar **asla commit edilmez** (`.gitignore` ile hariç tutulur).
   - Her ders tamamlandığında `commit` ve `push` yapılır.
   - Vercel'e **yalnızca `site/` klasörü** gönderilir.
10. **Sürekli Kaynak Güncelleme:** Dersler dönem boyunca devam ettiği için kaynak klasörleri güncellenecektir. Kullanıcı `"Yeni sunum ekledim, kaynakları dahil et"` veya benzeri bir güncelleme istediğinde mutlaka `kaynak-guncelle` skill'i çalıştırılır.

## Ders Klasörleri ve Skill Eşleşmesi

| Ders Kodu | Ders Klasörü (Salt Okunur) | Veri Dosyası | Kaynak Takip Dosyası | Sınav Skill'i | Ek Skill |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cse305` | `CSE305 _Software_Engineering/` | `site/data/cse305.js` | `site/kaynaklar/cse305.json` | `sinav-yazilim` | — |
| `cse309` | `CSE309_Computer_Architecture/` | `site/data/cse309.js` | `site/kaynaklar/cse309.json` | `sinav-mimari` | `kopya-kagidi` |
| `cse317` | `CSE317_Numerical_Analysis/` | `site/data/cse317.js` | `site/kaynaklar/cse317.json` | `sinav-numerik` | — |
| `cse321` | `CSE321_PM_EE/` | `site/data/cse321.js` | `site/kaynaklar/cse321.json` | `sinav-test` | — |
| `cse414` | `CSE414_System_Analysis_and_Design/` | `site/data/cse414.js` | `site/kaynaklar/cse414.json` | `sinav-test` | — |

## Ortak Çalışma Akışı (Her Ders İçin)

1. `kaynak-okuma` ile ders klasöründeki kaynakları sayfa/slayt numaralarını koruyarak oku; okunamayanları raporla.
2. `ozet-yazma` ile her kaynak dosya için özet üret.
3. `alistirma-uretme` ile konu bazlı alıştırmaları üret.
4. İlgili sınav skill'i (`sinav-test`, `sinav-numerik`, `sinav-mimari` veya `sinav-yazilim`) ile 5 deneme sınavı üret.
5. Ders `CSE309` ise `kopya-kagidi` ile A4 final notlarını üret.
6. `dogrulama` ile tüm kaynak referanslarını ve cevap anahtarlarını doğrula.
7. `site/kaynaklar/<ders>.json` dosyasını (dosya adları + SHA-256 hash) kaydet, commit ve push yap.
