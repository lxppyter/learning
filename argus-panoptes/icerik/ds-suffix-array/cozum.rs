// Suffix'lerin başlangıç yerleri, alfabetik sırada. O(n log² n)
fn suffix_array(text: &str) -> Vec<usize> {
    let n = text.len();
    let mut order: Vec<usize> = (0..n).collect();
    let mut rank: Vec<i64> = text.bytes().map(|b| b as i64).collect();
    let mut k = 1;
    loop {
        // İlk 2k harfin özeti: kendi numarası, k ilerinin numarası (metin bittiyse -1)
        let key = |i: usize| (rank[i], rank.get(i + k).copied().unwrap_or(-1));
        order.sort_unstable_by_key(|&i| key(i));
        let mut next = vec![0; n];
        for pair in order.windows(2) {
            next[pair[1]] = next[pair[0]] + (key(pair[0]) < key(pair[1])) as i64;
        }
        rank = next;
        if n == 0 || rank[order[n - 1]] == n as i64 - 1 {
            return order; // bütün numaralar farklı
        }
        k *= 2;
    }
}

// lcp[i]: sıradaki i'nci suffix ile bir öncekinin ortak başı. O(n)
fn lcp_array(text: &str, order: &[usize]) -> Vec<usize> {
    let text = text.as_bytes();
    let mut rank = vec![0; text.len()];
    for (i, &start) in order.iter().enumerate() {
        rank[start] = i;
    }
    let mut lcp = vec![0; text.len()];
    let mut same = 0;
    for i in 0..text.len() {
        if rank[i] == 0 {
            same = 0;
            continue;
        }
        let before = order[rank[i] - 1];
        while i.max(before) + same < text.len() && text[i + same] == text[before + same] {
            same += 1;
        }
        lcp[rank[i]] = same;
        same = same.saturating_sub(1); // bir sonraki suffix en az bu kadar ortak
    }
    lcp
}

// word metinde kaç kez geçiyor? O(m log n)
fn count(text: &str, order: &[usize], word: &str) -> usize {
    let head = |start: usize| &text[start..text.len().min(start + word.len())];
    let from = order.partition_point(|&s| head(s) < word);
    let to = order.partition_point(|&s| head(s) <= word);
    to - from
}

// En az iki kez geçen en uzun parça
fn longest_repeat(text: &str) -> &str {
    let order = suffix_array(text);
    let mut best = "";
    for (i, same) in lcp_array(text, &order).into_iter().enumerate() {
        if same > best.len() {
            best = &text[order[i]..order[i] + same];
        }
    }
    best
}

// --- deneme ---
fn main() {
    let order = suffix_array("banana");
    assert_eq!(order, [5, 3, 1, 0, 4, 2]);
    assert_eq!(lcp_array("banana", &order), [0, 1, 3, 0, 0, 2]);
    assert_eq!(count("banana", &order, "ana"), 2);
    assert_eq!(count("banana", &order, "nan"), 1);
    assert_eq!(count("banana", &order, "x"), 0);
    assert_eq!(longest_repeat("banana"), "ana");
    assert_eq!(longest_repeat("abc"), "");
    assert_eq!(longest_repeat(""), "");

    let text: String = (0..400).map(|i| if i * i * 7 % 13 % 2 == 0 { 'a' } else { 'b' }).collect();
    let mut slow: Vec<usize> = (0..text.len()).collect();
    slow.sort_by_key(|&i| &text[i..]);
    assert_eq!(suffix_array(&text), slow); // doğrudan sıralamayla aynı
    println!("tamam");
}
