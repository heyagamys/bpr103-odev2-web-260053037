import {
  urunleriGetir,
  istatistikleriGetir,
  urunEkle,
  urunSil,
  siparisleriGetir,
  siparisOlustur,
  siparisGuncelle
} from "./api.js";

import { KATEGORI_ADLARI, DURUM_ADLARI } from "./config.js";

const $ = id => document.getElementById(id);

const musteri = $("musteri");
const yonetim = $("yonetim");
let sepet = [];

const stil = document.createElement("style");
stil.textContent = `
*{box-sizing:border-box}
body{margin:0;font:16px Arial;background:#f8f5ef;color:#263238}
header,main,footer{max-width:1050px;margin:auto;padding:18px}
header{text-align:center;background:#167f83;color:white;max-width:none}
nav{display:flex;justify-content:center;gap:10px}
button{border:0;border-radius:8px;padding:10px 15px;background:#167f83;color:white;cursor:pointer;margin:4px}
header button{background:white;color:#167f83}
button.secili{background:#d99a62;color:#222}
#urun-listesi{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
.kart,.panel{background:white;padding:15px;border-radius:12px;margin:10px 0}
input,select{padding:10px;border:1px solid #bbb;border-radius:7px;margin:5px;max-width:100%}
.fiyat{font-weight:bold;color:#167f83}
.hata{color:#b00020}
.basari{color:#167f83}
footer{text-align:center;color:#666}
[hidden]{display:none!important}
`;
document.head.append(stil);

function mesaj(yazi, tur = "basari") {
  let alan = $("bildirim");
  if (!alan) {
    alan = document.createElement("p");
    alan.id = "bildirim";
    document.querySelector("main").prepend(alan);
  }
  alan.className = tur;
  alan.textContent = yazi;
}

