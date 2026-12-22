# Stack

Son giren ilk çıkar (LIFO, last in first out). Yalnızca üstteki elemana dokunulur: üste koy (push), üstten al (pop), üste bak (peek). Üç işlem de O(1)'dir.

## Senaryo

Burak bir kod editörüne parantez denetimi ekliyor. Kullanıcı `if (a[i] > 0) { ... }` yazdığında her açılan parantezin doğru türde ve doğru sırada kapanıp kapanmadığını görmek istiyor.

İlk fikri her türden kaç tane açıldığını saymaktı. `([)]` örneğinde sayılar tutuyor ama kod yanlış: köşeli parantez, normal parantez kapanmadan kapanmış.

Burak fark ediyor ki her kapanan parantez **en son açılmış** olanla eşleşmeli. "En son eklenen ilk çıkar" kuralına uyan bir yapıya ihtiyacı var. Bu yapı stack.

## Tabak yığını

Stack'i bir tabak yığını gibi düşün. Yeni tabağı en üste koyarsın, alırken de en üsttekini alırsın. Ortadaki bir tabağı çekmeye çalışmazsın.

| İşlem | Ne yapar | Maliyet |
|---|---|---|
| `push(x)` | x'i üste koyar | O(1) |
| `pop()` | üstteki elemanı çıkarıp döndürür | O(1) |
| `peek()` | üstteki elemana bakar, çıkarmaz | O(1) |
| `isEmpty()` | boş mu? | O(1) |

## Neyle yapılır?

En yaygın yol bir [dinamik array](/topics/ds-array/) kullanmaktır: array'in sonu stack'in üstüdür. Sona ekleme ve sondan silme hiçbir elemanı kaydırmadığı için stack işlemleri doğal olarak hızlıdır. Bir [linked list](/topics/ds-linked-list/)'in başı da stack üstü olarak kullanılabilir; ama array, cache dostu olduğu için pratikte daha hızlıdır.

Çoğu dilde ayrıca stack sınıfı yazmaya gerek yoktur:

- TypeScript: `Array` ile `push` ve `pop`.
- Python: `list` ile `append` ve `pop`.
- Go: slice ile `append` ve `s[:len(s)-1]`.
- Rust: `Vec` ile `push` ve `pop`.

## Adım adım: parantez denetimi

Kural: açılan parantezi stack'e koy. Kapanan bir parantez gelince stack'in üstündekiyle eşleşmeli; eşleşiyorsa üsttekini çıkar, eşleşmiyorsa metin hatalıdır. Sonda stack boş kalmalıdır.

`{[()]}` için:

| Karakter | İşlem | Stack (üst sağda) |
|---|---|---|
| `{` | push | `{` |
| `[` | push | `{ [` |
| `(` | push | `{ [ (` |
| `)` | üstte `(` var, eşleşti: pop | `{ [` |
| `]` | üstte `[` var, eşleşti: pop | `{` |
| `}` | üstte `{` var, eşleşti: pop | boş |

Sonda stack boş: metin geçerli. `([)]` örneğinde `)` geldiğinde üstte `[` vardır; eşleşmez, metin geçersizdir.

## Stack her yerde

Bilgisayarın kendisi de stack kullanır. Bir fonksiyon başka bir fonksiyonu çağırdığında, dönüş adresi ve yerel değişkenler **call stack**'e (çağrı yığınına) konur. Çağrılan fonksiyon bitince en üstteki kayıt çıkar ve çalışma kaldığı yerden devam eder. Recursion (özyineleme) çok derine inerse bu stack dolar: "stack overflow" hatası buradan gelir.

Bu yüzden her recursive algoritma, açık bir stack kullanarak döngüye çevrilebilir. [DFS](/topics/algo-graph-traversal/) bunun en bilinen örneğidir.

## Nerede kullanılır

- Parantez ve etiket (HTML, XML) eşleştirme.
- Geri al (undo) geçmişi; tarayıcının geri tuşu.
- İfade değerlendirme: `3 + 4 * 2` gibi ifadeleri compiler'lar stack ile çözer.
- [DFS](/topics/algo-graph-traversal/) ve [backtracking](/topics/pattern-backtracking/).
- [Monotonic stack](/topics/pattern-monotonic-stack/): "sağımdaki ilk büyük eleman" türü sorular.

## Artıları

- Bütün işlemler O(1).
- Çok basit; çoğu dilde hazır array ile birkaç satırda kurulur.
- Recursion'ı açık bir döngüye çevirmenin doğal aracı.

## Eksileri

- Yalnızca üstteki elemana erişilir; ortadaki bir elemanı aramak O(n).
- Array ile kurulduğunda ara sıra büyüme maliyeti olur (ortalamada yine O(1)).

## Tuzaklar

- Boş stack'te `pop` ya da `peek` çağırmak. Parantez sorusunda `)` ile başlayan bir metin tam olarak bunu yapar: önce boş mu diye bak.
- Parantez denetiminde sondaki kontrolü unutmak. `((` metninde hiçbir eşleşme hatası olmaz, ama stack boş kalmadığı için metin geçersizdir.
- Go'da `s = s[:len(s)-1]` ile çıkarılan eleman alttaki array'de durmaya devam eder. Büyük nesneler tutuyorsan garbage collector'ın bırakabilmesi için yuvayı sıfırla.

## Kendini sına

### `push(1), push(2), pop(), push(3), push(4), pop(), pop()` sonrasında stack'te ne kalır?

Adım adım: [1] → [1,2] → [1] → [1,3] → [1,3,4] → [1,3] → [1]. Geriye yalnızca **1** kalır. Çıkan elemanlar sırasıyla 2, 4, 3'tür.

### Recursive yazılmış bir fonksiyon neden çok büyük girdilerde çöker, aynı işi yapan döngü neden çökmez?

Her recursive çağrı call stack'e bir kayıt ekler ve call stack'in boyutu sınırlıdır (çoğu zaman birkaç MB). Derinlik çok artınca stack taşar. Döngü ise kendi stack'ini heap bellekte tutar (örneğin bir array), orada sınır çok daha geniştir.

### İki stack ile bir queue nasıl yapılır?

Biri giriş, biri çıkış stack'i olsun. Ekleme hep giriş stack'ine yapılır. Çıkarırken çıkış stack'i boşsa, giriş stack'indeki her şey tek tek çıkış stack'ine aktarılır; bu aktarma sırayı ters çevirir ve en eski eleman üste gelir. Her eleman en fazla bir kez aktarıldığı için işlem başına ortalama maliyet O(1)'dir.
