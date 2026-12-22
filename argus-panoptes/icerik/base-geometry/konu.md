# Geometry

Noktalar, doğrular ve şekiller üzerindeki soruları **koordinatlarla** çözmek. Çoğu tek bir araca dayanır: üç noktanın sola mı, sağa mı döndüğünü söyleyen cross product.

## Senaryo

Aslı'nın bahçesinde 6 ağaç var. Hepsini içine alan **en kısa çiti** çekmek istiyor:

```
(0,3)           (4,3)
      (1,2)
           (2,1)
(0,0)           (4,0)
```

Göz hemen görüyor: çit dört köşeden geçer, ortadaki iki ağaç içeride kalır. Ama program göremez. Ona "köşe" ile "içeride" arasındaki farkı sayılarla anlatmak gerekir.

## Tek araç: dönüş yönü

A'dan B'ye yürüyorsun, sonra C'ye dönüyorsun. Sola mı, sağa mı?

```
cross(A, B, C) = (Bx − Ax) · (Cy − Ay) − (By − Ay) · (Cx − Ax)
```

| Sonuç | Anlamı |
|---|---|
| pozitif | sola dönüş |
| negatif | sağa dönüş |
| 0 | üçü aynı doğru üzerinde |

Örnek: A (0,0), B (4,0), C (2,3). 4 · 3 − 0 · 2 = 12: sola dönüş. Yalnızca çarpma ve çıkarma var; açı, eğim ve bölme yok.

## İki doğru parçası kesişiyor mu?

Bir duvar ve bir yürüyüş düşün. Duvarı geçtiysen duvarın **iki farklı yanında** durmuşsundur. Aynısı duvar için de doğru olmalı:

- C ile D, AB'nin farklı yanlarında **ve**
- A ile B, CD'nin farklı yanlarında.

Dört cross product yeter. Dördü de 0 çıkarsa parçalar aynı doğru üzerindedir; o zaman aralıkları çakışıyor mu diye bakılır.

## Convex hull: çiti çekmek

Bütün noktaları içine alan en küçük şekle convex hull denir. Çit üzerinde yürürken hep **aynı yöne** dönersin.

1. Noktaları soldan sağa sırala.
2. Alt kenar için sırayla ekle. Son üç nokta sola dönmüyorsa **ortadakini at**: içeride kalıyor demektir.
3. Üst kenar için aynısını sağdan sola yap.
4. İkisini birleştir.

Aslı'nın bahçesinde alt kenar:

| Gelen | Atılan | Elde kalan |
|---|---|---|
| (0,0), (0,3) | | (0,0), (0,3) |
| (1,2) | (0,3) | (0,0), (1,2) |
| (2,1) | (1,2) | (0,0), (2,1) |
| (4,0) | (2,1) | (0,0), (4,0) |
| (4,3) | | (0,0), (4,0), (4,3) |

Her nokta bir kez girer, en fazla bir kez çıkar; süreyi sıralama belirler: O(n log n). Fikir [monotonic stack](/topics/pattern-monotonic-stack/) ile aynıdır.

## Alan: ayakkabı bağı formülü

Köşeleri sırayla gez, her komşu çift için `x₁ · y₂ − x₂ · y₁` topla, sonucun mutlak değerini 2'ye böl. Aslı'nın çiti: 24 / 2 = **12**.

## Ondalık sayılardan kaçın

`0.1 + 0.2 == 0.3` çoğu dilde yanlıştır. Geometride bu, "aynı doğru üzerinde mi?" sorusunun cevabını bozar.

- Koordinatlar tam sayıysa bölme ve karekök yapma; cross product tam kalır.
- Uzaklıkları karşılaştırırken karelerini karşılaştır.
- Eğim gerekiyorsa `dy / dx` yerine [GCD](/topics/base-number-theory/) ile sadeleştirilmiş (dy, dx) çiftini sakla.

## Nerede kullanılır

- Harita uygulamalarında bölge sınırları ve alan hesabı.
- Oyunlarda çarpışma kontrolü.
- Robot ve drone rotalarında engellerden kaçınmak.

## Artıları

- Tek formül birçok soruyu çözer.
- Tam sayılarla sonuç kesindir.
- Trigonometri gerekmez.

## Eksileri

- Özel durumu çoktur: üst üste noktalar, aynı doğru üzerindekiler, uçlarda değme.
- Büyük koordinatlarda çarpım taşabilir.
- Ondalık koordinatlarda küçük bir hata payı belirlemek gerekir.

## Tuzaklar

- Dikey doğruda eğim hesaplamak. `dx = 0` olur, sıfıra bölersin.
- 32 bit sayı kullanmak. Koordinatlar 100.000'i bulunca çarpım 10 milyarı bulur.
- y ekseninin yönünü unutmak. Ekranlarda y aşağı doğru artar; sol ile sağ yer değiştirir.
- "Değiyor" ile "kesişiyor"u ayırmamak. Soruda uçların değmesi sayılıyor mu?

## Kendini sına

### A (0,0), B (2,2), C (5,5) için cross product kaç, ne anlama gelir?

2 · 5 − 2 · 5 = 0. Üçü aynı doğru üzerinde.

### Çitin üstünde, iki köşenin tam arasında duran ağaçlar da isteniyor. Kodda ne değişir?

Cross 0 çıktığında noktayı atmamak gerekir: `<= 0` yerine `< 0`. Hepsi tek doğru üzerindeyse aynı nokta iki kez gelebilir, tekrarları temizle.

### Bir noktanın iki noktadan hangisine daha yakın olduğunu karekök almadan bulabilir misin?

Evet. `dx² + dy²` değerlerini karşılaştır. Karesi küçük olanın kendisi de küçüktür.