function guvenli(metin) {
  return String(metin ?? "").replace(/[&<>"']/g, c =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])
  );
}

function sekme(secim) {
  const acik = secim === "yonetim";
  musteri.hidden = acik;
  yonetim.hidden = !acik;
  $("musteri-sekme").classList.toggle("secili", !acik);
  $("yonetim-sekme").classList.toggle("secili", acik);

  if (acik) yonetimYukle();
  else urunleriYukle();
}

$("musteri-sekme").onclick = () => sekme("musteri");
$("yonetim-sekme").onclick = () => sekme("yonetim");

async function urunleriYukle() {
  const alan = $("urun-listesi");
  alan.textContent = "Menü yükleniyor...";

  try {
    const urunler = await urunleriGetir();

    alan.innerHTML = urunler.map(u => `
      <article class="kart">
        <h3>${guvenli(u.ad)}</h3>
        <p>${guvenli(u.aciklama)}</p>
        <p>${guvenli(KATEGORI_ADLARI[u.kategori] || u.kategori)}</p>
        <p class="fiyat">${u.fiyat} TL</p>
        <p>${u.stokta ? "Stokta" : "Stokta yok"}</p>
        <button data-ekle="${u.id}" ${u.stokta ? "" : "disabled"}>Sepete ekle</button>
      </article>
    `).join("");

    alan.querySelectorAll("[data-ekle]").forEach(b => {
      b.onclick = () => sepeteEkle(Number(b.dataset.ekle), urunler);
    });
  } catch (e) {
    alan.textContent = "Ürünler yüklenemedi: " + e.message;
  }
}

function sepeteEkle(id, urunler) {
  const urun = urunler.find(u => u.id === id);
  const bulunan = sepet.find(k => k.urunId === id);

  if (bulunan) bulunan.adet++;
  else sepet.push({
    urunId: id,
    adet: 1,
    ad: urun.ad,
    fiyat: urun.fiyat
  });

  sepetiGoster();
}

function sepetiGoster() {
  $("sepet").innerHTML = sepet.length
    ? sepet.map(k => `
      <p>${guvenli(k.ad)} × ${k.adet} — ${k.adet * k.fiyat} TL
      <button data-azalt="${k.urunId}">−</button>
      <button data-artir="${k.urunId}">+</button></p>
    `).join("") + `
      <strong>Toplam: ${sepet.reduce((t,k) => t + k.adet*k.fiyat, 0)} TL</strong>
      <p>Masa no:
      <input id="masa-no" type="number" min="1" max="30" value="1">
      <button id="siparis-ver">Siparişi oluştur</button></p>
    `
    : "Sepetiniz boş.";

  $("sepet").querySelectorAll("[data-azalt]").forEach(b => {
    b.onclick = () => adetDegistir(Number(b.dataset.azalt), -1);
  });

  $("sepet").querySelectorAll("[data-artir]").forEach(b => {
    b.onclick = () => adetDegistir(Number(b.dataset.artir), 1);
  });

  $("siparis-ver")?.addEventListener("click", siparisVer);
}

function adetDegistir(id, fark) {
  const k = sepet.find(x => x.urunId === id);
  if (!k) return;

  k.adet += fark;
  if (k.adet <= 0) sepet = sepet.filter(x => x.urunId !== id);

  sepetiGoster();
}

async function siparisVer() {
  const masaNo = Number($("masa-no").value);

  try {
    const sonuc = await siparisOlustur({
      masaNo,
      kalemler: sepet.map(k => ({
        urunId: k.urunId,
        adet: k.adet
      }))
    });

    sepet = [];
    sepetiGoster();

    $("siparis-takip").textContent =
      "Siparişiniz alındı. Sipariş numaranız: " + sonuc.id;

    mesaj("Sipariş başarıyla oluşturuldu.");
  } catch (e) {
    mesaj(e.message, "hata");
  }
}

async function yonetimYukle() {
  try {
    const [istatistik, urunler, siparisler] = await Promise.all([
      istatistikleriGetir(),
      urunleriGetir(),
      siparisleriGetir()
    ]);

    $("istatistikler").innerHTML = `
      <div class="panel">
        Ürün sayısı: ${istatistik.urunSayisi} ·
        Ortalama fiyat: ${istatistik.ortalamaFiyat} TL ·
        Stokta olmayan: ${istatistik.stoktaOlmayan}
      </div>
    `;

    $("urun-yonetimi").innerHTML = `
      <form id="urun-form" class="panel">
        <h3>Yeni ürün ekle</h3>
        <input name="ad" placeholder="Ürün adı" required minlength="2" maxlength="40">
        <select name="kategori">
          ${Object.entries(KATEGORI_ADLARI).map(([k,v]) =>
            `<option value="${k}">${v}</option>`).join("")}
        </select>
        <input name="fiyat" type="number" min="1" max="2000" placeholder="Fiyat" required>
        <input name="aciklama" placeholder="Açıklama" maxlength="200" required>
        <label><input name="vejetaryen" type="checkbox"> Vejetaryen</label>
        <label><input name="stokta" type="checkbox" checked> Stokta</label>
        <button type="submit">Ürün ekle</button>
      </form>
    ` + urunler.map(u => `
      <div class="panel">
        <b>${guvenli(u.ad)}</b> — ${u.fiyat} TL
        <button data-sil-urun="${u.id}">Sil</button>
      </div>
    `).join("");

    $("urun-form").onsubmit = urunFormGonder;

    $("urun-yonetimi").querySelectorAll("[data-sil-urun]").forEach(b => {
      b.onclick = () => urunKaldir(Number(b.dataset.silUrun));
    });

    $("siparisler").innerHTML = siparisler.length
      ? siparisler.map(s => `
        <div class="panel">
          <b>Sipariş #${s.id}</b> · Masa ${s.masaNo} · ${s.toplam} TL
          <p>Durum: ${guvenli(DURUM_ADLARI[s.durum] || s.durum)}</p>
          <p>${s.kalemler.map(k => guvenli(k.ad) + " × " + k.adet).join(", ")}</p>
          ${s.durum !== "teslim-edildi" ? `
            <button data-sonraki="${s.id}"
              data-durum="${s.durum === "hazirlaniyor" ? "hazir" : "teslim-edildi"}">
              Durumu ilerlet
            </button>` : ""}
        </div>
      `).join("")
      : "Henüz sipariş yok.";

    $("siparisler").querySelectorAll("[data-sonraki]").forEach(b => {
      b.onclick = async () => {
        try {
          await siparisGuncelle(Number(b.dataset.sonraki), b.dataset.durum);
          await yonetimYukle();
          mesaj("Sipariş durumu güncellendi.");
        } catch (e) {
          mesaj(e.message, "hata");
        }
      };
    });
  } catch (e) {
    mesaj("Yönetim verileri yüklenemedi: " + e.message, "hata");
  }
}

async function urunFormGonder(e) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);

  const urun = {
    ad: f.get("ad"),
    kategori: f.get("kategori"),
    fiyat: Number(f.get("fiyat")),
    aciklama: f.get("aciklama"),
    vejetaryen: f.get("vejetaryen") === "on",
    stokta: f.get("stokta") === "on"
  };

  try {
    await urunEkle(urun);
    mesaj("Ürün eklendi.");
    await yonetimYukle();
  } catch (e) {
    mesaj(e.message, "hata");
  }
}

async function urunKaldir(id) {
  if (!confirm("Bu ürünü silmek istiyor musunuz?")) return;

  try {
    await urunSil(id);
    mesaj("Ürün silindi.");
    await yonetimYukle();
  } catch (e) {
    mesaj(e.message, "hata");
  }
}

urunleriYukle();
sepetiGoster();
