export async function kurlariGetir() {
  try {
    const parametreler = new URLSearchParams({
      base: "TRY",
      symbols: "EUR,USD"
    });

    const cevap = await fetch(
      `https://api.frankfurter.dev/v1/latest?${parametreler}`
    );

    if (!cevap.ok) {
      throw new Error("Döviz kurları alınamadı.");
    }

    const veri = await cevap.json();

    return {
      tarih: veri.date,
      eur: veri.rates.EUR,
      usd: veri.rates.USD
    };
  } catch {
    return null;
  }
}

export function fiyatBicimle(fiyat, kurlar) {
  if (!kurlar) {
    return `${fiyat} TL`;
  }

  const euro = (fiyat * kurlar.eur)
    .toFixed(2).replace(".", ",");

  const dolar = (fiyat * kurlar.usd)
    .toFixed(2).replace(".", ",");

  return `${fiyat} TL · ≈ ${euro} € · ≈ ${dolar} $`;
}
