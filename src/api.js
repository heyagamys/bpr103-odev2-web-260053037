import { API_ADRESI } from "./config.js";

async function istekGonder(yol, secenekler = {}) {
  const cevap = await fetch(`${API_ADRESI}${yol}`, {
    ...secenekler,
    headers: {
      "Content-Type": "application/json",
      ...secenekler.headers
    }
  });

  if (cevap.status === 204) {
    return null;
  }

  const veri = await cevap.json();

  if (!cevap.ok) {
    const hata = new Error(veri.hata || "İstek başarısız.");
    hata.durumKodu = cevap.status;
    hata.ayrintilar = veri.ayrintilar || [];
    throw hata;
  }

  return veri;
}

export function urunleriGetir(filtreler = {}) {
  const parametreler = new URLSearchParams(filtreler);
  const sorgu = parametreler.toString();

  return istekGonder(
    `/api/urunler${sorgu ? "?" + sorgu : ""}`
  );
}

export function istatistikleriGetir() {
  return istekGonder("/api/urunler/istatistik");
}

export function urunEkle(urun) {
  return istekGonder("/api/urunler", {
    method: "POST",
    body: JSON.stringify(urun)
  });
}

export function urunGuncelle(id, urun) {
  return istekGonder(`/api/urunler/${id}`, {
    method: "PUT",
    body: JSON.stringify(urun)
  });
}

export function urunSil(id) {
  return istekGonder(`/api/urunler/${id}`, {
    method: "DELETE"
  });
}

export function siparisleriGetir(durum = "") {
  const parametreler = new URLSearchParams();

  if (durum) {
    parametreler.set("durum", durum);
  }

  const sorgu = parametreler.toString();

  return istekGonder(
    `/api/siparisler${sorgu ? "?" + sorgu : ""}`
  );
}

export function siparisGetir(id) {
  return istekGonder(`/api/siparisler/${id}`);
}

export function siparisOlustur(siparis) {
  return istekGonder("/api/siparisler", {
    method: "POST",
    body: JSON.stringify(siparis)
  });
}

export function siparisGuncelle(id, durum) {
  return istekGonder(`/api/siparisler/${id}`, {
    method: "PUT",
    body: JSON.stringify({ durum })
  });
}

export function siparisIptal(id) {
  return istekGonder(`/api/siparisler/${id}`, {
    method: "DELETE"
  });
}
