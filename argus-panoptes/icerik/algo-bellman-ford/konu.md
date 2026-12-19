# Bellman-Ford

Negatif maliyetli kenarların da olabildiği bir graph'ta en kısa yolları bulmak ve **negatif döngü** varsa bunu haber vermek. [Dijkstra](/topics/algo-dijkstra/)'dan yavaş (O(V · E)), ama onun çalışmadığı yerde çalışır.

## Senaryo

Lale bir elektrikli kamyon filosu için en az enerji harcayan rotayı hesaplıyor. Her yolun maliyeti, harcanan kWh. Yokuş aşağı yollarda motor enerjiyi geri kazanıyor; o yolların maliyeti **negatif**.

Dijkstra ile hesaplıyor ve garip sonuçlar alıyor: uygulama, aslında daha az enerji harcayan yolu görmüyor. Sebebi basit. Dijkstra "en yakın olanı kesinleştirdim, artık daha ucuzu çıkmaz" der. Negatif bir kenar bu varsayımı bozar: pahalı görünen bir yol, sonradan ucuzlayabilir.

## Fikir: hiçbir şeyi erken kesinleştirme

Bütün kenarları sırayla gez ve her biri için sor: "bu kenarı kullanmak, varış noktasına bilinen yoldan daha ucuza mı getiriyor?" Getiriyorsa güncelle. Bunu tekrarla.

Kaç kez? En kısa yol aynı node'dan iki kez geçmez, yani en fazla **V − 1** kenar içerir. İlk turdan sonra 1 kenarlı, ikinciden sonra 2 kenarlı en kısa yollar kesinleşmiş olur. **V − 1 tur** yeter.

## Adım adım

Kenarlar, işlenme sırasıyla: C→D 2, B→C −3, A→C 2, A→B 4. Başlangıç A.

| Tur | A | B | C | D |
|---|---|---|---|---|
| Başta | 0 | ∞ | ∞ | ∞ |
| 1 | 0 | 4 | 2 | ∞ |
| 2 | 0 | 4 | **1** | 4 |
| 3 | 0 | 4 | 1 | **3** |

C önce 2 göründü, sonra A → B → C yolu 4 − 3 = 1 ile onu geçti. Dijkstra C'yi 2'de kesinleştirir ve D'yi 4 bulurdu.

Bu sıra bilerek kötü seçildi. Kenarlar A'dan uzağa doğru sıralı olsaydı tek tur yeterdi. Bir turda hiç güncelleme olmazsa erken durabiliriz.

## Negatif döngü

Toplamı negatif olan bir döngü varsa "en kısa yol" diye bir şey kalmaz: döngüyü her dönüşünde maliyet biraz daha düşer, sonsuza kadar.

Bunu yakalamak bedavaya gelir. V − 1 turdan sonra **bir tur daha** yap. Hâlâ iyileşen bir kenar varsa, başlangıçtan ulaşılabilen bir negatif döngü vardır.

## Arbitraj: negatif döngünün para ettiği yer

Para birimlerini node, kurları kenar say. 1 TL'yi dolara, doları avroya, avroyu tekrar TL'ye çevirince 1 TL'den fazla ediyorsa buna arbitraj denir.

Kurlar **çarpılır**, bizim algoritmamız **toplar**. Logaritma çarpmayı toplamaya çevirir: kenar maliyetini `−log(kur)` yaparsak, çarpımı 1'den büyük bir döngü, toplamı 0'dan küçük bir döngü olur. Yani arbitraj aramak, negatif döngü aramaktır.

## Nerede kullanılır

- Ağlarda uzaklık vektörü protokolleri (RIP): her yönlendirici yalnızca komşularından öğrendikleriyle güncellenir.
- Maliyetin eksi olabildiği modeller: enerji geri kazanımı, iade, teşvik.
- Döviz kurlarında arbitraj aramak.
- "a, b'den en fazla 3 gün sonra başlamalı" gibi fark kısıtlarını çözmek.

## Artıları

- Negatif ağırlıklarla doğru çalışır.
- Negatif döngüyü bulur ve bildirir.
- Çok basit: kenar listesi ve iki iç içe döngü; heap gerekmez.

## Eksileri

- O(V · E): Dijkstra'dan belirgin şekilde yavaş.
- Kalabalık graph'larda O(V³)'e yaklaşır.
- Ağlarda kullanıldığında kötü haberler yavaş yayılır (count to infinity sorunu).

## Tuzaklar

- Ulaşılamayan node'dan güncelleme yapmak. Uzaklığı sonsuz olan bir node'un kenarını işlemek, tam sayılı dillerde taşma ve saçma sonuç üretir. Önce "ulaşıldı mı?" diye bak.
- Negatif ağırlıklı **yönsüz** kenar kullanmak. Gidip geri dönmek tek başına negatif bir döngüdür.
- Fazladan turu atlamak. Negatif döngü varken dönen sayılar anlamsızdır ve bunu kimse söylemez.
- Negatif kenarla negatif döngüyü karıştırmak. Negatif **kenar** sorun değildir; negatif **döngü** sorundur.

## Kendini sına

### 1.000 node ve 5.000 kenar için Bellman-Ford en kötü kaç kenar kontrolü yapar? Dijkstra ile karşılaştır.

999 × 5.000 ≈ **5 milyon**. Dijkstra yaklaşık (1.000 + 5.000) × 10 = 60 bin adım. Negatif ağırlık yoksa Bellman-Ford seçmek için sebep yoktur.

### Yukarıdaki örneğe D→B −1 kenarı eklenirse ne olur?

B → C → D → B döngüsünün toplamı −3 + 2 − 1 = **−2**. Negatif döngü oluşur; B, C ve D için en kısa yol tanımsız hâle gelir ve algoritma bunu fazladan turda yakalar.

### En fazla k aktarmalı en ucuz uçuşu bu algoritmayla nasıl bulursun?

k aktarma, en fazla k + 1 kenar demektir. Dış döngüyü V − 1 yerine **k + 1 tur** çalıştırırım. Yalnız her turda önceki turun uzaklıklarının **kopyasını** kullanmam gerekir; yoksa aynı turda birden fazla kenar zincirlenir ve sınır aşılır.
