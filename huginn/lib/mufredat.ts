// Huginn's curriculum: nine stages in learning order, every lesson with its level and
// sources. The sidebar, the roadmap and the level badges are built from this list.
// A lesson is written when app/(dersler)/<stage>/<lesson>/page.mdx exists; the build fails
// (kontrolEt) if a page exists that this list does not know.

export type Seviye = "junior" | "mid" | "senior";

export type KaynakKodu = "SDP" | "ASD" | "BBG" | "MIT" | "SRE" | "DYN" | "EDU" | "SDH" | "BBK" | "CNP" | "CFL" | "BOZ";

export type Ders = { slug: string; baslik: string; seviye: Seviye; kaynaklar: KaynakKodu[] };

export type Asama = { slug: string; baslik: string; ozet: string; dersler: Ders[] };

export const KAYNAKLAR: Record<KaynakKodu, { ad: string; adres: string }> = {
  SDP: { ad: "System Design Primer", adres: "https://github.com/donnemartin/system-design-primer" },
  ASD: { ad: "Awesome System Design Resources", adres: "https://github.com/ashishps1/awesome-system-design-resources" },
  BBG: { ad: "ByteByteGo System Design 101", adres: "https://github.com/ByteByteGoHq/system-design-101" },
  MIT: { ad: "MIT 6.5840 Distributed Systems", adres: "https://pdos.csail.mit.edu/6.824/" },
  SRE: { ad: "Google SRE kitapları", adres: "https://sre.google/books/" },
  DYN: { ad: "Dynamo: Amazon's Highly Available Key-value Store", adres: "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf" },
  EDU: { ad: "Grokking the System Design Interview", adres: "https://www.educative.io/courses/grokking-the-system-design-interview" },
  SDH: { ad: "System Design Handbook", adres: "https://www.systemdesignhandbook.com/system-design-interview-handbook/" },
  BBK: { ad: "ByteByteGo System Design Interview", adres: "https://bytebytego.com/courses/system-design-interview/hotel-reservation-system" },
  CNP: { ad: "CompTIA Network+ Study Guide", adres: "https://www.howtonetwork.com/comptia-network-study-guide-free/" },
  CFL: { ad: "Cloudflare Learning Center", adres: "https://www.cloudflare.com/learning/" },
  BOZ: { ad: "Fundamentals of Database Administration", adres: "https://www.youtube.com/playlist?list=PLDYqU5RH_aX1hdZ32WfXklJlkh-H74juv" },
};

// d(): one lesson. Most lessons take their stage's level; problems set their own.
function d(slug: string, baslik: string, seviye: Seviye, ...kaynaklar: KaynakKodu[]): Ders {
  return { slug, baslik, seviye, kaynaklar };
}

const J = "junior";
const M = "mid";
const S = "senior";

