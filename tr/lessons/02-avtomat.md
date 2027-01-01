# Sigorta ve kablo: nasıl seçilir

Süre: yaklaşık 12 dakika. Burada otomatik sigortanın neyi koruduğunu, kabloya göre nasıl seçildiğini ve hangi kablonun alınacağını göreceğiz. Kısaca “sigorta” diyoruz.

## Sigorta neyi korur

Sigorta **kabloyu** korur, cihazı değil. Kablodaki akım kablonun taşıyabileceğinden büyükse iletken ısınır, yalıtkan erir ve yangın çıkabilir. Sigorta, kablo aşırı ısınmadan hattı keser. Kısa devrede ise anında atar.

Ana kural buradan çıkar: **sigortanın akımı kablonun kesitine göre seçilir**, cihazın gücüne göre değil.

## Sigortanın üzerinde ne yazar

![Sigortanın üzerindeki yazılar](images/avtomat-marking.svg)

- **C** — açma karakteristiği. Bu kursta daire ve ev için “C” tipi sigorta kullanıyoruz.
- **C ile B farkı:** B, anma akımının 3–5 katında anında atar; C ise 5–10 katında. Bu yüzden C, buzdolabı veya süpürge çalışırken oluşan kısa akım darbesinde boşuna atmaz.
- **16** — amper olarak anma akımı. Sigorta bu akımı uzun süre geçirir ve atmaz.
- Akım değerleri sırası: **6, 10, 16, 20, 25, 32, 40, 50 A**.

## Kablo kesiti ve sigorta

Duvardaki bakır kablo için bu kursta şu çiftleri kullanıyoruz. Sigorta yazılandan **küçük** olabilir, ama **büyük olamaz**.

- **1,5 mm²** — en fazla **C10**. Buattan lambaya ve anahtara.
- **2,5 mm²** — en fazla **C16**. Prizler, çamaşır makinesi, fırın, klima. Panodan buata giden aydınlatma hattı da 2,5 mm² olur, sigortası **C10**.
- **4 mm²** — en fazla **C25**.
- **6 mm²** — en fazla **C32**. Elektrikli ocak, ani su ısıtıcısı.
- **10 mm²** — en fazla **C50**. Pano girişi.

Türkiye’de yönetmelik, panodan buata giden aydınlatma hattı için en az 2,5 mm² ister. Lambaya inen kısım 1,5 mm² olabilir.

1,5 mm² kabloya C25 takarsan kablo ısınırken sigorta atmaz. Bu yapılmaz.

Uzun hatta, örneğin garaja veya bahçeye, bir boy kalın kablo alınır: uzun mesafede gerilim düşer.

## Akım nasıl hesaplanır

Cihazın akımı: **I = P ÷ 230**. Birkaç cihaz aynı anda çalışıyorsa güçleri toplanır.

- 2000 W su ısıtıcısı: 2000 ÷ 230 ≈ **8,7 A**.
- 2000 W su ısıtıcısı ile 1500 W mikrodalga birlikte: 3500 ÷ 230 ≈ **15,2 A**. C16’nın neredeyse sınırı.

Bir örnek daha — 7 kW ani su ısıtıcısı: 7000 ÷ 230 ≈ **30,4 A**. C16’lı sıradan priz linyesi bunu kaldırmaz. **C32** sigorta ve **6 mm²** kablo gerekir.

## Kaç sigorta gerekir

Bütün daireye tek sigorta olmaz. Aydınlatmanın, her bölgenin prizlerinin ve güçlü cihazların kendi sigortası vardır.

![Dairede linyelerin dağılımına örnek](images/avtomat-groups.svg)

- Bir linyeye en fazla **9 lamba** veya **7 priz** bağlanır. Dairede en az iki aydınlatma linyesi olur.
- **Çamaşır makinesi, bulaşık makinesi ve fırın** için ayrı ayrı linye çekilir.

Böyle bir listeyi kendin hazırlamayı ve hesaplamayı ikinci seviyede göreceğiz. Her linyeye, aydınlatmaya da gereken insan korumasını, yani kaçak akım rölesini de orada öğreneceksin.

## Hangi kablo alınır

Kılıfın üzerinde yaklaşık şöyle yazar: **NYM 3×2,5**.

![Foto: kablo kılıfındaki yazı](images/foto-kabel.jpg)

- **NYM** — çift yalıtımlı bakır kablo, duvar içi için. Yangında daha az duman çıkaran halojensiz tipi **NHXMH**’dir.
- **3×2,5** — 2,5 mm² kesitli üç damar.
- **NYA** — tek damarlı iletken. Yalnız boru içinde çekilir, doğrudan sıvanın altına konmaz.
- **TTR** — uzatma kabloları için yumuşak kablo. Duvarın içine konmaz.

## Duvarda alüminyum varsa

Eski tesisatta alüminyum iletken çıkabilir: damar gridir, yumuşaktır ve kolay kırılır.

- Alüminyum, aynı kesitteki bakırdan **daha az akım** taşır. 2,5 mm² alüminyum için bu kursta C10 kullanıyoruz.
- **Alüminyumu bakırla bükme.** Bu ek oksitlenir, ısınır ve tutuşabilir.
- Alüminyum macunlu Wago ile veya klemensle birleştirilir.
- En iyi çözüm üç damarlı yeni bakır tesisattır.

> **Güvenlik.** “Atıyor” diye sigortayı asla büyüğüyle değiştirme. Sigorta atıyorsa linye aşırı yüklüdür ya da arıza vardır. Akım değerini büyütme, nedenini ara.

## Kendini dene

? Sigorta öncelikle neyi korur? | Kabloyu aşırı ısınmadan* | Cihazı bozulmadan | Sayacı
? 2,5 mm² kablolu priz linyesine hangi sigorta takılır? | C16* | C25 | C32
? 1,5 mm² kabloya C25 sigorta takılırsa ne olur? | Kablo aşırı ısınır, sigorta atmaz* | Sigorta gerekenden daha sık atar | Hiçbir şey, büyük sigorta daha güvenlidir
? 2000 W su ısıtıcısı ile 1500 W mikrodalga birlikte çalışıyor. Akım yaklaşık kaçtır? | 15 A* | 3,5 A | 35 A
? Panodan buata giden aydınlatma hattının kesiti en az kaç olmalı? | 2,5 mm²* | 0,75 mm² | 1 mm²
? Bakır ile alüminyum neden birlikte bükülmez? | Ek oksitlenir ve ısınır* | Bakır ağırdır, alüminyumu duvardan çeker | Bu yüzden bütün evde gerilim düşer
? Hangisi ayrı linyeyle bağlanır? | Fırın ve çamaşır makinesi* | Masa lambası ve telefon şarjı | Televizyon, modem ve bilgisayar birlikte

## Uygulama

Prizi bağla. Sonra sigortanın C16 yazısına tıkla (kola değil) ve C25 seç. “Şemayı kontrol et”e bas: simülatör neden olmayacağını söyler.

[!Simülatörü aç: ilk priz](trainer.html#0)
