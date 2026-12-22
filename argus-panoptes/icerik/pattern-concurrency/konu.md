# Concurrency

Birden çok işin **aynı veriye** aynı anda dokunduğu kodu doğru yazmak. Mülakatlarda en çok üç şey sorulur: race condition, deadlock ve producer-consumer.

## Senaryo

Burak bir bilet sitesi yazıyor. Testlerde her şey doğru. Satış günü 12 numaralı koltuk **iki kişiye** satılıyor.

Kod doğru görünüyor: "koltuk boşsa sat". Ama iki istek aynı anda geliyor:

| Zaman | Ayşe'nin isteği | Mert'in isteği |
|---|---|---|
| 1 | 12 boş mu? Evet | |
| 2 | | 12 boş mu? Evet |
| 3 | 12'yi Ayşe'ye yaz | |
| 4 | | 12'yi Mert'e yaz |

Sonuç, kimin ne zaman araya girdiğine bağlı. Buna **race condition** denir. Testte yakalanması zordur, çünkü çoğu zaman olmaz.

## Çözüm: bakmak ve yazmak tek adım olsun

Araya girilmemesi gereken bölüme critical section denir. Başına bir **lock** (mutex) koyarsın: içeride aynı anda yalnızca bir thread olabilir, diğerleri kapıda bekler.

```
lock al
  koltuk boşsa yaz
lock bırak
```

İki kural:

- Kontrol ve yazma **aynı** lock'un içinde olmalı. Yalnızca yazmayı korumak yetmez.
- İçerisi kısa olmalı. Lock tutarken ağ isteği yapmak herkesi bekletir.

## Beklemek: producer-consumer

Siparişleri alan thread'ler (producer) bir queue'ya koyuyor, işleyenler (consumer) oradan alıyor. Queue'nun sınırı var; yoksa yavaş consumer belleği doldurur.

- Queue **doluysa** koyan beklemeli.
- Queue **boşsa** alan beklemeli.

Döngüde durmadan "boşaldı mı?" diye sormak işlemciyi yakar. Bunun yerine **condition variable** kullanılır: `wait` lock'u bırakıp uyur, `notify` uyuyanları uyandırır.

Uyanan thread koşula **yeniden** bakmalı. O uyanana kadar başkası queue'yu boşaltmış olabilir. Bu yüzden `if` değil, `while`.

## Deadlock: herkes birbirini bekliyor

İki hesap arasında para aktarırken iki hesabın da lock'u gerekir:

- A → B aktarımı A'yı aldı, B'yi bekliyor.
- B → A aktarımı B'yi aldı, A'yı bekliyor.

İkisi de sonsuza kadar bekler. En basit çözüm herkesin lock'ları **aynı sırayla** almasıdır: önce numarası küçük olan hesap. Sıra aynıysa döngü oluşamaz.

## Önce hazır olana bak

| İhtiyaç | Hazır araç |
|---|---|
| Sayaç artırmak | atomic sayı |
| Thread'ler arası queue | Go channel, Java `BlockingQueue`, Python `queue.Queue` |
| Aynı anda en fazla k iş | semaphore |
| Hepsi bitsin diye beklemek | `join`, `WaitGroup`, `Promise.all` |

JavaScript'te kodun tek thread'de çalışır ama sorun yine de olabilir: her `await`, başkasının araya girebileceği bir noktadır.

## Nerede kullanılır

- Web sunucuları, veritabanları ve iş kuyrukları.
- Aynı anda çok sayıda dosya ya da sayfa indirmek.
- Arayüz donmadan arka planda iş yapmak.

## Artıları

- Beklemeyle geçen süre başka işe harcanır.
- Birden çok çekirdek aynı anda çalışabilir.
- Alan ve işleyen taraf birbirinden bağımsız hızda ilerler.

## Eksileri

- Hatalar rastgele ortaya çıkar, tekrarlamak zordur.
- Lock beklemek kazancı yiyebilir; daha çok thread her zaman daha hızlı değildir.
- Kod tek thread'li hâline göre daha zor okunur.

## Tuzaklar

- `wait` etrafında `if` kullanmak. Koşul, uyandıktan sonra yeniden kontrol edilmeli.
- Hata olunca lock'u bırakmamak. Dilin otomatik bırakan yapısını kullan: `with`, `defer`, `synchronized`, `lock_guard`.
- Tek kişiyi uyandırmak. Koyanlar ve alanlar aynı yerde bekliyorsa yanlış taraf uyanabilir; hepsini uyandır.
- "Bende hiç olmadı" deyip geçmek. Race condition'ın olmadığını test değil, düşünmek gösterir.

## Kendini sına

### `count = count + 1` iki thread'de 1.000'er kez çalışıyor. Sonuç neden 2.000'den az çıkabilir?

Bu tek adım değil, üç adımdır: oku, artır, yaz. İkisi aynı değeri okursa iki artıştan biri kaybolur. Lock ya da atomic sayı kullan.

### Beş filozof yuvarlak masada, aralarında birer çatal var. Herkes önce solundakini alırsa ne olur? Nasıl çözersin?

Beşi de sol çatalı alır ve sağdakini sonsuza kadar bekler: deadlock. Çatalları numarala, herkes önce küçük numaralıyı alsın. Son filozofun sırası ters döner ve halka kırılır.

### Sınırı olan queue yerine sınırsız queue kullanırsan ne kaybedersin?

Geri baskıyı. Üretenler hızlıysa queue büyür, bellek dolar ve sorun çok geç fark edilir. Sınır, hızlı tarafı yavaşlatır.
