# Saha defteri

IND 341 İş Etüdü dönem projesi için atölye ziyaretinde veri toplama sayfası: firma, istasyon, ergonomi, metot, zaman etüdü (kronometre ve gözlem sayısı hesabı), maliyet ve fotoğraf kontrol listesi.

**Adres:** https://erayozs.github.io/saha-defteri/

## Nasıl çalışır

- Sayfa bu depodan GitHub Pages ile sunulur. Veriler burada değil, gizli `saha-defteri-veri` deposunda, her işyeri için ayrı bir JSON dosyası olarak durur.
- Girişte sorulan grup şifresi, `config.js` içindeki şifrelenmiş erişim anahtarını tarayıcıda çözer (PBKDF2-SHA256 600.000 tur, AES-GCM). Anahtar yalnızca veri deposunun içeriğine okuma ve yazma iznine sahiptir.
- Grup üyeleri aynı işyerini aynı anda doldurabilir. Değişiklikler alan bazında birleştirilir. İki kişi aynı alanı aynı anda değiştirirse son kaydeden geçerli olur. Her kayıt veri deposunda bir commit olduğu için eski hâller geçmişten geri alınabilir.
- İnternet yoksa değişiklikler cihazda bekler ve bağlantı gelince gönderilir.

## Şifreyi veya anahtarı değiştirmek

1. Yeni bir fine-grained token oluşturun: yalnızca `saha-defteri-veri` deposu, Contents: Read and write.
2. Şifreyi ve anahtarı birer dosyaya yazıp şunu çalıştırın:
   ```sh
   node tools/encrypt-token.mjs sifre.txt anahtar.txt erayozs saha-defteri-veri > config.js
   ```
3. `config.js` dosyasını commit edip gönderin. Bu iki dosyayı depoya eklemeyin.
