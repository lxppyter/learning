// The guide: a short series of questions that leads from a problem statement
// to the topic that solves it. Plain data, so the tests can check every path.

export interface Soru {
  soru: string;
  /** One sentence that helps to answer the question. */
  ipucu?: string;
  secenekler: { metin: string; ornek?: string; git: string }[];
}

export interface Sonuc {
  baslik: string;
  /** Why this approach fits. */
  neden: string;
  /** The one thing to check before relying on it. */
  kontrol: string;
  /** Topic ids, the best match first. */
  konular: string[];
}

export const ILK = "girdi";

export const REHBER: Record<string, Soru | Sonuc> = {
  girdi: {
    soru: "Sorunun merkezinde ne var?",
    ipucu: "Hikâyeyi bir kenara bırak. Koda verilen şeyin şekline bak.",
    secenekler: [
      { metin: "Sayılardan ya da kayıtlardan oluşan bir liste", ornek: "Fiyatlar, sıcaklıklar, boylar", git: "array" },
      { metin: "Bir ya da iki metin", ornek: "Kelimeler, cümleler, DNA dizisi", git: "metin" },
      { metin: "Linked list", git: "linked" },
      { metin: "Tree", ornek: "Klasörler, kategori ağacı, binary tree", git: "tree" },
      { metin: "Bağlantılar ya da ızgara", ornek: "Şehirler ve yollar, arkadaşlıklar, labirent", git: "graph" },
      { metin: "Başlangıcı ve bitişi olan aralıklar", ornek: "Toplantılar, rezervasyonlar", git: "aralik" },
      { metin: "Yalnızca bir iki sayı", ornek: "Asal mı? Kaç farklı yol var? Kaç bit farklı?", git: "sayi" },
      { metin: "Kendi veri yapını tasarlaman isteniyor", ornek: "Şu işlemler O(1) olsun", git: "tasarim" },
      { metin: "Sırayla oynayan iki oyuncu", ornek: "İkisi de en iyi oynarsa kim kazanır?", git: "s-minimax" },
      { metin: "Noktalar ve şekiller", ornek: "Koordinatlar, çit, kesişen çizgiler", git: "s-geometri" },
    ],
  },

  array: {
    soru: "Senden ne isteniyor?",
    secenekler: [
      { metin: "Bir değeri, sınırı ya da ilk uygun yeri bulmak", git: "arama" },
      { metin: "Arka arkaya gelen bir parça (subarray)", ornek: "Toplamı k olan parça, en uzun parça", git: "parca" },
      { metin: "Bir koşulu sağlayan iki ya da üç eleman", ornek: "Toplamı hedefe eşit çift", git: "cift" },
      { metin: "En büyük, en küçük ya da k'ıncı elemanlar", git: "kinci" },
      { metin: "En iyi sonuç ya da kaç farklı yol olduğu", ornek: "En yüksek kâr, en az adım", git: "eniyi" },
      { metin: "Bütün düzenleri ya da seçimleri listelemek", ornek: "Bütün subset'ler, bütün sıralamalar", git: "hepsi" },
      { metin: "Tekrar eden, eksik ya da tek kalan eleman", git: "sayma" },
      { metin: "Aynı liste üzerinde çok sayıda sorgu", ornek: "Şu aralığın toplamı, şu aralığın en küçüğü", git: "sorgu" },
      { metin: "Her eleman için sağındaki ya da solundaki ilk büyük (ya da küçük) eleman", ornek: "Daha sıcak güne kaç gün var?", git: "s-monostack" },
      { metin: "İki yarının cevabından bütünün cevabını kurmak", ornek: "Ters sırada duran çiftleri saymak", git: "s-bol" },
      { metin: "Rastgele ama eşit şansla seçmek ya da karıştırmak", git: "s-rastgele" },
    ],
  },
  arama: {
    soru: "Liste sıralı mı?",
    ipucu: "Sıralı değilse şunu da sor: bir x değeri yetiyorsa, daha büyükleri de yeter mi?",
    secenekler: [
      { metin: "Evet, sıralı", git: "s-binary" },
      { metin: "Hayır, ama cevap tek yönlü", ornek: "Saatte 5 paket yetiyorsa 6 da yeter", git: "s-cevap" },
      { metin: "Hayır, yalnızca bir değerin olup olmadığına bakıyorum", git: "s-hash" },
    ],
  },
  parca: {
    soru: "Parça için koşul ne?",
    secenekler: [
      { metin: "Uzunluğu sabit", ornek: "Arka arkaya 7 günün en yüksek toplamı", git: "s-window" },
      { metin: "Uzunluğu sabit, her parçanın en büyüğü ya da en küçüğü isteniyor", ornek: "Son 60 saniyenin en yüksek değeri", git: "s-monoqueue" },
      { metin: "Bir koşulu bozmayan en uzun ya da en kısa parça", ornek: "En fazla 2 çeşit meyve", git: "pencere" },
      { metin: "Toplamı tam k, sayılar negatif olabilir", git: "s-prefix" },
      { metin: "Toplamı en büyük olan parça", git: "s-kadane" },
    ],
  },
  pencere: {
    soru: "Parçayı uzatmak koşulu yalnızca tek yönde mi etkiler?",
    ipucu: "Örnek: bütün sayılar pozitifse parça uzadıkça toplam yalnızca büyür.",
    secenekler: [
      { metin: "Evet: uzatınca bozulur, kısaltınca düzelir", git: "s-window" },
      { metin: "Hayır: uzatınca bazen bozulur, bazen düzelir", git: "s-prefix" },
    ],
  },
  cift: {
    soru: "Liste sıralı mı, ya da sıralayabilir misin?",
    ipucu: "Index isteniyorsa sıralamak index'leri bozar.",
    secenekler: [
      { metin: "Evet", git: "s-pointers" },
      { metin: "Hayır, index'ler gerekiyor", git: "s-hash" },
    ],
  },
  kinci: {
    soru: "Veri bir kerede mi geliyor, akıyor mu?",
    secenekler: [
      { metin: "Hepsi elimde, en büyük ya da en küçük k eleman isteniyor", git: "s-topk" },
      { metin: "Hepsi elimde, yalnızca k'ıncı eleman isteniyor", git: "s-select" },
      { metin: "Akıyor ve her an ortanca (median) isteniyor", git: "s-median" },
    ],
  },
  eniyi: {
    soru: "Her adımda en iyi görüneni almak yeterli mi?",
    ipucu: "Küçük bir örnekte bunu çürütmeye çalış. İki üç deneme çoğu zaman yeter.",
    secenekler: [
      { metin: "Çürütemedim, hep doğru çıkıyor", git: "s-greedy" },
      { metin: "Çürüttüm, bazen yanlış sonuç veriyor", git: "dp" },
      { metin: "\"Bu kapasite ya da hız yeter mi?\" diye denenebiliyor", git: "s-cevap" },
    ],
  },
  dp: {
    soru: "Karar neye benziyor?",
    ipucu: "Bunların hepsi dynamic programming; fark, tabloda ne sakladığın.",
    secenekler: [
      { metin: "Sırayla ilerliyorum, sonuç önceki bir iki adıma bağlı", ornek: "Merdiven, yan yana iki evi seçememek", git: "s-dp1" },
      { metin: "Her elemanı alıyorum ya da bırakıyorum, sınırlı bir kapasite var", git: "s-knapsack" },
      { metin: "Bir tutarı parçalarla tamamlıyorum, parçalar tekrar kullanılabilir", git: "s-coin" },
      { metin: "Izgarada sağa ve aşağı ilerliyorum", git: "s-grid" },
      { metin: "Sırası bozulmadan artan bir seri seçiyorum", git: "s-lis" },
      { metin: "İki diziyi karşılaştırıyorum", git: "s-lcs" },
      { metin: "Bir parçayı nereden böleceğime ya da iki ucuna bakıyorum", ornek: "Kesim sırası, balon patlatma", git: "s-intervaldp" },
      { metin: "Hangilerinin kullanıldığını hatırlamam gerekiyor, n en fazla 20", ornek: "İş dağıtımı, en kısa tur", git: "s-bitmask" },
    ],
  },
  hepsi: {
    soru: "n ne kadar büyük?",
    secenekler: [
      { metin: "En fazla 20 civarı, hepsi listelenecek", git: "s-backtracking" },
      { metin: "En fazla 20 civarı, yalnızca en iyisi isteniyor", git: "s-bitmask" },
      { metin: "20 ile 40 arası, seçimlerin toplamı soruluyor", ornek: "Hedefe en yakın toplam", git: "s-ortada" },
      { metin: "Daha büyük, ama yalnızca sayısı ya da en iyisi isteniyor", git: "dp" },
    ],
  },
  sayma: {
    soru: "Ek bellek kullanabilir misin?",
    secenekler: [
      { metin: "Evet", git: "s-hash" },
      { metin: "Hayır, ama değerler 1 ile n arasında", git: "s-cyclic" },
      { metin: "Hayır, her sayının bir eşi var ve biri tek kalmış", git: "s-bit" },
    ],
  },
  sorgu: {
    soru: "Sorgular arasında liste değişiyor mu?",
    secenekler: [
      { metin: "Hayır, toplam soruluyor", git: "s-prefix" },
      { metin: "Evet, toplam soruluyor", git: "s-fenwick" },
      { metin: "En küçük ya da en büyük soruluyor", git: "s-segment" },
      { metin: "Önce aralıklara değer ekleniyor, sonuç en sonda isteniyor", git: "s-sweep" },
    ],
  },

  metin: {
    soru: "Metinle ne yapıyorsun?",
    secenekler: [
      { metin: "Aynı harflerden mi oluşuyor, hangi harf kaç kez geçiyor?", git: "s-harf" },
      { metin: "Bir koşulu bozmayan en uzun ya da en kısa parça", ornek: "Tekrarsız en uzun parça", git: "s-window" },
      { metin: "Tersten de aynı mı okunuyor?", git: "s-palindrome" },
      { metin: "Uzun bir metinde bir kelimeyi arıyorum", git: "s-kmp" },
      { metin: "Çok sayıda kelimede ortak başlangıç arıyorum", ornek: "Arama önerileri", git: "s-trie" },
      { metin: "Hiç değişmeyen bir metinde çok sayıda arama yapıyorum", git: "s-suffix" },
      { metin: "Tekrar eden ya da iki metinde ortak olan en uzun parçayı arıyorum", git: "s-rolling" },
      { metin: "İki metnin ortak kısmını ya da farkını buluyorum, arada atlanan harfler olabilir", git: "s-lcs" },
      { metin: "İç içe parantez ya da ifade çözüyorum", git: "s-stack" },
    ],
  },

  linked: {
    soru: "Ne isteniyor?",
    secenekler: [
      { metin: "Cycle var mı, ortası nerede, sondan k'ıncı hangisi?", git: "s-fastslow" },
      { metin: "Ters çevirmek, araya eklemek, çıkarmak", git: "s-linked" },
      { metin: "Çok sayıda sıralı listeyi birleştirmek", git: "s-kmerge" },
    ],
  },

  tree: {
    soru: "Cevap nereden geliyor?",
    secenekler: [
      { metin: "Alt tree'lerin cevaplarından", ornek: "Yükseklik, toplam, dengeli mi?", git: "s-treedfs" },
      { metin: "Seviye seviye gezmekten", ornek: "Sağdan görünüş, en yakın yaprak", git: "s-treebfs" },
      { metin: "Her node'da bir seçim yapıp en iyisini bulmaktan", ornek: "Parent ile child birlikte seçilemez, en uzun yol", git: "s-treedp" },
      { metin: "Sıralı olmasından (binary search tree)", git: "s-bst" },
    ],
  },

  graph: {
    soru: "Ne isteniyor?",
    ipucu: "Izgarada her hücre bir node, komşuluklar edge'dir.",
    secenekler: [
      { metin: "En kısa ya da en ucuz yol", git: "yol" },
      { metin: "Kaç ayrı grup var, ulaşılabiliyor mu?", ornek: "Ada sayma", git: "grup" },
      { metin: "Birbirini bekleyen işleri sıraya koymak", ornek: "Ders ön koşulları", git: "s-topo" },
      { metin: "Her yeri en ucuza bağlamak", git: "s-mst" },
      { metin: "Tek yönlü oklarda birbirine karşılıklı ulaşabilen gruplar", git: "s-scc" },
      { metin: "Kopunca graph'ı bölen bağlantı ya da nokta", ornek: "Yedeği olmayan kablo", git: "s-bridge" },
      { metin: "Her bağlantıdan tam bir kez geçmek", ornek: "Bütün biletleri kullanan rota", git: "s-euler" },
      { metin: "Izgarada yalnızca sağa ve aşağı gidiliyor", git: "s-grid" },
    ],
  },
  yol: {
    soru: "Adımların maliyeti nasıl?",
    secenekler: [
      { metin: "Hepsi eşit", ornek: "En az adım, en az aktarma", git: "s-bfs" },
      { metin: "Farklı ama negatif yok", git: "s-dijkstra" },
      { metin: "Negatif olabilir", git: "s-bellman" },
      { metin: "Hedef belli ve kalan mesafeyi tahmin edebiliyorum", ornek: "Haritada kuş uçuşu uzaklık", git: "s-astar" },
    ],
  },
  grup: {
    soru: "Bağlantılar baştan belli mi?",
    secenekler: [
      { metin: "Evet, hepsi elimde", git: "s-dfs" },
      { metin: "Hayır, yeni bağlantılar eklendikçe soruluyor", git: "s-union" },
    ],
  },

  aralik: {
    soru: "Aralıklarla ne yapıyorsun?",
    secenekler: [
      { metin: "Çakışanları birleştiriyorum ya da çakışma arıyorum", git: "s-interval" },
      { metin: "Aynı anda en fazla kaç tanesi sürüyor?", ornek: "Kaç toplantı odası gerekir?", git: "s-sweep" },
      { metin: "Aralıklar tek tek geliyor, her seferinde çakışma var mı?", ornek: "Rezervasyon takvimi", git: "s-ordered" },
      { metin: "Çakışmadan en çok kaçını seçebilirim?", git: "s-greedy" },
    ],
  },

  sayi: {
    soru: "Soru neyle ilgili?",
    secenekler: [
      { metin: "Bölünebilme, asal sayılar, mod, basamaklar", git: "s-number" },
      { metin: "Kaç farklı seçim ya da sıralama olduğu", ornek: "10 malzemeden 3'ü", git: "s-sayma" },
      { metin: "Bitler, açık ve kapalı seçenekler", git: "s-bit" },
      { metin: "Adım adım ilerleyerek kaç farklı yol olduğu ya da en az adım", git: "dp" },
      { metin: "Aynı işlemi tekrarlayınca döngüye girip girmediği", git: "s-fastslow" },
      { metin: "Tanımı kendisine dayanan bir hesap", ornek: "Fibonacci, üs alma", git: "s-recursion" },
    ],
  },

  tasarim: {
    soru: "Hangi işlem hızlı olmalı?",
    secenekler: [
      { metin: "Key ile bulmak ve en uzun süredir kullanılmayanı atmak", git: "s-lru" },
      { metin: "En küçüğü ya da en büyüğü hep elde tutmak", git: "s-heap" },
      { metin: "Ortancayı (median) hep elde tutmak", git: "s-median" },
      { metin: "Son ekleneni ya da ilk ekleneni almak", git: "s-stackqueue" },
      { metin: "Kelimenin başına göre bulmak", git: "s-trie" },
      { metin: "Eklerken ve silerken sıralı kalmak", git: "s-sirali" },
      { metin: "Elemanları istendikçe birer birer vermek", ornek: "next(), hasNext()", git: "s-iterator" },
      { metin: "Birden çok thread aynı anda kullanabilsin", ornek: "Dolunca bekleten queue", git: "s-concurrency" },
    ],
  },

  "s-binary": {
    baslik: "Binary search",
    neden: "Sıralı listede ortadaki elemana bakmak, kalanların yarısını eler. 1 milyon elemanda 20 adım yeter.",
    kontrol: "Aradığın değer yoksa kodun ne döndürüyor? Boş listede de dene.",
    konular: ["algo-binary-search"],
  },
  "s-cevap": {
    baslik: "Binary search on answer",
    neden: "Cevaplar \"hayır, hayır, evet, evet\" diye diziliyorsa ilk \"evet\"i binary search ile bulabilirsin.",
    kontrol: "Bir değer yetiyorsa daha büyükleri gerçekten hep yetiyor mu?",
    konular: ["pattern-binary-search-answer", "algo-binary-search"],
  },
  "s-hash": {
    baslik: "Hash table",
    neden: "\"Bunu daha önce gördüm mü, kaç kez gördüm?\" sorusunu ortalama O(1)'de cevaplar ve içteki döngüyü ortadan kaldırır.",
    kontrol: "Çift arıyorsan önce arayıp sonra mı ekliyorsun? Sıra ters olursa eleman kendisiyle eşleşir.",
    konular: ["ds-hashmap", "base-problem-solving"],
  },
  "s-window": {
    baslik: "Sliding window",
    neden: "Parçayı baştan hesaplamak yerine sağdan ekler, soldan çıkarırsın. Her eleman en fazla bir kez girer, bir kez çıkar: O(n).",
    kontrol: "Window'un boyu değişkense ve toplam soruluyorsa, negatif sayı olmamalı. Varsa prefix sum kullan.",
    konular: ["pattern-sliding-window", "pattern-prefix-sum"],
  },
  "s-prefix": {
    baslik: "Prefix sum",
    neden: "Baştan itibaren toplamları bir kez hesaplayınca her parçanın toplamı tek bir çıkarmadır. Toplamı k olan parçalar için yanına hash table eklenir.",
    kontrol: "Baştan başlayan parçalar için 0 toplamını tabloya koydun mu?",
    konular: ["pattern-prefix-sum", "ds-hashmap"],
  },
  "s-kadane": {
    baslik: "Tek boyutlu dynamic programming",
    neden: "Her elemanda tek bir karar var: önceki parçayı uzatmak mı, buradan yeni başlamak mı? Bu kurala Kadane's algorithm denir ve O(n)'dir.",
    kontrol: "Bütün sayılar negatifse ne döndürüyorsun? Cevap en büyük eleman olmalı, 0 değil.",
    konular: ["algo-dp-climbing-stairs"],
  },
  "s-pointers": {
    baslik: "Two pointers",
    neden: "Sıralı listede toplam küçükse soldakini, büyükse sağdakini ilerletirsin. Her adım bir elemanı eler: O(n) ve ek bellek yok.",
    kontrol: "Aynı değerden birden çok varsa aynı cevabı iki kez verme.",
    konular: ["pattern-two-pointers"],
  },
  "s-topk": {
    baslik: "Top K elements",
    neden: "k elemanlık bir heap, şimdiye kadarki en iyi k elemanı tutar. O(n log k), bütün listeyi sıralamaktan ucuzdur.",
    kontrol: "En büyük k eleman için min-heap gerekir; çıkarılacak olan en küçüğüdür.",
    konular: ["pattern-top-k-elements", "ds-heap"],
  },
  "s-select": {
    baslik: "Quickselect",
    neden: "Quick sort'un ayırma adımından sonra yalnızca k'ıncı elemanın olduğu tarafa gidersin. Ortalama O(n).",
    kontrol: "Pivotu rastgele seç; yoksa sıralı listede O(n²)'ye düşebilir.",
    konular: ["algo-quickselect", "pattern-top-k-elements"],
  },
  "s-median": {
    baslik: "Two heaps",
    neden: "Küçük yarıyı bir max-heap, büyük yarıyı bir min-heap tutar. Ortanca her an tepelerdedir.",
    kontrol: "Her eklemeden sonra iki yarının boyut farkı en fazla 1 mi?",
    konular: ["pattern-two-heaps", "ds-heap"],
  },
  "s-greedy": {
    baslik: "Greedy",
    neden: "Yerel olarak en iyi seçim bütünü de en iyi yapıyorsa tek geçiş yeter. Çoğu zaman iş, doğru ölçüte göre sıralamaktır.",
    kontrol: "Karşı örnek bulamamak kanıt değildir. Kuralının neden doğru olduğunu bir cümleyle söyleyebiliyor musun?",
    konular: ["pattern-greedy"],
  },
  "s-dp1": {
    baslik: "Tek boyutlu dynamic programming",
    neden: "Her adımın cevabı önceki birkaç adımdan kuruluyor. Cevapları saklayınca üstel süren hesap O(n)'e iner.",
    kontrol: "\"f(i) = …\" cümlesini kelimelerle tamamlayabiliyor musun? Tamamlayamıyorsan durumu henüz bulmadın.",
    konular: ["algo-dp-climbing-stairs"],
  },
  "s-knapsack": {
    baslik: "Knapsack",
    neden: "Her eşya için \"al\" ve \"bırak\" ihtimallerini kapasiteye göre bir tabloda karşılaştırırsın.",
    kontrol: "Kapasite milyarlarsa tablo sığmaz. Eşya sayısı azsa seçimleri doğrudan gezmeyi düşün.",
    konular: ["algo-dp-knapsack", "algo-dp-climbing-stairs"],
  },
  "s-coin": {
    baslik: "Coin change",
    neden: "Her tutarın cevabı, son parçayı çıkarınca kalan daha küçük tutardan gelir.",
    kontrol: "Yol sayıyorsan sıra önemli mi? Döngülerin sırası buna göre değişir.",
    konular: ["algo-dp-coin-change", "algo-dp-knapsack"],
  },
  "s-grid": {
    baslik: "Grid DP",
    neden: "Bir hücreye yalnızca üstten ve soldan gelinir. Satır satır doldurunca gereken her şey hazırdır.",
    kontrol: "Yukarı ya da sola da gidilebiliyorsa bu yöntem çalışmaz; en kısa yol algoritması gerekir.",
    konular: ["algo-dp-grid"],
  },
  "s-lis": {
    baslik: "Longest increasing subsequence",
    neden: "Her uzunluk için en küçük bitişi saklayıp yeni elemanın yerini binary search ile bulursun: O(n log n).",
    kontrol: "Eşit değerler seriye girebiliyor mu? Aranan sınır buna göre değişir.",
    konular: ["algo-dp-lis"],
  },
  "s-lcs": {
    baslik: "Longest common subsequence",
    neden: "İki dizinin baştan parçalarını karşılaştıran bir tablo, ortak kısmı da farkı da verir. Edit distance aynı tablonun bir çeşididir.",
    kontrol: "Ortak parçanın yan yana olması gerekiyor mu? Gerekiyorsa uyuşmayan hücre 0 olur.",
    konular: ["algo-dp-lcs"],
  },
  "s-backtracking": {
    baslik: "Backtracking",
    neden: "Bütün ihtimaller isteniyor ve n küçük. Seç, ilerle, geri al; işe yaramayacağı belli olan dalı hemen kes.",
    kontrol: "Her seçimden sonra geri alıyor musun? Sonuca yolun kopyasını mı ekliyorsun?",
    konular: ["pattern-backtracking", "base-recursion"],
  },
  "s-cyclic": {
    baslik: "Cyclic sort",
    neden: "Değerler 1 ile n arasındaysa her değerin yeri bellidir. Yerine koyunca yerinde olmayanlar eksik ya da tekrar edendir.",
    kontrol: "Listeyi değiştirmene izin var mı?",
    konular: ["pattern-cyclic-sort"],
  },
  "s-bit": {
    baslik: "Bit manipulation",
    neden: "XOR'da aynı sayılar birbirini götürür; tek kalan kendiliğinden ortaya çıkar. Açık ve kapalı seçenekler de tek bir sayıda saklanır.",
    kontrol: "Negatif sayı var mı? Sağa kaydırma dilden dile farklı davranır.",
    konular: ["pattern-bit-manipulation"],
  },
  "s-fenwick": {
    baslik: "Fenwick tree",
    neden: "Hem güncelleme hem baştan toplam O(log n). Kodu segment tree'den çok daha kısadır.",
    kontrol: "Index'ler 1'den mi başlıyor? Güncelleme 0'dan başlarsa hiç ilerlemez.",
    konular: ["ds-fenwick-tree", "ds-segment-tree"],
  },
  "s-segment": {
    baslik: "Segment tree",
    neden: "Aralıkları önceden birleştirir; en küçük, en büyük, toplam gibi birleştirilebilen her soruya O(log n)'de cevap verir.",
    kontrol: "Aralığın dışındaki parçalar için etkisiz değeri doğru seçtin mi? (En küçük için sonsuz, toplam için 0.)",
    konular: ["ds-segment-tree", "ds-fenwick-tree"],
  },
  "s-harf": {
    baslik: "Harf saymak",
    neden: "Sıra önemli değilse metnin yerine harflerin sayısı geçer. Sayım O(n)'dir.",
    kontrol: "Büyük ve küçük harf, boşluk ve Türkçe harfler nasıl sayılacak?",
    konular: ["base-string", "ds-hashmap"],
  },
  "s-palindrome": {
    baslik: "Two pointers ya da ortadan açılmak",
    neden: "Bütün metin palindrome mu diye bakmak için iki uçtan içe ilerle. En uzun palindrome parçayı bulmak için her ortadan dışa açıl.",
    kontrol: "Çift uzunluklu palindrome'ların ortası iki harfin arasıdır.",
    konular: ["base-string", "pattern-two-pointers"],
  },
  "s-kmp": {
    baslik: "KMP",
    neden: "Kelimenin kendi içindeki tekrarları önceden bilir, metinde hiç geri dönmez: O(n + m).",
    kontrol: "Gerçek projede önce dilin hazır aramasını dene; çoğu zaman yeter.",
    konular: ["algo-kmp"],
  },
  "s-trie": {
    baslik: "Trie",
    neden: "Aynı başlayan kelimeler aynı yolu paylaşır. Bir başlangıca ulaşmak yalnızca harf sayısı kadar adım sürer.",
    kontrol: "Yalnızca tam kelime aranıyorsa hash table daha basittir ve genellikle daha az bellek kullanır.",
    konular: ["ds-trie"],
  },
  "s-stack": {
    baslik: "Stack",
    neden: "En son açılan ilk kapanır. İç içe geçen her yapı bu sırayla çözülür.",
    kontrol: "Sonda stack boş mu? Kapanmamış parantez burada kalır.",
    konular: ["ds-stack"],
  },
  "s-fastslow": {
    baslik: "Fast & slow pointers",
    neden: "Biri iki kat hızlı giden iki pointer, cycle varsa mutlaka buluşur; yoksa yavaş olan ortada kalır. Ek bellek yok.",
    kontrol: "Hızlı pointer iki adım atmadan önce iki adımın da var olduğuna bakıyor musun?",
    konular: ["pattern-fast-slow", "ds-linked-list"],
  },
  "s-linked": {
    baslik: "Pointer'ları değiştirmek",
    neden: "Ekleme, çıkarma ve ters çevirme yalnızca birkaç bağlantının yönünü değiştirir.",
    kontrol: "Bir bağlantıyı koparmadan önce sonrakini sakladın mı? Baştaki node için sentinel işini kolaylaştırır.",
    konular: ["ds-linked-list", "ds-doubly-linked-list"],
  },
  "s-kmerge": {
    baslik: "Heap ile birleştirmek",
    neden: "Her listenin başı bir heap'te durur. En küçüğü alır, yerine aynı listeden sıradakini koyarsın. k liste ve toplam n eleman için O(n log k).",
    kontrol: "Biten listeler heap'e geri konmamalı.",
    konular: ["ds-heap", "algo-merge-sort"],
  },
  "s-treedfs": {
    baslik: "Recursion (DFS)",
    neden: "Her node, child'larının cevabını alıp kendi cevabını üretir. Klasör boyutu hesaplamakla aynı fikirdir.",
    kontrol: "Boş tree için ne döndürüyorsun?",
    konular: ["ds-binary-tree", "algo-tree-traversal", "base-recursion"],
  },
  "s-treebfs": {
    baslik: "Level order (BFS)",
    neden: "Queue, node'ları yakından uzağa sıralar. Her turun başındaki boyut, o seviyedeki node sayısıdır.",
    kontrol: "Seviyenin boyutunu döngüden önce sakla; queue sen gezerken büyür.",
    konular: ["algo-tree-traversal", "ds-queue"],
  },
  "s-bst": {
    baslik: "Binary search tree",
    neden: "Solda küçükler, sağda büyükler var. Dengeli bir tree'de her adım kalanların yarısını eler; inorder gezinti sıralı çıkar.",
    kontrol: "Tree dengeli mi? Değilse her işlem O(n)'e düşebilir.",
    konular: ["ds-tree", "algo-tree-traversal"],
  },
  "s-topo": {
    baslik: "Topological sort",
    neden: "Bekleyeni olmayan işten başlar, onu bitirince ona bağlı olanların beklemesini azaltırsın.",
    kontrol: "Sıraya giremeyen iş kaldıysa cycle vardır; geçerli bir sıra yoktur.",
    konular: ["algo-topological-sort"],
  },
  "s-mst": {
    baslik: "Minimum spanning tree",
    neden: "Bütün noktaları en düşük toplam maliyetle bağlar. Edge'ler bir liste hâlindeyse Kruskal, çok yoğun bir graph'ta Prim rahattır.",
    kontrol: "İki nokta arasındaki en kısa yol isteniyorsa bu doğru araç değildir.",
    konular: ["algo-kruskal", "algo-prim"],
  },
  "s-bfs": {
    baslik: "BFS",
    neden: "Önce 1 adım uzaktakileri, sonra 2 adım uzaktakileri gezer. Hedefe ilk vardığın an en kısa yoldur.",
    kontrol: "Node'u queue'ya koyarken mi işaretliyorsun? Çıkarırken işaretlersen aynı node defalarca girer.",
    konular: ["algo-graph-traversal", "ds-queue"],
  },
  "s-dfs": {
    baslik: "DFS ya da BFS ile gezmek",
    neden: "Gezilmemiş bir node'dan başla, ulaştığın herkesi işaretle: bir grup bitti. Kaç kez yeniden başladıysan o kadar grup vardır.",
    kontrol: "Izgara çok büyükse recursive DFS stack overflow verebilir; BFS ya da kendi stack'ini kullan.",
    konular: ["algo-graph-traversal", "ds-graph"],
  },
  "s-union": {
    baslik: "Union-Find",
    neden: "İki grubu birleştirmek ve \"aynı grupta mı?\" diye sormak neredeyse O(1)'dir.",
    kontrol: "Bağlantılar siliniyor mu? Union-Find ayıramaz, yalnızca birleştirir.",
    konular: ["ds-union-find"],
  },
  "s-dijkstra": {
    baslik: "Dijkstra",
    neden: "Her adımda en yakın node'u kesinleştirir. Heap ile O(E log V).",
    kontrol: "Negatif maliyet olmadığından emin ol. Tek bir tanesi bile sonucu bozabilir.",
    konular: ["algo-dijkstra", "ds-heap"],
  },
  "s-bellman": {
    baslik: "Bellman-Ford",
    neden: "Bütün edge'leri V − 1 tur gözden geçirir; negatif maliyette de doğru çalışır ve negative cycle'ı fark eder.",
    kontrol: "Bir tur daha yapınca mesafe hâlâ azalıyorsa negative cycle vardır, en kısa yol yoktur.",
    konular: ["algo-bellman-ford"],
  },
  "s-astar": {
    baslik: "A*",
    neden: "Dijkstra'ya hedefe kalan mesafenin tahminini ekler; aramayı hedefe doğru yönlendirir.",
    kontrol: "Tahmin gerçek mesafeyi hiç aşmamalı. Aşarsa yol en kısa olmayabilir.",
    konular: ["algo-astar", "algo-dijkstra"],
  },
  "s-interval": {
    baslik: "Merge intervals",
    neden: "Başlangıca göre sıralayınca çakışan aralıklar yan yana gelir; her aralığı yalnızca bir öncekiyle karşılaştırmak yeter.",
    kontrol: "Biri 10:00'da biterken diğeri 10:00'da başlıyorsa çakışma sayılıyor mu? Soruya bak.",
    konular: ["pattern-merge-intervals"],
  },
  "s-number": {
    baslik: "Number theory",
    neden: "GCD, sieve, mod ve hızlı üs alma bu soruların çoğuna yeter.",
    kontrol: "Çarpım kaç bit tutuyor? Mod almadan önce taşabilir.",
    konular: ["base-number-theory"],
  },
  "s-recursion": {
    baslik: "Recursion",
    neden: "Tanım kendisine dayanıyorsa kod da dayanabilir: en küçük durumu yaz, gerisini küçülterek çağır.",
    kontrol: "Aynı alt soru birden çok kez mi çözülüyor? Öyleyse cevapları sakla: dynamic programming.",
    konular: ["base-recursion", "algo-dp-climbing-stairs"],
  },
  "s-lru": {
    baslik: "LRU cache",
    neden: "Hash table bulmayı, doubly linked list kullanım sırasını üstlenir. İkisi birlikte her işlemi ortalama O(1) yapar.",
    kontrol: "Okumak da kullanmaktır: okunan kayıt listenin başına taşınmalı.",
    konular: ["ds-lru-cache", "ds-doubly-linked-list", "ds-hashmap"],
  },
  "s-heap": {
    baslik: "Heap",
    neden: "Tepedeki en küçüğü (ya da en büyüğü) görmek O(1), eklemek ve çıkarmak O(log n).",
    kontrol: "Ortadaki bir elemanı bulmak ya da silmek gerekiyor mu? Heap bunu hızlı yapamaz.",
    konular: ["ds-heap"],
  },
  "s-stackqueue": {
    baslik: "Stack ya da queue",
    neden: "Son giren ilk çıkıyorsa stack, ilk giren ilk çıkıyorsa queue. İkisi de O(1).",
    kontrol: "Queue'yu düz bir array'in başından silerek yazma; her silme O(n) olur.",
    konular: ["ds-stack", "ds-queue"],
  },
  "s-sirali": {
    baslik: "Dengeli bir arama yapısı",
    neden: "AVL tree ve skip list, ekleme ve silmeden sonra da sıralı kalır. İşlemler O(log n)'dir; skip list'te bu bir ortalamadır.",
    kontrol: "Dilinin hazırı var mı? Java'da TreeMap, C++'ta std::map, Rust'ta BTreeMap.",
    konular: ["ds-ordered-set", "ds-avl-tree", "ds-skip-list"],
  },
  "s-monostack": {
    baslik: "Monotonic stack",
    neden: "Cevabını bekleyen elemanlar stack'te sıralı durur. Yeni gelen, kendisinden küçük olan herkesin cevabıdır. Her eleman bir kez girer, bir kez çıkar: O(n).",
    kontrol: "Eşit elemanlar çıkarılacak mı? \"Daha büyük\" ile \"en az onun kadar\" farklı sonuç verir.",
    konular: ["pattern-monotonic-stack", "ds-stack"],
  },
  "s-monoqueue": {
    baslik: "Monotonic queue",
    neden: "Yeni gelen daha büyükse öncekilerin artık umudu yoktur, atılır. En büyük hep baştadır: toplam O(n).",
    kontrol: "Değerle birlikte index'i de saklıyor musun? Süresi dolanı ancak böyle anlarsın.",
    konular: ["pattern-monotonic-queue", "pattern-sliding-window"],
  },
  "s-bol": {
    baslik: "Divide and conquer",
    neden: "İki yarı birbirinden bağımsız çözülüyor ve O(n)'de birleşiyorsa toplam O(n log n) olur.",
    kontrol: "Cevap ortadaki çizgiyi aşabilir mi? Birleştirme adımı bu durumu da saymalı.",
    konular: ["pattern-divide-conquer", "algo-merge-sort"],
  },
  "s-intervaldp": {
    baslik: "Interval DP",
    neden: "İlk (ya da son) bölme noktasını seçince iki bağımsız parça kalır. Tablo kısa parçalardan uzunlara doğru dolar.",
    kontrol: "n birkaç yüzü geçiyor mu? O(n³) yetişmeyebilir.",
    konular: ["algo-dp-interval", "algo-dp-lcs"],
  },
  "s-bitmask": {
    baslik: "Bitmask DP",
    neden: "Önemli olan kimin hangi sırayla değil, hangilerinin kullanıldığıdır. Bu bilgi tek bir sayının bitlerine sığar: n! yerine 2ⁿ durum.",
    kontrol: "n gerçekten 20 civarında mı? 25'te bellek dolmaya başlar.",
    konular: ["algo-dp-bitmask", "pattern-bit-manipulation"],
  },
  "s-treedp": {
    baslik: "Tree DP",
    neden: "Her node, parent'ının bilmek isteyeceği birkaç değeri döndürür: örneğin \"seçilirse en iyi\" ve \"seçilmezse en iyi\". Tek gezintide O(n).",
    kontrol: "Döndürdüğün değer ile not ettiğin en iyi sonuç aynı şey mi? Çoğu zaman değildir.",
    konular: ["algo-dp-tree", "algo-tree-traversal"],
  },
  "s-sweep": {
    baslik: "Sweep line",
    neden: "Sonuç yalnızca bir aralık başlarken ya da biterken değişir. Başlangıca +, bitişe − yazıp soldan sağa toplamak yeter.",
    kontrol: "Bitiş anı aralığa dahil mi? Aynı andaki olayların sırası buna bağlıdır.",
    konular: ["pattern-sweep-line", "pattern-merge-intervals", "pattern-prefix-sum"],
  },
  "s-ordered": {
    baslik: "Ordered set",
    neden: "Çakışma yalnızca bir önceki ya da bir sonraki aralıkla olabilir. Sıralı kalan bir yapı ikisini de O(log n)'de bulur.",
    kontrol: "Bütün aralıklar baştan elinde mi? Öyleyse bir kez sıralamak daha basittir.",
    konular: ["ds-ordered-set", "pattern-merge-intervals"],
  },
  "s-sayma": {
    baslik: "Combinatorics",
    neden: "Sıra önemli mi, tekrar var mı? Bu iki cevap doğru formülü seçer; saymak için ihtimalleri gezmek gerekmez.",
    kontrol: "Küçük bir örneği elle listele. Formül aynı sayıyı veriyor mu?",
    konular: ["base-combinatorics", "base-number-theory"],
  },
  "s-iterator": {
    baslik: "Iterator",
    neden: "Kaldığın yeri kendi stack'inde tutarsan her çağrıda tek eleman verir, istediğin yerde durabilirsin.",
    kontrol: "Hepsini baştan bir listeye mi dolduruyorsun? O zaman yarıda durmanın faydası kalmaz.",
    konular: ["pattern-iterator", "ds-stack", "algo-tree-traversal"],
  },
  "s-minimax": {
    baslik: "Minimax",
    neden: "Her hamlede rakibin en iyi cevabını varsayarsın: sıra sendeyken en büyük, ondayken en küçük sonuç seçilir.",
    kontrol: "Aynı durum birçok yoldan geliyor mu? Öyleyse sonuçları sakla.",
    konular: ["algo-minimax", "pattern-backtracking", "algo-dp-interval"],
  },
  "s-geometri": {
    baslik: "Geometry",
    neden: "Üç noktanın sola mı sağa mı döndüğünü söyleyen cross product; kesişme, çit ve alan sorularının çoğuna yeter.",
    kontrol: "Bölme ya da karekök kullanıyor musun? Tam sayılarla kalırsan sonuç kesin olur.",
    konular: ["base-geometry"],
  },
  "s-rastgele": {
    baslik: "Reservoir sampling ya da Fisher-Yates",
    neden: "Uzunluğu bilinmeyen akıştan seçmek için reservoir sampling, eldeki listeyi karıştırmak için Fisher-Yates. İkisi de tek geçiştir.",
    kontrol: "Küçük bir listede binlerce kez dene. Her sonuç yaklaşık eşit sıklıkta çıkıyor mu?",
    konular: ["algo-reservoir-sampling"],
  },
  "s-ortada": {
    baslik: "Meet in the middle",
    neden: "Listeyi ikiye böler, iki yarının bütün toplamlarını ayrı çıkarır ve birleştirirsin: 2⁴⁰ yerine yaklaşık 2 · 2²⁰.",
    kontrol: "Sayılar ve hedef küçük mü? Öyleyse knapsack tablosu daha hızlıdır.",
    konular: ["pattern-meet-in-the-middle", "algo-dp-knapsack"],
  },
  "s-suffix": {
    baslik: "Suffix array",
    neden: "Metnin bütün sonları bir kez sıralanır. Sonra her kelime binary search ile O(m log n)'de bulunur.",
    kontrol: "Metin gerçekten değişmiyor mu? Değişirse yeniden kurmak gerekir.",
    konular: ["ds-suffix-array", "algo-kmp"],
  },
  "s-rolling": {
    baslik: "Rolling hash",
    neden: "Parçanın hash'i bir harf kayınca O(1)'de güncellenir. En uzun parçanın boyu binary search ile bulunur.",
    kontrol: "Hash tutunca harfleri de karşılaştırıyor musun? Farklı iki parça aynı sayıyı verebilir.",
    konular: ["algo-rolling-hash", "ds-suffix-array"],
  },
  "s-scc": {
    baslik: "Strongly connected components",
    neden: "Karşılıklı ulaşılabilen node'lar tek bir nokta sayılınca geriye cycle'ı olmayan küçük bir graph kalır. İki DFS yeter.",
    kontrol: "Graph yönlü mü? Yönsüzse sıradan DFS ya da Union-Find yeter.",
    konular: ["algo-scc", "algo-topological-sort"],
  },
  "s-bridge": {
    baslik: "Bridges & articulation points",
    neden: "Bir bağlantı hiçbir cycle'ın parçası değilse yedeği yoktur. Tek DFS hepsini bulur.",
    kontrol: "İki nokta arasında birden çok bağlantı olabilir mi? Geldiğin edge'i numarasıyla atla.",
    konular: ["algo-bridges"],
  },
  "s-euler": {
    baslik: "Eulerian path & circuit",
    neden: "Var olup olmadığı giriş ve çıkış sayılarından anlaşılır; rota tek gezintide kurulur.",
    kontrol: "Her bağlantıdan mı, her noktadan mı bir kez geçilecek? Noktaysa bu yöntem çalışmaz.",
    konular: ["algo-eulerian-circuit"],
  },
  "s-concurrency": {
    baslik: "Concurrency",
    neden: "Bakmak ve yazmak aynı lock'un içinde olur; beklemek için condition variable kullanılır.",
    kontrol: "Uyanan thread koşula yeniden bakıyor mu? if değil, while gerekir.",
    konular: ["pattern-concurrency", "ds-queue"],
  },
};

export function sonucMu(node: Soru | Sonuc): node is Sonuc {
  return "konular" in node;
}

/** The answers given so far, as option numbers, kept in the page address (#1-0-2). */
export function adresYaz(cevaplar: number[]): string {
  return cevaplar.length ? `#${cevaplar.join("-")}` : "";
}

export function adresCoz(hash: string): number[] {
  return /^#\d+(-\d+)*$/.test(hash) ? hash.slice(1).split("-").map(Number) : [];
}

/** Follows the answers from the first question; stops at the first one that does not exist. */
export function adimlar(cevaplar: number[]): { verilen: { id: string; cevap: number }[]; simdi: string } {
  const verilen: { id: string; cevap: number }[] = [];
  let simdi = ILK;
  for (const cevap of cevaplar) {
    const node = REHBER[simdi];
    if (sonucMu(node) || !node.secenekler[cevap]) break;
    verilen.push({ id: simdi, cevap });
    simdi = node.secenekler[cevap].git;
  }
  return { verilen, simdi };
}
