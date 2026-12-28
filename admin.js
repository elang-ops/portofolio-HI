const KEY = "draf-portofolio";
const original = JSON.parse(JSON.stringify(DATA));
try { Object.assign(DATA, JSON.parse(localStorage.getItem(KEY))); } catch {}

const LABEL = {
  nama: "Nama lengkap", namaSingkat: "Nama panggilan", peran: "Peran / jurusan", slogan: "Slogan (satu baris per kalimat)",
  tentang: "Tentang saya", foto: "Nama file foto (unggah fotonya ke repository)", githubUsername: "Username GitHub",
  kontak: "Kontak (semua yang diisi akan terlihat publik)", pendidikan: "Pendidikan", hardSkills: "Hard skills", softSkills: "Soft skills",
  bahasa: "Bahasa", organisasi: "Organisasi & kepanitiaan", proyek: "Proyek", prestasi: "Prestasi", seminar: "Seminar & konferensi",
  sertifikat: "Sertifikat", relawan: "Kegiatan relawan", minatKarier: "Minat karier", persen: "Panjang bar (0-100)",
};
// Bentuk entri baru untuk daftar yang berisi beberapa kolom
const TEMPLATE = {
  pendidikan: { periode: "", tempat: "", detail: "" },
  bahasa: { nama: "", level: "", persen: 50 },
  organisasi: { tahun: "", jabatan: "", lembaga: "", deskripsi: "" },
  proyek: { judul: "", tahun: "", kategori: "", deskripsi: "", link: "" },
  prestasi: { judul: "", detail: "" },
};
const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const title = (key) => LABEL[key] || key[0].toUpperCase() + key.slice(1);

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(DATA));
    $("status").textContent = "Draf tersimpan";
  } catch {
    $("status").textContent = "Draf tidak bisa disimpan di browser ini. Unduh data.js sebelum menutup halaman.";
  }
}

function field(obj, key, label = title(key)) {
  const value = obj[key];
  const lines = Array.isArray(value);
  const long = lines || key === "tentang" || key === "deskripsi";
  const input = el(long ? "textarea" : "input");
  if (typeof value === "number") Object.assign(input, { type: "number", min: 0, max: 100 });
  input.value = lines ? value.join("\n") : value;
  input.oninput = () => {
    obj[key] = lines ? input.value.split("\n").filter((t) => t.trim())
      : typeof value === "number" ? Number(input.value) : input.value;
    save();
  };
  return el("label", {}, label, input);
}

function list(key) {
  const set = el("fieldset", {}, el("legend", { textContent: title(key) }));
  DATA[key].forEach((item, i) => {
    const remove = el("button", { type: "button", className: "ghost", textContent: "Hapus" });
    remove.onclick = () => {
      if (!confirm("Hapus entri ini?")) return;
      DATA[key].splice(i, 1); save(); render();
    };
    set.append(el("div", { className: "item" }, ...Object.keys(TEMPLATE[key]).map((k) => field(item, k, k === "nama" ? "Bahasa" : title(k))), remove));
  });
  const add = el("button", { type: "button", textContent: "+ Tambah" });
  add.onclick = () => { DATA[key].push({ ...TEMPLATE[key] }); save(); render(); };
  set.append(add);
  return set;
}

function render() {
  const profile = el("fieldset", {}, el("legend", { textContent: "Profil" }));
  const others = [];
  Object.keys(DATA).forEach((key) => {
    if (TEMPLATE[key]) others.push(list(key));
    else if (key === "kontak")
      others.push(el("fieldset", {}, el("legend", { textContent: title(key) }), ...Object.keys(DATA.kontak).map((k) => field(DATA.kontak, k))));
    else if (Array.isArray(DATA[key]) && key !== "slogan")
      others.push(el("fieldset", {}, el("legend", { textContent: title(key) + " (satu per baris)" }), field(DATA, key)));
    else profile.append(field(DATA, key));
  });
  $("form").replaceChildren(profile, ...others);
}

$("unduh").onclick = () => {
  const blob = new Blob([`const DATA = ${JSON.stringify(DATA, null, 2)};\n`], { type: "text/javascript" });
  const url = URL.createObjectURL(blob);
  el("a", { href: url, download: "data.js" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$("reset").onclick = () => {
  if (!confirm("Buang draf dan kembali ke isi data.js?")) return;
  try { localStorage.removeItem(KEY); } catch {}
  Object.assign(DATA, JSON.parse(JSON.stringify(original)));
  render();
  $("status").textContent = "Draf dibuang";
};
render();
