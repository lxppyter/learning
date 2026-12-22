# Monotonic stack

İçindeki değerleri hep **sıralı** tutan bir stack. "Sağımdaki ilk büyük eleman hangisi?" sorusunu bütün elemanlar için tek geçişte cevaplar: O(n²) yerine O(n).

## Senaryo

Derya bir hava durumu uygulamasında çalışıyor. Her günün yanına "daha sıcak bir güne kaç gün var?" bilgisini koyacak.

İlk kodu her günden başlayıp sağa doğru yürüyor, daha sıcak bir gün bulunca duruyor. 100 yıllık veride sıcaklıkların uzun süre düştüğü yerlerde bu yürüyüşler çok uzuyor ve aynı günlere defalarca bakılıyor.

Derya şunu fark ediyor: 24 derecelik bir gün geldiğinde, cevabını bekleyen bütün daha serin günler **aynı anda** cevabını almış oluyor.

## Fikir: cevabını bekleyenleri tut

Stack'te, henüz kendisinden sıcak bir gün görmemiş günler durur. Yeni gün gelince:

1. Stack'in tepesi yeni günden serinse çıkar; cevabı yeni gündür. Bunu tekrarla.
2. Yeni günü stack'e koy; o da beklemeye başlar.

`[21, 19, 20, 24, 22, 25]` için:

| Gelen | Cevabını alan | Bekleyenler |
|---|---|---|
| 21 | | 21 |
| 19 | | 21, 19 |
| 20 | 19 → 1 gün | 21, 20 |
| 24 | 20 → 1 gün, 21 → 3 gün | 24 |
| 22 | | 24, 22 |
| 25 | 22 → 1 gün, 24 → 2 gün | 25 |

25 hâlâ bekliyor; cevabı yok, 0 yazılır. Sonuç `[3, 1, 1, 2, 1, 0]`.

Bekleyenler her zaman büyükten küçüğe sıralı. Adındaki "monotonic" buradan gelir: hep aynı yönde.

## İç içe döngü var ama O(n)

Her gün stack'e bir kez girer, en fazla bir kez çıkar. Toplam en fazla 2n işlem. [Sliding window](/topics/pattern-sliding-window/)'daki hesabın aynısı.

## Hangi yöne sıralı?

| Aranan | Stack | Ne zaman çıkar? |
|---|---|---|
| sağdaki ilk büyük | büyükten küçüğe | yeni gelen daha **büyükse** |
| sağdaki ilk küçük | küçükten büyüğe | yeni gelen daha **küçükse** |

Soldaki ilk büyüğü ararken cevap, yeni elemanı koymadan hemen önce stack'in **tepesinde** durandır. Yani tek geçişte iki taraf da bulunur.

## Histogramdaki en büyük dikdörtgen

Sütun yükseklikleri `[3, 1, 4, 5, 2]`. İçine sığan en büyük dikdörtgen kaç birim kare?

Her sütun için şunu sor: bu yükseklik korunarak sağa ve sola ne kadar uzanılabilir? İki yanda da **ilk daha kısa** sütunda durur. Bu, stack'in cevapladığı sorunun ta kendisi.

| Sütun | Sağdan durduran | Soldan durduran | Alan |
|---|---|---|---|
| 3 | 1 | yok | 3 × 1 = 3 |
| 5 | 2 | 4 | 5 × 1 = 5 |
| 4 | 2 | 1 | 4 × 2 = **8** |
| 2 | son | 1 | 2 × 3 = 6 |
| 1 | son | yok | 1 × 5 = 5 |

Sona boyu 0 olan hayalî bir sütun eklemek, stack'te kalanların hepsini boşaltır. Ayrı bir bitirme döngüsü gerekmez.

## Nerede kullanılır

- Fiyat grafiklerinde "bu fiyat en son ne zaman aşıldı?" bilgisi.
- Binaların görüş alanı: hangi bina hangisini kapatıyor?
- Bir sayıdan k basamak silerek en küçük sayıyı bırakmak.

## Artıları

- Bütün elemanların cevabını tek geçişte, O(n)'de verir.
- Kısa koddur; bir while ve bir push.
- Akan veride de çalışır.

## Eksileri

- Yalnızca "ilk büyük" ya da "ilk küçük" türü sorularda işe yarar.
- Sıranın yönü ve eşitlik durumu kolay karışır.
- En kötü durumda O(n) ek bellek ister.

## Tuzaklar

- Stack'e değeri koymak. Uzaklık ya da genişlik gerekiyorsa **index** koy; değere index'ten ulaşılır.
- Eşitliği düşünmemek. "Daha sıcak" için `<`, "en az onun kadar sıcak" için `<=` ile çıkarılır.
- Sonda stack'te kalanları unutmak. Onların cevabı "yok"tur ya da bir bitirme adımı ister.
- Dikdörtgende genişliği çıkan sütunun yerinden ölçmek. Sol sınır, çıkardıktan sonra tepede kalanın bir sağıdır.

## Kendini sına

### `[5, 4, 3, 2, 1]` gelirse stack'te kaç eleman kalır?

Beşi de. Hiçbiri kendisinden büyük bir eleman görmez, hepsinin cevabı "yok". En çok bellek isteyen durum budur.

### Listenin sonundan başa dönülebiliyorsa (dairesel liste) ne yaparsın?

Listeyi iki kez gezersin: index olarak `i % n` kullanırsın. İkinci turda yalnızca bekleyenlerin cevabını ararsın. Hâlâ O(n).

### Pencere içindeki en büyük eleman soruluyorsa neden stack yetmez?

Pencere sola da kapanır: en eski eleman süresi dolunca **baştan** çıkmalıdır. Stack yalnızca tepeden çıkarır. İki uçtan da çıkarabilen [monotonic queue](/topics/pattern-monotonic-queue/) gerekir.