export const ASAMALAR: Asama[] = [
  {
    slug: "temeller",
    baslik: "Temeller",
    ozet: "Sistem tasarımının dili: performans, ölçek, gecikme ve kabaca hesap.",
    dersler: [
      d("sistem-tasarimi-nedir", "Sistem tasarımı nedir?", J, "SDP", "SDH"),
      d("performans-ve-olcek", "Performans ve ölçeklenebilirlik", J, "SDP"),
      d("gecikme-ve-throughput", "Gecikme, throughput ve bant genişliği", J, "SDP", "ASD"),
      d("gecikme-sayilari", "Gecikme sayıları ve 2'nin kuvvetleri", J, "SDP", "BBG"),
      d("kabaca-hesap", "Kabaca hesap: QPS, depolama, bant genişliği", J, "SDP", "BBK", "EDU"),
      d("erisilebilirlik-ve-spof", "Erişilebilirlik, güvenilirlik ve tek hata noktası", J, "ASD", "EDU"),
    ],
  },
  {
    slug: "ag-ve-api",
    baslik: "Ağ ve API",
    ozet: "İsteğin yolculuğu: DNS, HTTP ve TLS, API stilleri, iyi API tasarımı ve özel ağlar.",
    dersler: [
      d("osi-ve-ip", "OSI modeli ve IP adresleri", J, "ASD", "BBG", "CNP"),
      d("dns", "DNS", J, "SDP", "BBG", "CFL"),
      d("tcp-ve-udp", "TCP ve UDP", J, "SDP", "ASD"),
      d("http-ve-tls", "HTTP, HTTPS ve TLS", J, "SDP", "BBG"),
      d("proxy-ve-reverse-proxy", "Proxy ve reverse proxy", J, "SDP", "ASD"),
      d("rest-rpc-graphql", "REST, RPC ve GraphQL", J, "SDP", "BBG"),
      d("gercek-zamanli-iletisim", "Polling, SSE, WebSocket ve webhook", J, "ASD", "BBG", "CFL"),
      d("api-tasarimi", "API tasarımı: idempotency, sayfalama, sürümleme", J, "ASD", "BBG"),
      d("guvenlik-duvari-ve-ozel-aglar", "Güvenlik duvarı, VPN ve özel ağlar", J, "CNP", "CFL"),
    ],
  },
  {
    slug: "buyume",
    baslik: "Büyümenin ilk adımları",
    ozet: "Tek sunucudan milyonlarca kullanıcıya: ölçekleme, load balancer, cache, CDN.",
    dersler: [
      d("dikey-ve-yatay-olcekleme", "Dikey ve yatay ölçekleme", J, "SDP", "ASD"),
      d("load-balancer", "Load balancer", J, "SDP", "BBG"),
      d("load-balancer-ve-reverse-proxy", "Load balancer ile reverse proxy farkı", J, "SDP"),
      d("cache-katmanlari", "Cache katmanları", J, "SDP"),
      d("cache-stratejileri", "Cache stratejileri", J, "SDP", "BBG"),
      d("eviction-ve-invalidation", "Eviction, invalidation ve thundering herd", J, "ASD", "BBG"),
      d("cdn", "CDN: push ve pull", J, "SDP", "CFL"),
      d("milyonlarca-kullaniciya", "Sıfırdan milyonlarca kullanıcıya", J, "BBK", "SDP"),
    ],
  },
  {
    slug: "veri-katmani",
    baslik: "Veri katmanı",
    ozet: "Veriyi saklamak, indekslemek, çoğaltmak ve bölmek; doğru veritabanını seçmek.",
    dersler: [
      d("acid-ve-izolasyon", "ACID, işlemler ve izolasyon seviyeleri", M, "ASD", "BBG"),
      d("indeks-btree-lsm", "İndeks, B-Tree ve LSM-Tree", M, "ASD", "BBG"),
      d("replikasyon", "Replikasyon", M, "SDP", "BBG"),
      d("federation-ve-denormalization", "Federation ve denormalization", M, "SDP"),
      d("partitioning-ve-sharding", "Partitioning ve sharding", M, "SDP", "ASD", "BBG"),
      d("consistent-hashing", "Consistent hashing", M, "ASD", "BBK", "BBG"),
      d("nosql-turleri", "NoSQL türleri", M, "SDP"),
      d("sql-mi-nosql-mi", "SQL mi NoSQL mi?", M, "SDP", "ASD"),
      d("bloom-filter", "Bloom filter", M, "ASD"),
      d("nesne-depolama", "Nesne depolama ve erasure coding", M, "EDU", "BBG"),
    ],
  },
  {
    slug: "asenkron-ve-mimari",
    baslik: "Asenkronluk ve mimari",
    ozet: "Kuyruklar, olaylar, servisler, dayanıklılık ve güvenlik.",
    dersler: [
      d("kuyruklar-ve-back-pressure", "Message queue, task queue ve back pressure", M, "SDP"),
      d("pub-sub", "Pub/sub ve message broker", M, "ASD", "EDU"),
      d("teslim-garantileri", "Teslim garantileri", M, "BBG"),
      d("cdc-ve-event-sourcing", "Change data capture ve event sourcing", M, "ASD", "BBG"),
      d("batch-ve-stream", "Batch ve stream işleme", M, "ASD"),
      d("uygulama-katmani", "Monolit, microservices, serverless, event-driven", M, "SDP", "ASD"),
      d("api-gateway-ve-service-discovery", "API gateway ve service discovery", M, "SDP", "ASD"),
      d("dayaniklilik-kaliplari", "Timeout, retry ve circuit breaker", M, "ASD", "BBG"),
      d("orchestration-ve-saga", "Orchestration, choreography ve saga", M, "BBG"),
      d("kimlik-ve-yetki", "Kimlik doğrulama ve yetkilendirme", M, "SDP", "BBG"),
      d("sifreleme-ve-parolalar", "Şifreleme, parola saklama ve TLS el sıkışması", M, "BBG"),
      d("ddos-ve-api-guvenligi", "DDoS, botlar ve API güvenliği", M, "CFL"),
      d("buyuk-takaslar", "Büyük takaslar", M, "ASD", "BBG"),
    ],
  },
  {
    slug: "tasarim-yontemi",
    baslik: "Tasarım yöntemi ve ilk problemler",
    ozet: "Her tasarım sorusunda kullanılacak yedi adımlı yöntem ve onu uygulayan ilk dört problem.",
    dersler: [
      d("yontem", "Tasarım yöntemi", J, "SDP", "BBK", "SDH"),
      d("url-kisaltici", "URL kısaltıcı ve Pastebin", J, "SDP", "ASD", "EDU"),
      d("benzersiz-id", "Benzersiz ID üretici", J, "BBK", "EDU"),
      d("rate-limiter", "Rate limiter", M, "BBK", "EDU", "ASD", "CFL"),
      d("en-cok-istenenler", "Bir zaman aralığında en çok istenen k öğe", M, "SDP"),
    ],
  },
  {
    slug: "orta-problemler",
    baslik: "Orta problemler",
    ozet: "Yapı taşlarını bir araya getiren gerçek sistemler.",
    dersler: [
      d("bildirim-sistemi", "Bildirim sistemi", M, "BBK", "ASD"),
      d("news-feed", "News feed ve timeline", M, "SDP", "BBK", "EDU"),
      d("sohbet", "Sohbet uygulaması", M, "BBK", "ASD", "EDU"),
      d("web-crawler", "Web crawler", M, "SDP", "BBK", "EDU"),
      d("otomatik-tamamlama", "Otomatik tamamlama", M, "BBK", "EDU", "ASD"),
      d("video-platformu", "Video platformu", M, "BBK", "EDU", "ASD"),
      d("dosya-senkronu", "Dosya senkronu", M, "BBK", "SDP"),
      d("otel-rezervasyonu", "Otel rezervasyonu", M, "BBK"),
      d("dagitik-cache", "Dağıtık cache", M, "EDU", "ASD"),
      d("metrik-ve-alarm", "Metrik toplama ve alarm", M, "BBK", "EDU"),
      d("odeme-sistemi", "Ödeme sistemi", M, "BBK", "BBG", "ASD"),
      d("liderlik-tablosu", "Gerçek zamanlı liderlik tablosu", M, "BBK"),
    ],
  },
  {
    slug: "dagitik-sistemler",
    baslik: "Dağıtık sistemlerin doğası",
    ozet: "Tutarlılık, hata tespiti, consensus, dağıtık işlemler ve bunların arkasındaki sistemler.",
    dersler: [
      d("cap", "CAP", S, "SDP", "ASD"),
      d("tutarlilik-modelleri", "Tutarlılık modelleri ve linearizability", S, "SDP", "MIT"),
      d("erisilebilirlik-kaliplari", "Failover ve dokuzlar", S, "SDP"),
      d("hata-tespiti", "Heartbeat, gossip ve üyelik", S, "ASD", "DYN"),
      d("dynamo", "Dynamo", S, "DYN"),
      d("paxos", "Paxos", S, "MIT"),
      d("raft", "Raft", S, "MIT"),
      d("zookeeper-ve-kilitler", "ZooKeeper ve dağıtık kilit", S, "MIT", "ASD"),
      d("dagitik-islemler", "Dağıtık işlemler, 2PC ve Spanner", S, "MIT"),
      d("chain-replication", "Chain replication", S, "MIT"),
      d("optimistic-concurrency", "Optimistic concurrency control", S, "MIT"),
      d("cache-tutarliligi", "Ölçekte cache tutarlılığı", S, "MIT"),
      d("mapreduce-ve-gfs", "MapReduce ve GFS", S, "MIT", "ASD"),
      d("bizans-hatalari", "Byzantine hatalar ve Bitcoin", S, "MIT"),
    ],
  },
  {
    slug: "ileri-seviye",
    baslik: "Güvenilirlik ve zor problemler",
    ozet: "Sistemi ayakta tutmak, en zor tasarımlar ve okunacak makaleler.",
    dersler: [
      d("error-budget", "Riski kabullenmek ve error budget", S, "SRE"),
      d("sli-slo-sla", "SLI, SLO ve SLA", S, "SRE"),
      d("izleme-ve-alarm", "İzleme ve alarm", S, "SRE", "BBG"),
      d("asiri-yuk", "Aşırı yük ve zincirleme çöküş", S, "SRE"),
      d("olay-yonetimi", "Olay yönetimi ve postmortem", S, "SRE"),
      d("surum-muhendisligi", "Sürüm mühendisliği ve dağıtım stratejileri", S, "SRE", "BBG"),
      d("veri-butunlugu", "Veri bütünlüğü ve felaketten kurtarma", S, "SRE", "ASD", "BOZ"),
      d("key-value-store", "Dağıtık key-value store", S, "DYN", "SDP", "BBK", "EDU"),
      d("mesaj-kuyrugu", "Dağıtık mesaj kuyruğu", S, "BBK", "ASD", "EDU"),
      d("s3-benzeri-depolama", "S3 benzeri nesne depolama", S, "BBK", "ASD"),
      d("yakindaki-yerler", "Yakındaki yerler ve araç çağırma", S, "BBK", "ASD", "EDU"),
      d("harita", "Harita ve yol tarifi", S, "BBK", "ASD", "EDU"),
      d("ortak-belge", "Ortak belge düzenleme", S, "ASD", "EDU", "BBG"),
      d("borsa", "Borsa", S, "BBK", "SDP"),
      d("reklam-tiklama", "Reklam tıklama toplama", S, "BBK"),
      d("is-zamanlayici", "Dağıtık iş zamanlayıcı", S, "ASD", "EDU"),
      d("dijital-cuzdan", "Dijital cüzdan", S, "BBK", "ASD"),
      d("makale-mapreduce", "Makale: MapReduce", S, "MIT", "ASD"),
      d("makale-gfs", "Makale: GFS", S, "MIT", "ASD"),
      d("makale-dynamo", "Makale: Dynamo", S, "DYN", "ASD"),
      d("makale-bigtable", "Makale: Bigtable", S, "ASD"),
      d("makale-spanner", "Makale: Spanner", S, "MIT", "ASD"),
      d("makale-zookeeper", "Makale: ZooKeeper", S, "MIT", "ASD"),
      d("makale-chubby", "Makale: Chubby", S, "ASD"),
      d("makale-raft", "Makale: Raft", S, "MIT"),
      d("makale-kafka", "Makale: Kafka", S, "ASD"),
      d("makale-lsm-tree", "Makale: LSM-tree", S, "ASD"),
    ],
  },
];

