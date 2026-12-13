// Tema: açık "washi" varsayılan, seçim tarayıcıda saklanır.
const root = document.documentElement;
const themeBtn = document.querySelector("button.theme");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "昼 Gündüz" : "夜 Gece";
  localStorage.setItem("docker-notes-theme", t);
}
setTheme(localStorage.getItem("docker-notes-theme") || "light");
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// Komut renklendirme: komut adı, bayraklar, tırnaklı metin ve # yorumları.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
document.querySelectorAll("pre.sh").forEach((pre) => {
  pre.innerHTML = pre.textContent.split("\n").map((line) => {
    if (/^\s*#/.test(line)) return `<i class="t-k">${esc(line)}</i>`;
    return esc(line)
      .replace(/(&quot;|"[^"]*"|'[^']*')/g, '<span class="t-s">$1</span>')
      .replace(/(^|\s)(docker|psql|pg_dump|pg_restore|FROM|RUN|COPY|ADD|WORKDIR|ENV|ARG|EXPOSE|USER|CMD|ENTRYPOINT|HEALTHCHECK|VOLUME|LABEL)(?=\s|$)/g, '$1<span class="t-c">$2</span>')
      .replace(/(\s)(--?[a-zA-Z][\w-]*)/g, '$1<span class="t-f">$2</span>');
  }).join("\n");
});

// Komut kutularına kopyala düğmesi (yalnızca komutu kopyalar, çıktıyı değil).
document.querySelectorAll("figure.cmd").forEach((fig) => {
  const cap = fig.querySelector("figcaption");
  const src = fig.querySelector("pre:not(.out)");
  if (!cap || !src) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Kopyala";
  btn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(src.innerText.trim());
    btn.textContent = "Kopyalandı";
    setTimeout(() => (btn.textContent = "Kopyala"), 1400);
  });
  cap.appendChild(btn);
});

// Arama: başlıklarda, SSS sorularında ve sözlükte Türkçe duyarlı arama.
const norm = (s) => s.toLocaleLowerCase("tr").normalize("NFKD").replace(/[̀-ͯ]/g, "");
const items = [];
document.querySelectorAll("main h2, main h3, main details summary, main dl.parts dt, main .err h4").forEach((el, i) => {
  if (!el.id) el.id = (el.closest("details") || el).id || "s-" + i;
  const target = el.closest("details") || el;
  if (!target.id) target.id = "s-" + i;
  const sec = el.closest("section")?.querySelector("h2")?.textContent || "";
  const extra = el.tagName === "DT" ? el.nextElementSibling?.textContent || "" : el.tagName === "H4" ? el.parentElement.textContent : el.tagName === "SUMMARY" ? el.parentElement.textContent : "";
  items.push({ text: el.textContent.trim(), sec, hay: norm(el.textContent + " " + extra), id: target.id, el: target });
});
const input = document.querySelector(".search input");
const box = document.querySelector(".results");
let active = -1;
function render(q) {
  const n = norm(q.trim());
  if (!n) { box.classList.remove("open"); return; }
  const words = n.split(/\s+/);
  const hits = items.filter((it) => words.every((w) => it.hay.includes(w))).slice(0, 12);
  active = -1;
  box.innerHTML = hits.length
    ? hits.map((h) => `<a href="#${h.id}">${esc(h.text)}<small>${esc(h.sec)}</small></a>`).join("")
    : '<div class="none">Sonuç yok. "port", "volume", "parola" gibi bir kelime dene.</div>';
  box.classList.add("open");
}
input.addEventListener("input", () => render(input.value));
input.addEventListener("keydown", (e) => {
  const links = [...box.querySelectorAll("a")];
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
    links.forEach((a, i) => a.classList.toggle("on", i === active));
  } else if (e.key === "Enter" && links.length) {
    (links[active] || links[0]).click();
  } else if (e.key === "Escape") {
    box.classList.remove("open"); input.blur();
  }
});
box.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  const t = document.getElementById(a.getAttribute("href").slice(1));
  if (t && t.tagName === "DETAILS") t.open = true;
  t?.classList.add("flash");
  setTimeout(() => t?.classList.remove("flash"), 1600);
  box.classList.remove("open");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== input) { e.preventDefault(); input.focus(); }
});
document.addEventListener("click", (e) => { if (!e.target.closest(".search")) box.classList.remove("open"); });

// İçindekiler: okunan bölümü vurgula.
const links = [...document.querySelectorAll("nav.toc a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-15% 0px -75% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
