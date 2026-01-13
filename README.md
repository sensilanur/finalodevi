# EcoCampus – Fullstack Web & Mobil Uygulama

EcoCampus, üniversite öğrencilerinin kullanmadıkları ders materyallerini, kitaplarını veya eşyalarını satabilecekleri ya da ihtiyaç sahiplerine ücretsiz bağışlayabilecekleri bir platformdur.

Bu proje;  
**Node.js (Backend)**, **React (Web)**, **React Native + Expo (Mobil)** ve **PostgreSQL** teknolojilerini entegre ederek uçtan uca çalışan bir **Fullstack** uygulama geliştirmek amacıyla hazırlanmıştır.

---

Kullanılan Teknolojiler

### Backend
- Node.js  
- Express.js  
- PostgreSQL  
- JWT (Kimlik Doğrulama)  
- Bcrypt (Şifre Hashleme)

### Frontend Web
- React (Vite)  
- React Router  

### Frontend Mobil
- React Native  
- Expo  

---

## 📁 Proje Yapısı

finalodevi/
┣ backend/
┣ web/
┣ mobile/

---

Kurulum ve Çalıştırma

Backend

```bash
cd backend
npm install
.env dosyası oluştur:

DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=finalodevi
JWT_SECRET=supergizlibirkey123
Veritabanı (PostgreSQL)

Aşağıdaki tabloları oluştur:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  icon VARCHAR(100)
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  price INT NOT NULL,
  description TEXT,
  image_url TEXT,
  user_id INT REFERENCES users(id),
  category_id INT REFERENCES categories(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Web Frontend
cd web
npm install
npm run dev


Tarayıcı:

http://localhost:3000

Mobil Uygulama
cd mobile
npm install
npx expo start


API_URL ayarı:

const API_URL = "http://192.168.1.11:5000/api";

Kimlik Doğrulama

Kullanıcı kayıt olabilir ve giriş yapabilir

Giriş sonrası JWT Token alınır

Ürün ekleme, silme gibi işlemler token gerektirir

API Endpoint’leri
Auth

POST /api/auth/register → Kayıt ol

POST /api/auth/login → Giriş yap

Products

GET /api/products → Tüm ürünler

POST /api/products → Yeni ürün ekle (JWT gerekli)

GET /api/products/my → Kullanıcının ürünleri

Categories

GET /api/categories → Kategorileri listele

📱 Mobil Özellikler

Ürün listeleme (FlatList)

Detay görüntüleme

Giriş / Kayıt

Yeni ilan verme

iOS & Android uyumlu (SafeAreaView, Platform.OS)

Web Özellikler

Kullanıcı girişi

Dashboard

Kendi ilanlarını listeleme

İlan güncelleme ve silme

Kazanımlar

Bu projede:

Fullstack mimari kuruldu

JWT ile güvenli kimlik doğrulama uygulandı

Mobil ve Web aynı backend ve veritabanını kullandı

Gerçek dünya senaryosuna uygun bir platform geliştirildi

Geliştirici

Sıla Nur Şen
Konya Gıda ve Tarım Üniversitesi
Yazılım Mühendisliği
npm run dev