export type DersKonumu = { asama: Asama; ders: Ders; no: string };

/** Every lesson in learning order, numbered "<stage>.<lesson>" (1.1, 1.2, 2.1...). */
export function tumDersler(): DersKonumu[] {
  return ASAMALAR.flatMap((asama, i) => asama.dersler.map((ders, j) => ({ asama, ders, no: `${i + 1}.${j + 1}` })));
}

export function dersAdresi(asama: string, ders: string): string {
  return `/${asama}/${ders}/`;
}

export function seviyeSayilari(): Record<Seviye, number> {
  const c: Record<Seviye, number> = { junior: 0, mid: 0, senior: 0 };
  for (const { ders } of tumDersler()) c[ders.seviye]++;
  return c;
}

/**
 * pagesOnDisk: "temeller/dns" for every app/<stage>/<lesson>/page.mdx.
 * Lessons may still be unwritten; a page the curriculum does not know fails the build.
 */
export function kontrolEt(pagesOnDisk: string[]): void {
  const known = new Set(tumDersler().map(({ asama, ders }) => `${asama.slug}/${ders.slug}`));
  const unknown = pagesOnDisk.filter((p) => !known.has(p));
  if (unknown.length) throw new Error(`Müfredat kontrolü: lib/mufredat.ts içinde yok:\n${unknown.join("\n")}`);
}

/** A lesson by its slug (lesson slugs are unique across the site). */
export function dersBul(slug: string): DersKonumu | undefined {
  return tumDersler().find((k) => k.ders.slug === slug);
}

/** The lessons before and after a lesson in learning order, across stages. */
export function komsular(slug: string): { onceki?: DersKonumu; sonraki?: DersKonumu } {
  const all = tumDersler();
  const i = all.findIndex((k) => k.ders.slug === slug);
  if (i < 0) return {};
  return { onceki: all[i - 1], sonraki: all[i + 1] };
}
