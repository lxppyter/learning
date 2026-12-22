# Topological sort

Birbirine bağımlı işleri, her iş kendinden önce gelmesi gerekenlerden **sonra** gelecek şekilde sıralamak. Directed ve acyclic bir [graph](/topics/ds-graph/) ister; cycle varsa bunu da bulur. O(V + E).

## Senaryo

Yasemin bir projenin derleme betiğini yazıyor. Beş parça var ve bazıları diğerlerini bekliyor:

- `uygulama`, `arayuz` ve `api`'yi bekler.
- `arayuz`, `tasarim`'ı bekler.
- `api`, `veri`'yi bekler.

Sırayı elle yazmış: tasarim, veri, arayuz, api, uygulama. Proje 60 parçaya çıkınca elle yazılan sıra sürekli bozulmaya başlıyor. Üstelik geçen hafta biri `veri`'yi `uygulama`'ya bağımlı yapmış ve derleme hiç bitmemiş: herkes birbirini bekliyormuş.

Yasemin'in hem sırayı otomatik bulması hem de böyle bir node'u **baştan** yakalaması gerekiyor.

## Fikir: bekleyeni olmayanla başla

Her işin kaç şeyi beklediğini say. Bu sayıya in-degree (giriş derecesi) denir.

1. Sayısı 0 olanları sıraya al; onları durduran bir şey yok.
2. Bir işi bitir. Onu bekleyenlerin sayısını bir azalt.
3. Sayısı 0'a düşen yeni işleri sıraya ekle.

Bu yönteme Kahn algoritması denir.

| Adım | Biten | Sayıları düşenler | Sırada bekleyen |
|---|---|---|---|
| Başta | | | tasarim, veri |
| 1 | tasarim | arayuz 1 → 0 | veri, arayuz |
| 2 | veri | api 1 → 0 | arayuz, api |
| 3 | arayuz | uygulama 2 → 1 | api |
| 4 | api | uygulama 1 → 0 | uygulama |
| 5 | uygulama | | |

## Cycle nasıl anlaşılır?

Bir cycle'daki işler birbirini bekler; hiçbirinin sayısı 0'a inmez ve sıraya giremezler. Sonuçta **biten iş sayısı toplamdan azsa** cycle vardır. Geriye kalan işler, cycle'ın içindekiler ve onları bekleyenlerdir. Birbirini bekleyenleri grup grup ayırmak için [strongly connected components](/topics/algo-scc/) kullanılır.

## Aynı anda neler yapılabilir?

Sırada aynı anda bekleyen işler birbirine bağımlı değildir; paralel yapılabilirler. Sırayı tek tek değil **dalga dalga** boşaltırsak derleme planı çıkar:

| Dalga | İşler |
|---|---|
| 1 | tasarim, veri |
| 2 | arayuz, api |
| 3 | uygulama |

Sınırsız işçi olsa bile en az 3 dalga gerekir. Bu sayı, en uzun dependency zincirinin boyudur.

## DFS ile de olur

[DFS](/topics/algo-graph-traversal/) ile gez, bir node'un bekledikleri bittikten **sonra** onu listeye yaz. Sonuç doğrudan doğru sıradır. Cycle'ı yakalamak için üç durum tutmak gerekir: görülmedi, üzerinde çalışılıyor, bitti. Üzerinde çalışılan bir node'a tekrar rastlarsan cycle vardır.

## Sıra tek değildir

`tasarim, veri, arayuz, api, uygulama` kadar `veri, api, tasarim, arayuz, uygulama` da doğrudur. Testlerde belirli bir sırayı değil, **kuralın sağlandığını** kontrol et: her dependency, kendisini bekleyenden önce mi?

## Nerede kullanılır

- Paket yöneticileri ve derleme araçları: make, npm, cargo.
- Veritabanı migration'larının uygulanma sırası.
- Hesap tablolarında hücrelerin hesaplanma sırası.
- Ders ön koşulları, proje planlama, iş akışı araçları (CI adımları, Airflow).

## Artıları

- O(V + E): her işe ve her dependency'ye bir kez bakar.
- Cycle'ı bedavaya bulur.
- Paralel çalışabilecek işleri gösterir.

## Eksileri

- Yalnızca acyclic directed graph'ta (DAG) çalışır.
- Sonuç tek olmadığı için iki çalıştırmada farklı sıra çıkabilir.
- İşlerin süresini hesaba katmaz.

## Tuzaklar

- Okun yönünü karıştırmak. "a, b'yi bekler" ise edge **b → a** yönündedir: b bitince a'nın sayısı düşer.
- Sonucun uzunluğunu kontrol etmemek. Cycle varken eksik bir liste döner ve işler sessizce atlanır.
- Aynı dependency'yi iki kez saymak. Sayı 2 olur; düşürme de iki kez yapılmıyorsa iş hiç başlamaz.
- Hiç dependency'si olmayan işleri listeye eklemeyi unutmak.

## Kendini sına

### A→B, A→C, B→D, C→D edge'leri için kaç geçerli sıra vardır?

A ilk, D son olmak zorunda. B ve C aralarında yer değiştirebilir: **2** sıra.

### Bir dersler listesinde 7 dersten 5'i sıralanabildi. Ne anlama gelir?

Kalan 2 ders bir cycle'ın parçası ya da cycle'daki bir dersi bekliyor. 2 ders kaldığı için ya ikisi birbirinin ön koşuludur ya da biri kendi kendisinin ön koşulu yazılmıştır ve diğeri onu bekliyordur.

### Her zaman aynı sırayı elde etmek istiyorsan ne yaparsın?

Bekleyenleri queue yerine [min-heap](/topics/ds-heap/)'te tutarım; aynı anda hazır olan işlerden adı (ya da numarası) en küçük olan önce çıkar. Süre O((V + E) log V)'ye çıkar, ama sonuç tekrarlanabilir olur.
