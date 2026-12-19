# Prefix sum

Array'in başından her noktaya kadarki toplamları bir kez hesaplayıp saklamak. Ondan sonra herhangi bir aralığın toplamı tek bir çıkarma işlemidir: O(1).

## Senaryo

Merve bir otoparkın gelir raporlarını hazırlıyor. Yöneticiler sürekli farklı aralıklar soruyor: "3–9 Mayıs kaç lira?", "bütün haziran?", "son 45 gün?". Her soru için ilgili günleri baştan topluyor; uzun aralıklarda ve çok sayıda soruda rapor yavaşlıyor.

Arabanın kilometre sayacı geliyor aklına. "Ankara ile Konya arası kaç km?" sorusuna cevap vermek için yolu tekrar ölçmezsin. Varıştaki sayaçtan kalkıştaki sayacı **çıkarırsın**. Merve'ye gereken, gelir için bir sayaç.

## Sayaç array'i

`prefix[i]` = ilk i elemanın toplamı. Başına 0 koyarız; hiç eleman almamanın toplamı.

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 3 | 1 | 4 | 1 | 5 | |
| prefix[i] | 0 | 3 | 4 | 8 | 9 | 14 |

l'den r'ye kadar (r hariç) toplam:

**prefix[r] − prefix[l]**

Index 1, 2 ve 3'ün toplamı (1 + 4 + 1): prefix[4] − prefix[1] = 9 − 3 = **6**.

Hazırlık O(n), her soru O(1). 100.000 gün ve 100.000 soru, en kötü 10 milyar toplama yerine 200 bin işlem.

## Hash table ile: toplamı k olan kaç parça var?

Parça l..r'nin toplamı k ise `prefix[r] − prefix[l] = k`, yani `prefix[l] = prefix[r] − k`. Array'i gezerken "daha önce değeri **şu anki − k** olan kaç prefix gördüm?" diye sormak yeterlidir. Sayıları bir [hash table](/topics/ds-hashmap/)'da tutarız.

`[1, 2, 3, −3, 3]`, k = 3:

| Eleman | prefix | Aranan (prefix − 3) | Kaç kez görüldü | Toplam |
|---|---|---|---|---|
| başta | 0 | | | 0 |
| 1 | 1 | −2 | 0 | 0 |
| 2 | 3 | 0 | 1 | 1 |
| 3 | 6 | 3 | 1 | 2 |
| −3 | 3 | 0 | 1 | 3 |
| 3 | 6 | 3 | 2 | 5 |

Cevap **5**: [1, 2], [3], [1, 2, 3, −3], sondaki [3] ve [3, −3, 3]. Negatif sayılarla da çalışır; [sliding window](/topics/pattern-sliding-window/) burada işe yaramazdı.

## Tersi: difference array

Bu kez çok sayıda **aralık güncellemesi** var, sonunda bir kez okunacak: "3–7. günlere 50 lira ekle" gibi binlerce işlem.

Her güne tek tek eklemek yerine yalnızca iki noktaya dokun: başlangıca **+50**, bitişin bir sonrasına **−50**. En sonda prefix toplamını alınca gerçek değerler ortaya çıkar. Her güncelleme O(1).

## İki boyutta

Resim ve tabloda dikdörtgen toplamı aynı fikirle O(1)'dir. `P[r][c]`, sol üst köşeden oraya kadarki toplam olsun:

toplam = P[alt][sağ] − P[üst][sağ] − P[alt][sol] + P[üst][sol]

Sol üst parça iki kez çıkarıldığı için bir kez geri eklenir.

## Hangisi?

| Durum | Yapı |
|---|---|
| Veri değişmiyor, çok soru var | prefix sum |
| Çok aralık güncellemesi, sonda tek okuma | difference array |
| Güncelleme ve soru karışık geliyor | [Fenwick tree](/topics/ds-fenwick-tree/) |
| En küçük ya da en büyük soruluyor | [segment tree](/topics/ds-segment-tree/) |

## Nerede kullanılır

- Raporlarda tarih aralığı toplamları.
- Görüntü işlemede hızlı bulanıklaştırma ve yüz bulma (integral image).
- Rezervasyon sistemlerinde doluluk: difference array.
- Ağırlıklı rastgele seçim: prefix toplamı üzerinde [binary search](/topics/algo-binary-search/).

## Artıları

- Aralık toplamı O(1).
- Bir döngüyle kurulur, iki satır koddur.
- Negatif sayılarda da çalışır.

## Eksileri

- Tek bir eleman değişirse ondan sonraki bütün toplamlar bozulur: O(n).
- O(n) ek bellek.
- Yalnızca geri alınabilen işlemlerle çalışır: toplam, XOR. En büyük değer geri alınamaz.

## Tuzaklar

- Baştaki 0'ı koymamak. 0'dan başlayan aralıklar için özel durum yazmak gerekir ve genellikle orada hata yapılır.
- Hash table'a başlangıçta `{0: 1}` koymayı unutmak. Array'in başından başlayan parçalar sayılmaz.
- Önce ekleyip sonra aramak. k = 0 iken boş parça sayılır; önce ara, sonra ekle.
- Toplamın taşması. 32 bit tam sayılarda büyük dizilerin toplamı sınırı aşar.

## Kendini sına

### `[2, 4, 6, 8]` için prefix array'ini yaz ve index 1–3'ün (3 dahil) toplamını bul.

prefix = [0, 2, 6, 12, 20]. Toplam = prefix[4] − prefix[1] = 20 − 2 = **18**.

### "Kendisi hariç bütün elemanların çarpımı" sorusunu bölme kullanmadan nasıl çözersin?

Soldan çarpım ve sağdan çarpım dizileri hazırlarım. i için cevap: solundakilerin çarpımı × sağındakilerin çarpımı. İki geçiş, O(n). Bölme kullanılsaydı array'deki tek bir 0 hesabı bozardı.

### Bir array'de 0 ve 1 sayısı eşit olan en uzun parçayı nasıl bulursun?

0'ları −1 say. Soru "toplamı 0 olan en uzun parça"ya dönüşür: aynı prefix değerinin görüldüğü ilk yer ile şu anki yer arasındaki en büyük mesafe. Her prefix değerinin **ilk** görüldüğü yeri hash table'da tutarım.
