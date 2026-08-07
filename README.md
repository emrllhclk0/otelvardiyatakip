# Konukevi Resepsiyon (Otel Vardiya Takip Sistemi)

Bu proje, konukevleri ve oteller için tasarlanmış, resepsiyon süreçlerini ve vardiya takiplerini kolaylaştırmayı amaçlayan bir masaüstü uygulamasıdır. 

Uygulama, modern web teknolojileri ile geliştirilmiş ve Electron kullanılarak masaüstü ortamına taşınmıştır.

## Kullanılan Teknolojiler

- **Frontend:** React (Vite)
- **Stil Yönetimi:** Tailwind CSS (v4)
- **Masaüstü Uygulama Geliştirme:** Electron & Electron Builder
- **Veritabanı ve Backend Servisi:** Supabase
- **İkonlar:** Lucide React
- **Yönlendirme (Routing):** React Router DOM

## Özellikler (Beklenen/Mevcut)

- 🏨 Rezervasyon Yönetimi
- 👥 Müşteri Takibi ve Kayıt İşlemleri
- 📅 Vardiya Yönetimi
- 💻 Masaüstü ve Web Uyumluluğu (Cross-platform)

## Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz.

### Gereksinimler
- Node.js
- npm (Node Package Manager)

### Adımlar

1. Depoyu klonlayın:
   ```bash
   git clone https://github.com/emrllhclk0/otelvardiyatakip.git
   ```
2. Proje dizinine gidin:
   ```bash
   cd otelvardiyatakip
   ```
3. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
4. Uygulamayı geliştirici modunda (Electron ile birlikte) başlatın:
   ```bash
   npm run electron:dev
   ```

### Projeyi Derleme (Build)
Uygulamayı bir `.exe` (Windows kurulum) dosyası olarak derlemek için:
```bash
npm run electron:build
```
Çıktılar `dist_electron` klasöründe bulunabilir.
