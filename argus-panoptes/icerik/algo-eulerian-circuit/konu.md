# Eulerian path & circuit

Bir [graph](/topics/ds-graph/)'ın **her edge'inden tam bir kez** geçen yol. Başladığı yere dönüyorsa circuit denir. Hierholzer algoritması bunu O(V + E)'de bulur.

## Senaryo

Derya belediyede kar küreme aracının rotasını çiziyor. Sokaklar tek yönlü ve her sokak **bir kez** temizlenecek. Aynı sokaktan ikinci kez geçmek yakıt israfı.

```
0 → 1 → 2 → 0
0 → 3
```

Derya aracı 0'dan çıkarıp ilk gördüğü sokağa sokuyor: 0 → 3. 3'ten çıkış yok; araç sıkıştı ve üç sokak karlı kaldı.

Doğru rota var: 0 → 1 → 2 → 0 → 3. Bütün sıraları denemek ise sokak sayısı arttıkça imkânsızlaşır.

## Önce: böyle bir yol var mı?

Bir kavşağa her girişte bir sokak, her çıkışta bir sokak harcanır. Ortadaki her kavşakta giriş ve çıkış sayısı **eşit** olmalı. Yalnızca başlangıçta bir çıkış, sonda bir giriş fazla olabilir.

| | Yönlü graph | Yönsüz graph |
|---|---|---|
| Circuit | her node'da giriş = çıkış | her node'un derecesi çift |
| Path | bir node'da çıkış 1 fazla (baş), birinde giriş 1 fazla (son) | tam iki node'un derecesi tek |

Ayrıca bütün sokaklar birbirine bağlı olmalı. Örnekte 0'ın 2 çıkışı 1 girişi var: baş. 3'ün 1 girişi var: son.

## Fikir: sıkışınca geri yaz

Hierholzer sıkışmayı sorun etmez, ondan faydalanır:

1. Çıkış olduğu sürece ilerle, geldiğin yeri [stack](/topics/ds-stack/)'te tut. Kullanılan sokağı sil.
2. Sıkışınca o node'u stack'ten al, **rotaya yaz**.
3. Stack boşalınca rotayı ters çevir.

| Stack | Olan | Rota (tersten) |
|---|---|---|
| 0 | 3'e git | |
| 0, 3 | sıkıştı, 3'ü yaz | 3 |
| 0 | 1, 2, 0 diye ilerle | 3 |
| 0, 1, 2, 0 | sıkıştı, hepsini sırayla yaz | 3, 0, 2, 1, 0 |

Tersi: **0, 1, 2, 0, 3**. Yanlış görünen ilk adım, rotanın sonu oldu.

## Neden çalışır?

Koşullar sağlanıyorsa ilk sıkışılan yer ancak yolun **sonu** olabilir; başka her yerde girişin bir çıkışı vardır. Geri dönerken kullanılmamış sokağı olan bir kavşağa rastlarsak oradan bir tur atıp aynı yere döneriz. Bu tur rotanın tam ortasına eklenmiş olur.

## Hamiltonian ile karıştırma

Eulerian her **edge**'den, Hamiltonian her **node**'dan bir kez geçer. Kulağa benzer gelir, zorlukları çok farklıdır: birincisi O(V + E), ikincisi için hızlı bir yöntem bilinmiyor ([bitmask DP](/topics/algo-dp-bitmask/) ile ancak 20 node civarı).

## Nerede kullanılır

- Kar küreme, çöp toplama, posta dağıtımı gibi her sokaktan geçilen işler.
- DNA parçalarını birleştirip bütün diziyi kurmak.
- Elindeki biletlerin hepsini kullanan bir seyahat planı çıkarmak.

## Artıları

- O(V + E): her edge bir kez kullanılır.
- Var olup olmadığı yalnızca sayarak anlaşılır.
- Recursion gerektirmeden kısa bir stack döngüsüyle yazılır.

## Eksileri

- Koşul katıdır; gerçek şehirlerde çoğu zaman bazı sokaklardan iki kez geçmek gerekir.
- Sokakların uzunluğuna bakmaz, yalnızca hepsini kullanır.
- Birden çok cevap olabilir; hangisinin geleceği sokakların sırasına bağlıdır.

## Tuzaklar

- Node'u girerken rotaya yazmak. Yazma işi sıkışınca yapılır.
- Rotayı ters çevirmeyi unutmak.
- Derecelere bakıp bağlı olmayı unutmak. Ayrık iki halkada sayılar tutar ama tek rota yoktur; sonunda **rota uzunluğu = edge + 1** mi diye bak.
- Kullanılan sokağı listenin başından silmek. Her silme O(n) olur; sondan al.

## Kendini sına

### Zarf şeklini (kare, iki köşegen ve üstünde üçgen çatı) kalem kaldırmadan çizebilir misin?

Evet. Alttaki iki köşenin derecesi 3, diğerleri çift. Tek dereceli tam iki köşe var; birinden başlayıp diğerinde bitirirsin.

### Bütün node'larda giriş = çıkış ise nereden başlamalısın?

Çıkışı olan herhangi birinden. Yol bir circuit'tir, nereden başlarsan oraya dönersin.

### Soruda birden çok rota varsa alfabetik olarak en küçüğü isteniyor. Ne değişir?

Her node'un çıkışlarını büyükten küçüğe sırala ve sondan al. Her adımda en küçük seçenek denenir.
