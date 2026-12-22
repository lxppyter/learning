# Kruskal

Minimum spanning tree'yi edge'leri ucuzdan pahalıya gezerek kurmak: cycle oluşturmayan edge'i al, oluşturanı atla. Cycle kontrolünü [union-find](/topics/ds-union-find/) neredeyse sabit sürede yapar. Toplam O(E log E), yani sıralamanın maliyeti.

## Senaryo

Ceren'in elektrik hattı işi büyüdü: 40 köy ve 60 olası hat var. Elinde köylerin haritası değil, mühendislerden gelen bir **hat listesi** var: "Çamlı–Dere 12 bin, Dere–Ova 7 bin, …"

[Prim](/topics/algo-prim/) bir köyden başlayıp yayılmak ister. Ceren'in aklına listeye daha uygun bir yöntem geliyor: listeyi ucuzdan pahalıya sırala ve en ucuz hattan başla. Hat iki **ayrı** bölgeyi birleştiriyorsa çek. İki ucu zaten birbirine bağlıysa boşuna para harcama, atla.

Tek zor soru şu: "Bu iki köy şu an birbirine bağlı mı?" Union-find tam olarak bu soruyu cevaplamak için var.

## Adım adım

Edge'ler, sıralı: A–B 1, B–C 2, C–D 3, A–C 4, B–D 6.

| Edge | Maliyet | Uçlar bağlı mı? | Karar | Gruplar |
|---|---|---|---|---|
| A–B | 1 | hayır | al | {A, B} {C} {D} |
| B–C | 2 | hayır | al | {A, B, C} {D} |
| C–D | 3 | hayır | al | {A, B, C, D} |

Üç edge alındı, dört node bağlandı: V − 1 = 3'e ulaşınca dur. A–C ve B–D'ye hiç bakılmadı. Toplam **6**, Prim ile aynı.

## Neden doğru?

Bir edge alınırken iki ayrı grubu birleştiriyor. O gruplardan birini "bu kıyı", kalan her şeyi "karşı kıyı" say. Sıralı gezdiğimiz için bu, iki kıyı arasındaki edge'lerin **en ucuzudur**; daha ucuz bir tane olsaydı önce o gelir ve bu iki grup çoktan birleşmiş olurdu. Prim'deki kesit özelliği aynen geçerlidir.

## Kümeleme: son birkaç edge'i alma

Kruskal'ı V − 1 edge yerine **V − k** edge'de durdurursan elinde k tane grup kalır. Bu gruplar, aralarındaki en küçük uzaklık mümkün olduğunca büyük olacak şekilde ayrılmıştır. Müşterileri ya da noktaları k gruba ayırmanın (single-linkage clustering) en basit yollarından biridir.

## Maliyet

| Adım | Süre |
|---|---|
| Edge'leri sıralamak | O(E log E) |
| E kez bağlı mı kontrolü | neredeyse O(E) |
| Toplam | **O(E log E)** |

Edge'ler zaten sıralı geliyorsa ya da maliyetler küçük tam sayılarsa sıralama ucuzlar ve algoritma neredeyse doğrusal çalışır.

## Nerede kullanılır

- Edge listesi olarak gelen seyrek ağlar: yol, boru ve kablo planlama.
- Noktaları kümelere ayırmak.
- Görüntü bölütleme: benzer pikselleri ucuz edge'lerle birleştirmek.
- Labirent üretimi: duvarları karışık sırayla gez, iki ayrı bölgeyi ayırıyorsa kaldır.

## Artıları

- Edge listesiyle doğrudan çalışır, adjacency list gerekmez.
- Sparse graph'ta hızlı ve kısa koddur.
- Bağlı olmayan graph'ta her parçanın tree'sini verir (spanning forest).

## Eksileri

- Bütün edge'leri baştan bilmek ve sıralamak ister.
- Kalabalık graph'ta (E ≈ V²) Prim'in matrisli sürümü daha iyidir.
- Union-find'a ihtiyaç duyar.

## Tuzaklar

- Cycle kontrolünü "iki uç da daha önce görüldü mü?" diye yapmak. Görülmüş iki node farklı gruplarda olabilir; o edge **gerekir**. Doğru soru "aynı grupta mı?"
- Union-find'ı path compression olmadan yazmak. Zincir uzar ve kontrol O(V)'ye çıkar.
- Alınan edge sayısına bakmadan sonucu MST saymak. V − 1'den azsa graph bağlı değildir.
- Çağıranın edge listesini yerinde sıralamak. Sessiz bir yan etkidir; kopyasını sırala.

## Kendini sına

### 5 node ve şu edge'ler var: 1–2 1, 3–4 1, 1–3 5, 2–4 2, 4–5 7. MST'yi bul.

Sırayla: 1–2 (1) al, 3–4 (1) al, 2–4 (2) al: iki grubu birleştirir. 1–3 (5) atla: aynı grupta. 4–5 (7) al. Toplam **11**, 4 edge.

### En pahalı spanning tree'yi nasıl bulursun?

Edge'leri **pahalıdan ucuza** sırala, gerisi aynı. Ya da maliyetlerin işaretini çevir ve normal Kruskal'ı çalıştır; Kruskal'da negatif maliyet sorun çıkarmaz.

### Prim ve Kruskal her zaman aynı edge'leri mi seçer?

Toplam her zaman aynıdır. Edge maliyetlerinin hepsi birbirinden farklıysa MST tektir, yani edge'ler de aynıdır. Eşit maliyetler varsa farklı tree'ler seçebilirler.
