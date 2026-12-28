// Mode pratinjau dari halaman admin (index.html?pratinjau)
if (location.search === "?pratinjau") {
  try { Object.assign(DATA, JSON.parse(localStorage.getItem("draf-portofolio"))); } catch {}
}

const $ = (id) => document.getElementById(id);

// Membuat elemen dengan teks yang aman (tanpa innerHTML)
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}

// Isi sebuah wadah; sembunyikan kartunya jika datanya kosong
function fill(id, items, render) {
  const box = $(id);
  if (!items.length) {
    const card = box.closest(".card");
    card.hidden = true;
    document.querySelectorAll(`#menu a[href="#${card.id}"]`).forEach((a) => (a.hidden = true));
    return;
  }
  box.append(...items.map(render));
}

document.title = `${DATA.nama} | Portofolio`;
$("nama").textContent = DATA.nama;
$("brand").textContent = `${DATA.namaSingkat} Portfolio`;
$("footNama").textContent = DATA.nama;
$("peran").textContent = DATA.peran;
$("slogan").textContent = DATA.slogan.join("\n");
$("tentang").textContent = DATA.tentang;
if (DATA.foto) Object.assign($("foto"), { src: DATA.foto, alt: `Foto ${DATA.nama}`, hidden: false });

// Kontak & sosial media
const k = DATA.kontak;
const links = [
  ["Email", k.email && !k.email.startsWith("[") ? `mailto:${k.email}` : ""],
  ["LinkedIn", k.linkedin],
  ["GitHub", k.github],
  ["Instagram", k.instagram],
];
document.querySelectorAll("[data-socials]").forEach((box) =>
  links.filter(([, url]) => url).forEach(([text, url]) =>
    box.append(el("a", { href: url, textContent: text, target: "_blank", rel: "noopener" }))
  )
);
[["✉", k.email], ["☎", k.telepon], ["in", k.linkedin], ["GitHub:", k.github], ["📍", k.lokasi]]
  .filter(([, v]) => v)
  .forEach(([icon, v]) => $("kontak").append(el("li", { textContent: `${icon} ${v}` })));

fill("pendidikan", DATA.pendidikan, (p) =>
  el("li", {}, el("strong", { textContent: p.periode }), el("div", { textContent: p.tempat }), el("small", { textContent: p.detail }))
);
["hardSkills", "softSkills", "seminar", "sertifikat", "relawan", "minatKarier"].forEach((key) =>
  fill(key, DATA[key], (text) => el("li", { textContent: text }))
);
fill("prestasi", DATA.prestasi, (p) =>
  el("li", {}, el("strong", { textContent: p.judul }), el("small", { textContent: p.detail }))
);
fill("bahasa", DATA.bahasa, (b) => {
  const meter = el("i");
  meter.dataset.width = b.persen;
  return el("div", { className: "lang" }, el("strong", { textContent: b.nama }), el("div", { className: "bar" }, meter), el("span", { textContent: b.level }));
});
fill("organisasi", DATA.organisasi, (o) =>
  el("div", { className: "org" },
    el("span", { className: "badge", textContent: o.tahun }),
    el("div", {}, el("strong", { textContent: o.jabatan }), el("div", { textContent: o.lembaga }), el("small", { textContent: o.deskripsi }))
  )
);

// Proyek + filter
const projectCard = (p) =>
  el("div", { className: "project" },
    el("small", { textContent: `${p.kategori} • ${p.tahun}` }),
    el("h4", { textContent: p.judul }),
    el("p", { textContent: p.deskripsi }),
    p.link && el("a", { href: p.link, textContent: "Lihat Detail →", target: "_blank", rel: "noopener" })
  );
const categories = ["Semua", ...new Set(DATA.proyek.map((p) => p.kategori))];
function showProjects(category) {
  $("proyek").replaceChildren(...DATA.proyek.filter((p) => category === "Semua" || p.kategori === category).map(projectCard));
  [...$("filters").children].forEach((b) => b.classList.toggle("active", b.textContent === category));
}
$("filters").append(...categories.map((c) => el("button", { type: "button", textContent: c, onclick: () => showProjects(c) })));
showProjects("Semua");

// Repo GitHub otomatis
if (DATA.githubUsername) {
  fetch(`https://api.github.com/users/${encodeURIComponent(DATA.githubUsername)}/repos?sort=updated&per_page=6`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((repos) => {
      if (!repos.length) return;
      $("repos").append(...repos.map((r) =>
        projectCard({ judul: r.name, kategori: r.language || "Repo", tahun: r.updated_at.slice(0, 4), deskripsi: r.description || "Tanpa deskripsi", link: r.html_url })
      ));
      $("repoWrap").hidden = false;
    })
    .catch((err) => console.warn("Gagal memuat repo GitHub:", err));
}

// Menu ponsel
const menu = $("menu");
const menuBtn = $("menuBtn");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
};
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = () => setMenu(false);

// Animasi muncul saat di-scroll + bar bahasa
let order = 0;
const reveal = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
    target.style.setProperty("--jeda", `${(order++ % 3) * 0.12}s`);
    target.classList.add("show");
    setTimeout(() => target.style.removeProperty("--jeda"), 1200);
    target.querySelectorAll(".bar i").forEach((i) => (i.style.width = `${i.dataset.width}%`));
    reveal.unobserve(target);
  });
}, { threshold: 0.08 });
document.querySelectorAll(".card").forEach((c) => {
  c.classList.add("reveal");
  reveal.observe(c);
});

// Tandai menu sesuai bagian yang sedang dilihat
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }) =>
    menu.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.hash === `#${target.id}`))
  );
}, { rootMargin: "-30% 0px -60% 0px" });
menu.querySelectorAll("a").forEach((a) => {
  const section = document.querySelector(a.hash);
  if (section) spy.observe(section);
});

// Garis progres saat scroll
const bar = document.querySelector(".progress");
const progress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener("scroll", progress, { passive: true });
progress();

// Efek riak saat tombol ditekan
document.addEventListener("pointerdown", (e) => {
  const button = e.target.closest(".filters button, .socials a");
  if (!button) return;
  const box = button.getBoundingClientRect();
  const dot = el("span", { className: "ripple" });
  dot.style.left = `${e.clientX - box.left}px`;
  dot.style.top = `${e.clientY - box.top}px`;
  button.append(dot);
  setTimeout(() => dot.remove(), 600);
});

// Sorot bagian tujuan saat menu ditekan
menu.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  const target = link && document.querySelector(link.hash);
  if (!target || !target.classList.contains("card")) return;
  target.classList.remove("flash");
  void target.offsetWidth; // ulangi animasi
  target.classList.add("flash");
  target.addEventListener("animationend", () => target.classList.remove("flash"), { once: true });
});
