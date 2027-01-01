# Buat: lamba ve anahtar

Bu, “Anahtarlı lamba” simülatöründen önceki teoridir. Süre: yaklaşık 8 dakika. Burada iletkenlerin buatta Wago ile nasıl birleştiğini ve hangi renkte olduklarını göreceksin.

## Bu şemadaki renkler

- **Kahverengi** — faz (L). Sigortadan anahtara ve anahtar Wago’sundan lambaya gider.
- **Siyah** — bu da fazdır, ama anahtardan sonra: anahtarın çıkışından buattaki anahtar Wago’suna gider.
- **Mavi** — nötr (N). Anahtara uğramadan lambaya gider.
- **Sarı-yeşil** — toprak (PE). Bu da anahtara uğramadan lambaya gider.

Buattan anahtara iki iletken iner. Faz anahtara kahverengiyle girer, siyahla çıkar. Renkler farklı olduğu için uçları karıştırmazsın.

Yönetmelik, anahtardan çıkan iletken için **kırmızı** rengi tavsiye eder. Bu kursta siyah kullanıyoruz, ama simülatörde kırmızıyı da seçebilirsin.

## Buatta dört Wago

Wago’nun bir deliğine bir iletken girer. Aynı Wago’daki bütün iletkenler birbirine bağlıdır.

![Buatta lamba ve anahtar bağlantısı](images/box-lamp.svg)

- **Wago L:** panodan gelen kahverengi ve anahtara giden kahverengi.
- **Anahtar Wago’su:** anahtardan gelen siyah ve lambaya giden kahverengi.
- **Wago N:** panodan gelen mavi ve lambaya giden mavi. Anahtar nötrü kesmez.
- **Wago PE:** panodan gelen sarı-yeşil ve lambaya giden sarı-yeşil.

Anahtar fazı keser. Kapalıyken lambaya faz gelmez. Nötr ve toprak bağlı kalır.

## Kablo ve sigorta

- **Panodan buata kadar (linye):** en az **2,5 mm²**.
- **Buattan anahtara ve lambaya (sorti):** en az **1,5 mm²**.
- **Sigorta:** bu kursta **C10**. Lambaya inen 1,5 mm² kabloyu da güvenle korur.

![Foto: Wago ile yapılmış gerçek aydınlatma buatı](images/foto-korobka-svitlo.jpg)

## Anahtar ikili (komütatör) ise

İkili anahtar iki lamba grubunu kontrol eder, örneğin avizedeki iki sıra ampulü. Buattan ona üç iletken iner:

- **Kahverengi** — faz, anahtarın ortak klemensine girer.
- **Siyah** — 1. tuştan çıkar.
- **Gri** — 2. tuştan çıkar.

Siyah ve gri de fazdır. Farklı renkler tuşları karıştırmamak içindir. Buatta her biri kendi tuş Wago’suna girer, oradan lambalara faz yine kahverengiyle gider.

![Buatta ikili anahtar ve iki lamba grubu](images/box-double.svg)

- **1. tuş Wago’su:** anahtardan gelen siyah ve 1. lambaya giden kahverengi.
- **2. tuş Wago’su:** anahtardan gelen gri ve 2. lambaya giden kahverengi.
- **3’lü Wago N ve Wago PE:** panodan gelen iletken ve her lambaya birer iletken.

> **Güvenlik.** Buatta çalışmadan önce bu linyenin sigortasını kapat ve gerilim olmadığını kontrol et. Sarı-yeşil iletkeni faz veya nötr olarak kullanma.

## Kendini dene

? Anahtar Wago’sundan lambaya giden iletken ne renktir? | Kahverengi* | Mavi | Sarı-yeşil
? Anahtarlı lamba buatında Wago L neyi birleştirir? | Panodan gelen ile anahtara giden iletkeni* | Anahtardan gelen ile lambaya giden iletkeni | Panodan gelen ile doğrudan lambaya gideni
? Anahtar nötrü keser mi? | Hayır, yalnız fazı keser* | Evet, mavi iletkeni keser | Evet, toprağı keser
? İkili anahtarın tuşlarından buattaki Wago’lara giden iletkenler ne renktir? | Siyah ve gri* | Mavi ve sarı-yeşil | İkisi de mavi

## Uygulama

[!Simülatörü aç: anahtarlı lamba](trainer.html#1)
