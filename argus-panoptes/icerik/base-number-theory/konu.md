# Number theory

Bölünebilme, asal sayılar ve mod: soruların matematik görünen ama **birkaç kısa kalıba** dayanan kısmı. Dört araç çoğuna yeter.

## Senaryo

Lale 48 × 36 desimetrelik bir zemini kare karolarla kaplayacak. Karo kesmek istemiyor ve olabildiğince **büyük** karo arıyor.

1'den 36'ya kadar bütün kenarları deneyebilir. Bu zemin için sorun değil. Ama aynı programı milyarlarla çalışan bir harita aracında kullanınca deneme yöntemi dakikalar sürüyor.

Aradığı sayı, hem 48'i hem 36'yı tam bölen en büyük sayı: **greatest common divisor (GCD)**.

## GCD: büyüğü küçüğe böl

48 ile 36'yı bölen her sayı, aralarındaki farkı ve kalanı da böler. O yüzden büyük sayının yerine **kalanı** koyabiliriz:

```
gcd(48, 36)   48 % 36 = 12
gcd(36, 12)   36 % 12 = 0
gcd(12, 0)    → 12
```

Karo kenarı 12 desimetre: 4 × 3 = 12 karo. Her iki adımda sayı en az yarıya indiği için O(log n); milyarlık sayılarda bile en fazla birkaç düzine adım.

**LCM** (en küçük ortak kat) da buradan gelir: `a / gcd(a, b) · b`. Biri 12, diğeri 18 dakikada bir kalkan iki otobüs 36 dakikada bir birlikte kalkar.

## Asal mı?

Bir sayıyı √n'e kadar denemek yeter. n = a · b ise ikisinden biri mutlaka √n'den büyük değildir. 1 milyar için 1 milyar yerine yaklaşık 31.600 deneme.

## Bütün asallar: sieve of Eratosthenes

n'e kadar **bütün** asallar isteniyorsa tek tek sınama, katları ele:

1. 2'den n'e kadar hepsini asal say.
2. Sıradaki asalı al, katlarını çiz.
3. √n'i geçince dur.

30'a kadar: 2'nin katları, 3'ün katları, 5'in katları çizilir. Geriye 10 asal kalır:

`2, 3, 5, 7, 11, 13, 17, 19, 23, 29`

Katları çizmeye p · p'den başlanır; daha küçük katlar zaten daha küçük bir asal tarafından çizilmiştir. Toplam O(n log log n), pratikte O(n) gibi.

## Mod: saat gibi saymak

"Cevabı 1.000.000.007'ye göre mod al" cümlesini çok görürsün. Sebep cevabın çok büyümesidir; mod almak onu sabit boyutta tutar.

Toplama ve çarpmada modu **her adımda** alabilirsin, sonuç değişmez:

- (a + b) % m = ((a % m) + (b % m)) % m
- (a · b) % m = ((a % m) · (b % m)) % m

Bölmede bu kural **çalışmaz**.

## Hızlı üs alma

2¹³'ü 13 çarpma yerine, üssün ikilik yazılışıyla hesapla: 13 = 8 + 4 + 1, yani 2¹³ = 2⁸ · 2⁴ · 2¹.

Tabanı her adımda karele (2¹, 2², 2⁴, 2⁸), üssün o biti 1 ise sonuca çarp. O(log n) adım. Şifreleme (RSA) bu işlemi binlerce bitlik sayılarla yapar.

## Basamaklarla oynamak

Son basamak `n % 10`, kalanı `n / 10`. Sayıyı ters çevirmek, basamaklarını toplamak ve palindrome kontrolü bu iki satırla yapılır.

## Nerede kullanılır

- Şifreleme: RSA büyük asal sayılara ve mod altında üs almaya dayanır.
- Hash fonksiyonları: sonucu tablo boyutuna mod almak.
- Ekran oranı bulmak: 1920 × 1080 → GCD 120 → 16 : 9.

## Artıları

- Az sayıda kalıp, çok sayıda soru.
- Milyarlarca adımı birkaç düzineye indirir.

## Eksileri

- Kuralın neden doğru olduğunu görmeden ezberlemek kolaydır ve küçük bir değişiklikte takılırsın.
- Taşma hataları sessizdir: program çökmez, yanlış cevap verir.

## Tuzaklar

- Çarpmadan **sonra** mod alırken taşmak. İki tane 1 milyarlık sayının çarpımı 32 bite sığmaz; 64 bit kullan. JavaScript'te 2⁵³'ü geçen çarpımlar için `BigInt` gerekir.
- LCM'de önce çarpmak. `a · b / gcd` taşabilir; önce böl, sonra çarp.
- Negatif sayının modu. `−7 % 3` Python'da 2, diğer beş dilde −1'dir. Güvenlisi: `((a % m) + m) % m`.
- 1'i asal saymak. Asal değildir; sieve 2'den başlar.

## Kendini sına

### gcd(17, 5) adımlarını yaz. Sonuç ne söyler?

(17, 5) → (5, 2) → (2, 1) → (1, 0): **1**. Ortak bölenleri yok; 17 × 5'lik zemin yalnızca 1'lik karolarla kesmeden kaplanır.

### 100! sayısının sonunda kaç sıfır vardır?

Her sıfır bir 2 ile bir 5'in çarpımıdır ve 5'ler daha azdır. 5'in katları: 100 / 5 = 20. 25'in katları bir 5 daha verir: 100 / 25 = 4. Toplam **24**.

### Sieve'de √n'e gelince neden durabiliriz?

√n'den büyük bir p için ilk çizilecek kat p · p'dir ve o zaten n'den büyüktür. Asal olmayan her sayının √n'den büyük olmayan bir asal böleni olduğu için hepsi çoktan çizilmiştir.
