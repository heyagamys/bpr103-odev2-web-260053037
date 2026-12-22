(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const p of o.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&r(p)}).observe(document,{childList:!0,subtree:!0});function a(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=a(i);fetch(i.href,o)}})();const x="https://bpr103-odev2-api-260053037.onrender.com",y={kahve:"Kahveler","soguk-icecek":"Soğuk İçecekler",tatli:"Tatlılar",atistirmalik:"Atıştırmalıklar"},$={hazirlaniyor:"Hazırlanıyor",hazir:"Hazır","teslim-edildi":"Teslim Edildi"};async function c(t,e={}){const a=await fetch(`${x}${t}`,{...e,headers:{"Content-Type":"application/json",...e.headers}});if(a.status===204)return null;const r=await a.json();if(!a.ok){const i=new Error(r.hata||"İstek başarısız.");throw i.durumKodu=a.status,i.ayrintilar=r.ayrintilar||[],i}return r}function g(t={}){const a=new URLSearchParams(t).toString();return c(`/api/urunler${a?"?"+a:""}`)}function S(){return c("/api/urunler/istatistik")}function v(t){return c("/api/urunler",{method:"POST",body:JSON.stringify(t)})}function w(t){return c(`/api/urunler/${t}`,{method:"DELETE"})}function L(t=""){const e=new URLSearchParams;t&&e.set("durum",t);const a=e.toString();return c(`/api/siparisler${a?"?"+a:""}`)}function T(t){return c("/api/siparisler",{method:"POST",body:JSON.stringify(t)})}function E(t,e){return c(`/api/siparisler/${t}`,{method:"PUT",body:JSON.stringify({durum:e})})}const n=t=>document.getElementById(t),z=n("musteri"),A=n("yonetim");let s=[];const h=document.createElement("style");h.textContent=`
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
`;document.head.append(h);function u(t,e="basari"){let a=n("bildirim");a||(a=document.createElement("p"),a.id="bildirim",document.querySelector("main").prepend(a)),a.className=e,a.textContent=t}function l(t){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function b(t){const e=t==="yonetim";z.hidden=e,A.hidden=!e,n("musteri-sekme").classList.toggle("secili",!e),n("yonetim-sekme").classList.toggle("secili",e),e?m():k()}n("musteri-sekme").onclick=()=>b("musteri");n("yonetim-sekme").onclick=()=>b("yonetim");async function k(){const t=n("urun-listesi");t.textContent="Menü yükleniyor...";try{const e=await g();t.innerHTML=e.map(a=>`
      <article class="kart">
        <h3>${l(a.ad)}</h3>
        <p>${l(a.aciklama)}</p>
        <p>${l(y[a.kategori]||a.kategori)}</p>
        <p class="fiyat">${a.fiyat} TL</p>
        <p>${a.stokta?"Stokta":"Stokta yok"}</p>
        <button data-ekle="${a.id}" ${a.stokta?"":"disabled"}>Sepete ekle</button>
      </article>
    `).join(""),t.querySelectorAll("[data-ekle]").forEach(a=>{a.onclick=()=>N(Number(a.dataset.ekle),e)})}catch(e){t.textContent="Ürünler yüklenemedi: "+e.message}}function N(t,e){const a=e.find(i=>i.id===t),r=s.find(i=>i.urunId===t);r?r.adet++:s.push({urunId:t,adet:1,ad:a.ad,fiyat:a.fiyat}),d()}function d(){var t;n("sepet").innerHTML=s.length?s.map(e=>`
      <p>${l(e.ad)} × ${e.adet} — ${e.adet*e.fiyat} TL
      <button data-azalt="${e.urunId}">−</button>
      <button data-artir="${e.urunId}">+</button></p>
    `).join("")+`
      <strong>Toplam: ${s.reduce((e,a)=>e+a.adet*a.fiyat,0)} TL</strong>
      <p>Masa no:
      <input id="masa-no" type="number" min="1" max="30" value="1">
      <button id="siparis-ver">Siparişi oluştur</button></p>
    `:"Sepetiniz boş.",n("sepet").querySelectorAll("[data-azalt]").forEach(e=>{e.onclick=()=>f(Number(e.dataset.azalt),-1)}),n("sepet").querySelectorAll("[data-artir]").forEach(e=>{e.onclick=()=>f(Number(e.dataset.artir),1)}),(t=n("siparis-ver"))==null||t.addEventListener("click",O)}function f(t,e){const a=s.find(r=>r.urunId===t);a&&(a.adet+=e,a.adet<=0&&(s=s.filter(r=>r.urunId!==t)),d())}async function O(){const t=Number(n("masa-no").value);try{const e=await T({masaNo:t,kalemler:s.map(a=>({urunId:a.urunId,adet:a.adet}))});s=[],d(),n("siparis-takip").textContent="Siparişiniz alındı. Sipariş numaranız: "+e.id,u("Sipariş başarıyla oluşturuldu.")}catch(e){u(e.message,"hata")}}async function m(){try{const[t,e,a]=await Promise.all([S(),g(),L()]);n("istatistikler").innerHTML=`
      <div class="panel">
        Ürün sayısı: ${t.urunSayisi} ·
        Ortalama fiyat: ${t.ortalamaFiyat} TL ·
        Stokta olmayan: ${t.stoktaOlmayan}
      </div>
    `,n("urun-yonetimi").innerHTML=`
      <form id="urun-form" class="panel">
        <h3>Yeni ürün ekle</h3>
        <input name="ad" placeholder="Ürün adı" required minlength="2" maxlength="40">
        <select name="kategori">
          ${Object.entries(y).map(([r,i])=>`<option value="${r}">${i}</option>`).join("")}
        </select>
        <input name="fiyat" type="number" min="1" max="2000" placeholder="Fiyat" required>
        <input name="aciklama" placeholder="Açıklama" maxlength="200" required>
        <label><input name="vejetaryen" type="checkbox"> Vejetaryen</label>
        <label><input name="stokta" type="checkbox" checked> Stokta</label>
        <button type="submit">Ürün ekle</button>
      </form>
    `+e.map(r=>`
      <div class="panel">
        <b>${l(r.ad)}</b> — ${r.fiyat} TL
        <button data-sil-urun="${r.id}">Sil</button>
      </div>
    `).join(""),n("urun-form").onsubmit=j,n("urun-yonetimi").querySelectorAll("[data-sil-urun]").forEach(r=>{r.onclick=()=>I(Number(r.dataset.silUrun))}),n("siparisler").innerHTML=a.length?a.map(r=>`
        <div class="panel">
          <b>Sipariş #${r.id}</b> · Masa ${r.masaNo} · ${r.toplam} TL
          <p>Durum: ${l($[r.durum]||r.durum)}</p>
          <p>${r.kalemler.map(i=>l(i.ad)+" × "+i.adet).join(", ")}</p>
          ${r.durum!=="teslim-edildi"?`
            <button data-sonraki="${r.id}"
              data-durum="${r.durum==="hazirlaniyor"?"hazir":"teslim-edildi"}">
              Durumu ilerlet
            </button>`:""}
        </div>
      `).join(""):"Henüz sipariş yok.",n("siparisler").querySelectorAll("[data-sonraki]").forEach(r=>{r.onclick=async()=>{try{await E(Number(r.dataset.sonraki),r.dataset.durum),await m(),u("Sipariş durumu güncellendi.")}catch(i){u(i.message,"hata")}}})}catch(t){u("Yönetim verileri yüklenemedi: "+t.message,"hata")}}async function j(t){t.preventDefault();const e=new FormData(t.currentTarget),a={ad:e.get("ad"),kategori:e.get("kategori"),fiyat:Number(e.get("fiyat")),aciklama:e.get("aciklama"),vejetaryen:e.get("vejetaryen")==="on",stokta:e.get("stokta")==="on"};try{await v(a),u("Ürün eklendi."),await m()}catch(r){u(r.message,"hata")}}async function I(t){if(confirm("Bu ürünü silmek istiyor musunuz?"))try{await w(t),u("Ürün silindi."),await m()}catch(e){u(e.message,"hata")}}k();d();
