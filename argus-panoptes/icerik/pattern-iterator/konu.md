# Iterator

Elemanları **istendikçe, birer birer** veren bir nesne. Hepsini baştan üretmez; kaldığı yeri hatırlar ve sorulunca bir sonrakini verir.

## Senaryo

Ceren'in elinde iki mağazanın ürün kodları var; ikisi de [binary search tree](/topics/ds-tree/) olarak tutuluyor. Soru: "İkisinde birden bulunan **en küçük** kod hangisi?"

İlk kodu iki tree'yi de baştan sona gezip iki uzun liste çıkarıyor, sonra karşılaştırıyor. Her birinde 5 milyon kod var ve cevap çoğu zaman ilk birkaç kodun arasında.

Ceren'in istediği şey iki tree'yi **yan yana, adım adım** yürütmek ve eşleşme bulunca durmak.

## Recursion neden yetmiyor?

[Inorder gezinti](/topics/algo-tree-traversal/) recursion ile üç satırdır. Ama başladı mı bitene kadar durmaz; "birini ver, ben sana sonra yine sorarım" diyemezsin.

Recursion'ın yerini call stack hatırlar. Bunu kendi [stack](/topics/ds-stack/)'imizle yaparsak istediğimiz yerde durabiliriz:

- **Başlangıç:** root'tan sola doğru in, geçtiğin her node'u stack'e koy.
- **next():** tepedekini çıkar, cevap odur. Sağ child'ı varsa oradan yine sola doğru in.

```
      5
    /   \
   2     8
  / \     \
 1   3     9
```

| Çağrı | Verilen | Stack (tepe sağda) |
|---|---|---|
| başlangıç | | 5, 2, 1 |
| next | 1 | 5, 2 |
| next | 2 | 5, 3 |
| next | 3 | 5 |
| next | 5 | 8 |
| next | 8 | 9 |
| next | 9 | boş |

## Maliyeti

Tek bir `next()` uzun sürebilir: root'un sağına geçince uzun bir sol kol inilebilir. Ama her node stack'e **bir kez girer, bir kez çıkar**. n çağrı toplam O(n), yani çağrı başına ortalama O(1).

Bellek O(n) değil, O(yükseklik). Dengeli bir tree'de 5 milyon kod için yaklaşık 23 node.

## İkisini yan yana yürütmek

1. İki iterator'dan birer değer al.
2. Eşitse bulundu.
3. Değilse **küçük** olanı ilerlet; büyük olanı geride bırakamaz.

Bu, iki sıralı liste üzerindeki [two pointers](/topics/pattern-two-pointers/)'ın aynısı. Fark, listelerin hiç var olmaması.

## Dilin kendi aracı

Çoğu dilde iterator yazmanın kısa yolu vardır: generator. JavaScript ve Python'da `yield`, C#'ta `yield return`, Go'da `iter.Seq`. Fonksiyon `yield`'de durur ve yeri saklanır.

Mülakatta "generator kullanmadan yaz" denirse beklenen, yukarıdaki stack'li hâlidir.

## Nerede kullanılır

- `for` döngüleri: çoğu dilde arkada bir iterator çalışır.
- Veritabanı cursor'ları: milyonlarca satırı belleğe almadan okumak.
- Sayfalı API'ler: sayfa bitince bir sonrakini sessizce istemek.
- Büyük dosyayı satır satır okumak.

## Artıları

- Yalnızca istenen kadar iş yapılır; erken durulabilir.
- Az bellek kullanır, sonsuz dizilerle bile çalışır.
- Kullanan kod, verinin nasıl saklandığını bilmek zorunda kalmaz.

## Eksileri

- Kaldığı yeri saklamak düz gezintiden daha zor kod ister.
- Tek yönlüdür; geri dönmek için baştan başlamak gerekir.
- Uzunluğu baştan bilinmez.

## Tuzaklar

- Constructor'da hepsini bir listeye doldurmak. Çalışır ama iterator'ın bütün faydası kaybolur.
- Gezerken altındaki veriyi değiştirmek. Java hata fırlatır; başka dillerde eleman atlanabilir.
- Bitmiş iterator'ı yeniden kullanmak. İkinci döngü hiç dönmez.
- `hasNext()` çağrısında ilerlemek. İki kez sorulunca eleman kaybolur.

## Kendini sına

### Bir sonraki değeri **tüketmeden** görmek (peek) istiyorsun. Iterator'ı nasıl sararsın?

Bir değeri önceden alıp saklarsın. `peek()` saklananı döndürür; `next()` saklananı verir ve yerine yenisini alır.

### İç içe listeleri (`[1, [2, [3]], 4]`) tek sıra hâlinde veren bir iterator neyle yazılır?

Yine stack ile. Listenin elemanlarını tersten stack'e koyarsın. Tepede sayı varsa verirsin; liste varsa açıp elemanlarını yerine koyarsın.

### Tree'yi büyükten küçüğe gezmek için kodda ne değişir?

Yalnızca sol ve sağ yer değiştirir: başta **sağa** doğru inilir, çıkan node'un **sol** child'ına geçilir.
