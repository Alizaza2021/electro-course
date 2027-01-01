# Faz, nötr ve toprak: neden üç iletken

Süre: yaklaşık 10 dakika. Bu üç iletken her prizde, buatta ve lambada vardır. Şimdi anlarsan sonrası kolay olur.

## Akım bir çember içinde dolaşır

Borudaki suyu hatırla. Kaloriferde pompa suyu peteğe bir borudan gönderir, su başka bir borudan geri döner. Borulardan birini kapatırsan su hiç akmaz.

Elektrik de böyledir. Cihazın çalışması için iki iletken gerekir: akım birinden gelir, diğerinden döner. Üçüncü iletken koruma içindir.

![Panodan çamaşır makinesine faz, nötr ve toprak](images/try-droty.svg)

- **Faz, L** — 230 V gerilimin geldiği iletken. Dokunmak ölümcüldür.
- **Nötr, N** — dönüş yolu. Onsuz cihaz çalışmaz.
- **Toprak, PE** — koruma. Her şey sağlamsa içinden akım geçmez.

## Renkler

- **L** — kahverengi. Siyah veya gri de olabilir.
- **N** — mavi.
- **PE** — sarı-yeşil, yalnız bu renk.

Eski binalarda iletkenler herhangi bir renkte olabilir. Bu yüzden renge güvenme: önce gerilimi kontrol et. Nasıl yapılacağı sonraki derste.

## Toprak ne işe yarar

Çamaşır makinesinin gövdesi metaldir. İçeride yalıtkan aşınırsa faz gövdeye değebilir.

![Topraksız ve topraklı arızalı çamaşır makinesi](images/navishcho-zemlia.svg)

- **Toprak yoksa** gövde gerilim altında kalır. Makine her zamanki gibi durur ama dokunanı elektrik çarpar.
- **Toprak varsa** büyük akım hemen sarı-yeşil iletkenden akar ve panodaki sigorta hattı keser.

Akımın çok küçük bir kısmı yanlış yere gitse bile hattı kesen bir cihaz daha var. Adı kaçak akım rölesi, ikinci seviyede göreceğiz.

## Ne yapılmaz

- **Prizde toprağı nötre bağlamak.** Nötr bir yerde koparsa cihazın gövdesi gerilim altında kalır.
- **Sarı-yeşil iletkeni faz veya nötr olarak kullanmak.** Başka biri renge güvenir ve zarar görür.
- “Böyle de çalışıyor” diye **toprağı boşta bırakmak**. Çalışır ama korumaz.
- Eski dairede toprak yoksa **toprağı su borusuna veya peteğe bağlamak**. Panodan yeni hat çekmek gerekir.

> **Güvenlik.** Nötrü de güvenli sayma: bir yerde kopuksa üzerinde 230 V olabilir. İşten önce bütün iletkenleri kontrol et.

## Kendini dene

? Gerilim prize hangi iletkenden gelir? | Fazdan (L)* | Nötrden (N) | Topraktan (PE)
? Cihaz sağlamken toprak iletkeninden (PE) akım geçer mi? | Hayır* | Evet, akımın tamamı | Evet, akımın yarısı
? Faz, toprağa bağlı metal gövdeye değerse ne olur? | Sigorta hattı keser* | Cihaz daha zayıf çalışmaya devam eder | Gövde gerilim altında kalır
? Prizde toprak ile nötr birleştirilir mi? | Hayır, tehlikelidir* | Evet, toprak yoksa | Evet, iletken kalınsa

## Uygulama

İlk prizini bağla: panodan üç klemense üç iletken.

[!Simülatörü aç: ilk priz](trainer.html#0)
