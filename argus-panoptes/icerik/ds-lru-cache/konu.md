# LRU cache

Sınırlı sayıda kayıt tutan ve yer kalmayınca **en uzun süredir kullanılmayanı** (least recently used) atan cache. Hash map ile doubly linked list'i birleştirir; `get` ve `put` O(1)'dir.

## Senaryo

Deniz bir haber sitesinin arka ucunda çalışıyor. Her haber sayfası veritabanından 80 ms'de üretiliyor. Sunucunun belleğine en fazla 10.000 sayfa sığıyor, ama sitede 2 milyon haber var.

Hangi sayfaları bellekte tutmalı? Okurlar çoğunlukla son okunan haberlere dönüyor: bugünün manşeti dakikada binlerce kez açılıyor, üç yıl önceki bir haber ayda bir. Mantıklı kural şu: **yer lazım olunca en uzun süredir dokunulmamış sayfayı at.**

Deniz'in iki şartı var: bir sayfayı bulmak da, "en eski" sayfayı atmak da sabit sürede olmalı. Tek bir yapı ikisini birden yapamıyor. İkisini birleştirmek gerekiyor.

## İki yapının ortaklığı

| İhtiyaç | Hangi yapı sağlar? |
|---|---|
| Anahtarla kaydı O(1)'de bulmak | [Hash table](/topics/ds-hashmap/) |
| Kullanım sırasını tutmak, en eskiyi O(1)'de atmak | [Doubly linked list](/topics/ds-doubly-linked-list/) |
| Ortadaki bir kaydı O(1)'de en öne taşımak | Doubly linked list + elde node referansı |

Hash map anahtardan **node'a** işaret eder. Liste node'ları kullanım sırasına göre dizer: en önde en son kullanılan, en arkada en eski.

```
map: { "haber-7": ●, "haber-3": ●, "haber-9": ● }
                    │            │            │
list:   [HEAD] ⇄ haber-9 ⇄ haber-7 ⇄ haber-3 ⇄ [TAIL]
                 en yeni                en eski
```

## İşlemler

**get(anahtar)**
1. Map'te yoksa "yok" döndür.
2. Varsa node'u listeden çıkar ve en öne koy: artık en son kullanılan o.
3. Değeri döndür.

**put(anahtar, değer)**
1. Anahtar zaten varsa değerini güncelle ve node'u öne taşı.
2. Yoksa yeni node oluştur, öne ekle, map'e yaz.
3. Kapasite aşıldıysa listenin **sonundaki** node'u çıkar ve map'ten de sil.

Her adım ya bir map işlemi ya da birkaç işaretçi değişikliğidir. Hiçbir yerde döngü yok: her şey O(1).

## Adım adım: kapasite 2

| İşlem | Sonuç | Liste (en yeni solda) |
|---|---|---|
| put(1, A) | | 1 |
| put(2, B) | | 2 1 |
| get(1) | A | 1 2 |
| put(3, C) | 2 atıldı | 3 1 |
| get(2) | yok | 3 1 |
| put(4, D) | 1 atıldı | 4 3 |
| get(3) | C | 3 4 |

`get(1)` çağrısı 1'i öne taşıdığı için, yer açmak gerekince atılan 2 oldu. LRU'nun bütün fikri bu: **okumak da kullanmaktır.**

> Neden node'da anahtarı da saklıyoruz? Sondaki node'u atarken onu map'ten de silmek gerekir; map'ten silmek için anahtarı bilmek lazım. Node anahtarını taşımasaydı bulmak için map'i taramak gerekirdi.

## Dillerin kısa yolları

- Python: `collections.OrderedDict` ve `move_to_end`, `popitem(last=False)`. `functools.lru_cache` fonksiyon sonuçları için hazır bir LRU'dur.
- TypeScript: `Map` ekleme sırasını korur; bir anahtarı silip yeniden eklemek onu sona taşır. Bu, kısa bir LRU yazmayı sağlar.
- Go: `container/list` ile map.
- Rust: standart kütüphanede yok; `lru` crate'i yaygındır.

Mülakatta çoğu zaman bu kısa yolları kullanmadan, yapıyı kendin kurman beklenir.

## Nerede kullanılır

- Web ve veritabanı cache'leri; işletim sisteminin sayfa önbelleği (yaklaşık LRU algoritmalarıyla).
- CDN'lerde ve tarayıcılarda en son kullanılan kaynakları tutmak.
- Redis'in `allkeys-lru` gibi bellek boşaltma politikaları (Redis, maliyeti düşürmek için kesin değil yaklaşık LRU uygular).

## Artıları

- `get` ve `put` O(1).
- Zamansal yerelliği (yakın zamanda kullanılanın yine kullanılması) iyi yakalar.
- Kuralı basit, davranışı öngörülebilir.

## Eksileri

- Her kayıt için map girdisi ve iki işaretçi: bellek yükü küçük değil.
- Tek seferlik büyük bir tarama (örneğin bütün haberleri bir kez okuyan bir rapor) cache'teki sıcak kayıtların hepsini atabilir.
- Sık ama aralıklı kullanılan kayıtları ayırt etmez; bunun için LFU (en az sıklıkla kullanılan) gibi politikalar vardır.

## Tuzaklar

- `get`'te node'u öne taşımayı unutmak. O zaman yapı LRU değil, FIFO olur: ekleme sırasına göre atar.
- Atılan node'u listeden çıkarıp map'ten silmeyi unutmak. Map büyümeye devam eder ve silinmiş node'lara işaret eder.
- Var olan bir anahtarı `put` ederken yeni node eklemek. Aynı anahtar listede iki kez durur ve boyut yanlış sayılır.
- Kapasite 0 durumunu düşünmemek: hiçbir şey saklanmamalı.

## Kendini sına

### Kapasite 3. `put(1) put(2) put(3) get(1) put(4) get(2) get(3)` sırasında hangi `get`'ler sonuç bulur?

put(1,2,3) sonrası sıra 3 2 1. `get(1)` bulur, sıra 1 3 2. `put(4)` en eskiyi, yani 2'yi atar: 4 1 3. `get(2)` bulamaz. `get(3)` bulur. Sonuç: `get(1)` ve `get(3)` bulur, `get(2)` bulamaz.

### Neden tek yönlü linked list yetmez?

`get` ile ortadaki bir node'u öne taşırken onu listeden çıkarmak gerekir. Bunun için önceki node'u bilmek lazım. Tek yönlü listede önceki node baştan yürünerek bulunur: O(n). Doubly linked list'te `prev` işaretçisi bu işi O(1) yapar.

### LRU yerine "en eski ekleneni at" (FIFO) kullansaydık haber sitesinde ne olurdu?

Bugünün manşeti dakikada binlerce kez okunsa bile, eklendikten 10.000 yeni sayfa sonra atılırdı. Hemen ardından yine istenir ve 80 ms'lik üretim baştan yapılırdı. LRU okunan sayfayı öne taşıdığı için sıcak sayfalar cache'te kalır.
