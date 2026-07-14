# 🛒 KampusMarket

**Marketplace Jual-Beli Barang Bekas Mahasiswa — Universitas Islam Riau**

> UAS Praktikum Pemrograman Mobile · React Native & Expo · SDK 54

---

## Fitur yang Diimplementasikan

| No | Aspek | Implementasi |
|----|-------|-------------|
| 1 | **Layout (Flexbox)** | Login, Katalog, Detail Produk — responsive semua ukuran HP |
| 2 | **Komponen** | `CustomButton`, `CustomInput`, `ProductCard`, `SearchBar`, `CategoryFilter`, `LoadingState` |
| 3 | **Lists (FlatList)** | FlatList 2 kolom + `initialNumToRender`, `maxToRenderPerBatch`, `removeClippedSubviews` |
| 4 | **State & Hooks** | `useState`, `useEffect`, `useMemo`, `useCallback`, `useReducer` (Context) — live search & filter |
| 5 | **Form** | Login & Register: validasi nama, format email, panjang password, konfirmasi password |
| 6 | **Navigasi** | Bottom Tab (Home/Wishlist/Profil) + Stack navigator + Auth Guard |
| 7 | **API** | DummyJSON — loading / success / error state + pull-to-refresh |

---

## Instalasi & Menjalankan

### 1. Prasyarat
- Node.js ≥ 18
- Expo Go versi 54.0.8 sudah terinstal di HP
- HP dan laptop terhubung ke Wi-Fi yang sama

### 2. Clone / Extract Proyek
```bash
# Jika dari zip, extract dulu, lalu:
cd kampusmarket
```

### 3. Install Dependencies
```bash
npm install
```

> Jika ada konflik versi, jalankan:
> ```bash
> npx expo install --fix
> ```

### 4. Jalankan Aplikasi
```bash
npx expo start
```

Scan QR code dengan **Expo Go** di HP.

---

## Akun Demo (DummyJSON)

| Field    | Value        |
|----------|-------------|
| Username | `emilys`     |
| Password | `emilyspass` |

Akun lain bisa dilihat di https://dummyjson.com/users

---

## Struktur Proyek

```
kampusmarket/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── context/
    │   └── AppContext.js          ← Global state (auth + wishlist)
    ├── navigation/
    │   └── AppNavigator.js        ← Auth guard + Tab + Stack navigator
    ├── components/
    │   ├── CustomButton.js        ← Reusable button (primary/outline/gold)
    │   ├── CustomInput.js         ← Reusable input dengan validasi error
    │   ├── ProductCard.js         ← Card produk untuk FlatList
    │   ├── SearchBar.js           ← Search input dengan clear button
    │   ├── CategoryFilter.js      ← Horizontal scroll chip filter
    │   └── LoadingState.js        ← Loading/Error/Retry state
    └── screens/
        ├── LoginScreen.js         ← Form login + DummyJSON Auth API
        ├── RegisterScreen.js      ← Form registrasi + validasi lengkap
        ├── HomeScreen.js          ← Katalog produk + search + filter
        ├── ProductDetailScreen.js ← Detail produk + carousel + ulasan
        ├── WishlistScreen.js      ← Daftar wishlist tersimpan
        └── ProfileScreen.js       ← Profil pengguna + logout
```

---

## Sumber Data

- **Produk**: `GET https://dummyjson.com/products?limit=100`
- **Kategori**: `GET https://dummyjson.com/products/categories`
- **Login**: `POST https://dummyjson.com/auth/login`

---

## Catatan Teknis

- State management menggunakan **React Context + useReducer** (tanpa library tambahan)
- Filter produk berjalan **lokal** setelah data diambil sekali dari API — tidak ada request ulang saat mengetik
- FlatList dikonfigurasi dengan properti performa (`initialNumToRender`, `maxToRenderPerBatch`, `removeClippedSubviews`, `windowSize`) agar tetap ringan dengan 100+ produk
- Navigasi menggunakan **React Navigation v7** dengan Auth Stack Guard
