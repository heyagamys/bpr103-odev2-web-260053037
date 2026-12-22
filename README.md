BPR 103 Ödev 2 – Kafe Sipariş Sistemi

Öğrenci Bilgileri

- Ders Kodu: BPR 103
- Ders Adı: Web Tasarımı ve Kodlama
- Dönem: 2026-2027 Güz
- Öğretim Elemanı: Öğr. Gör. Hüseyin Umut Yüksel
- Ödev No: 2
- Ödev Adı: Kafe Sipariş Sistemi
- Öğrenci Adı Soyadı: Halil İbrahim Bozacı
- Öğrenci No: 260053037
- Program: Bilgisayar Programcılığı
- GitHub Kullanıcı Adı: heyagamys

Proje Bağlantıları

- Web Deposu: https://github.com/heyagamys/bpr103-odev2-web-260053037
- API Deposu: https://github.com/heyagamys/bpr103-odev2-api-260053037
- Yayın Adresi: https://heyagamys.github.io/bpr103-odev2-web-260053037/
- API Adresi: https://bpr103-odev2-api-260053037.onrender.com

Proje Hakkında

Marea Beach Café için geliştirilen bu proje, müşterilerin menüdeki ürünleri inceleyip sipariş oluşturmasını ve siparişlerini takip etmesini amaçlar. Yönetim paneli üzerinden ürün ve sipariş işlemleri yapılabilir.

Özellikler

- Müşteri ve yönetim sekmeleri
- Ürün listesini API üzerinden görüntüleme
- Sepete ürün ekleme
- Masa numarası ile sipariş oluşturma
- Siparişleri yönetim panelinde görüntüleme
- Ürün ekleme ve silme
- Sipariş durumunu güncelleme
- İstatistikleri görüntüleme

Kullanılan Teknolojiler

- HTML
- CSS
- JavaScript (ES Modules)
- Vite
- Node.js
- Express
- REST API
- GitHub Pages
- Render

Kurulum ve Çalıştırma

Projeyi bilgisayara indirdikten sonra terminalde:

npm install
npm run dev

Üretim sürümünü oluşturmak için:

npm run build

Derleme çıktısı "docs" klasörüne oluşturulur.

API Bilgileri

API, Render üzerinde yayınlanmaktadır.

Ürünleri listelemek için:

GET /api/urunler

İstatistikleri görüntülemek için:

GET /api/urunler/istatistik

Siparişleri listelemek için:

GET /api/siparisler

Bilinen Sınırlamalar

Render ücretsiz hizmetinde API bir süre kullanılmadığında uykuya geçebilir. İlk isteğin yanıtlanması gecikebilir. Verilerin kalıcılığı kullanılan sunucu depolama yapısına bağlıdır.

Yapay Zekâ Kullanımı

Proje geliştirme sürecinde yapay zekâdan kodlama, hata ayıklama ve teknik konuları anlama konusunda destek alınmıştır. Kodlar proje üzerinde test edilmiştir.
