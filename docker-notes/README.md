# docker-notes

Docker'ı sıfırdan, gerçek komut çıktılarıyla ve PostgreSQL örnekleriyle anlatan Türkçe not sayfası.

Her komutun ne yaptığı, nasıl yazıldığı ve ekranda ne görüleceği adım adım anlatılır. Sayfadaki çıktılar Docker 29 ve `postgres:19` image'ı ile gerçekten çalıştırılarak alındı.

## İçerik

| Bölüm | Konular |
|---|---|
| Temeller | Docker nedir, sanal makineden farkı, kurulum ve WSL 2 |
| Image | pull, tag ve digest, katmanlar, history, rmi |
| Container | run bayrakları, ps, start/stop/rm, container neden kapanır |
| İçine bak | logs, exec, cp, stats, top, inspect |
| Volume | kalıcı veri, bind mount, tmpfs, tar ile yedek |
| Network | isimle bağlantı, bridge, host, none |
| Dockerfile | bütün talimatlar, CMD ve ENTRYPOINT, katman önbelleği, .dockerignore, multi-stage build |
| Registry | login, tag, push, save/load |
| Compose | compose.yaml, healthcheck, profiller, bütün komutlar |
| Güvenlik ve temizlik | sırlar, port erişimi, prune komutları |
| Yardım | sık hatalar, sık sorulanlar, sözlük, kopya kâğıdı |

## Kullanım

- Üstteki arama kutusu (ya da `/` tuşu) başlıklarda, hatalarda, sık sorulanlarda ve sözlükte arar.
- Her komut kutusunda **Kopyala** düğmesi vardır; yalnızca komutu kopyalar, çıktıyı değil.
- Sağ üstteki düğme açık ve koyu tema arasında geçiş yapar.

## Yerelde açmak

Derleme ya da kurulum yok. `index.html` dosyasını tarayıcıda açman yeterli.

## GitHub Pages

1. **Settings → Pages → Source: Deploy from a branch** seç.
2. Dal olarak **main**, klasör olarak **/ (root)** seç ve kaydet.
3. Site birkaç dakika içinde `https://<kullanıcı-adı>.github.io/docker-notes/` adresinde yayınlanır.

`.nojekyll` dosyası, GitHub'ın sayfayı Jekyll ile işlemeden olduğu gibi sunmasını sağlar.

## Dosyalar

- `index.html` — içerik
- `style.css` — tasarım: açık "washi" ve koyu "gece" teması
- `app.js` — tema düğmesi, komut renklendirme, kopyala düğmeleri, arama, içindekiler vurgusu
