# Hücre Atölyesi

Conway'in Hayat Oyunu için etkileşimli, çevrimdışı bir hücresel otomata atölyesi.

![Hücre Atölyesi ekran görüntüsü](hayat-oyunu.png)

## Kullanım

`index.html` dosyasını herhangi bir modern tarayıcıda açın. Sunucu, kurulum veya internet bağlantısı gerekmez.

- Hücrelere tıklayarak ya da dokunarak onları canlı/ölü duruma getirin.
- **Başlat / Duraklat** ve **Tek adım** kontrolleriyle simülasyonu yönetin; hız kaydırıcısı saniyedeki adım sayısını belirler.
- **Blok**, **Yanıp sönen** ve **Planör** hazır örüntülerini ekleyin; rastgele bir alan üretin veya alanı temizleyin.
- Canlı hücre sayısı ve nesil numarası kontrollerin üstünde görünür.
- Klavyeyle hücrelere Tab ile ulaşın; ok tuşları hücreler arasında hareket eder. Odak bir düğme ya da giriş alanında değilken Boşluk tuşu simülasyonu başlatır/duraklatır; odaktaki hücre düğmesi Boşluk veya Enter ile değiştirilebilir.

## Kurallar

Her nesil, önceki neslin tamamından eşzamanlı olarak hesaplanır. Ölü bir hücre tam üç canlı komşusu varsa doğar; canlı hücre iki veya üç canlı komşusuyla yaşamaya devam eder, aksi durumda ölür (B3/S23). Alan sonludur; kenarlardan taşan komşular yok sayılır, karşı kenara sarılmaz.

## Testler

Simülasyon mantığı Node.js'in yerleşik test aracıyla sınanır; uygulama için bağımlılık yüklemek gerekmez:

```sh
node --test tests/game.test.js
```
