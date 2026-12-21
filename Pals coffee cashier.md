Pals coffee cashier
# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# PALS COFFEMATE

| Informasi | Detail |
|---|---|
| **Nama Produk** | Pals Coffemate |
| **Versi PRD** | 1.2 |
| **Jenis Aplikasi** | Web Cashier & Customer Registration |
| **Platform** | Web Responsive |
| **Target Pengguna** | Kasir dan staf coffeeshop |
| **Bahasa Interface** | Bahasa Indonesia |
| **Mata Uang** | Indonesian Rupiah (IDR) |
| **Primary Color** | `#095D40` |
| **Brand Logo** | Logo resmi Pals Coffemate yang diberikan |
| **Status** | Spesifikasi pengembangan MVP |

---

# 1. PRODUCT OVERVIEW

## 1.1 Deskripsi Produk

**Pals Coffemate** adalah aplikasi kasir berbasis web yang dirancang untuk mendukung operasional coffeeshop sehari-hari.

Aplikasi memiliki dua bagian utama.

1. **Customer Registration** untuk mencatat data pelanggan.
2. **Cashier** untuk memilih menu, mengatur varian minuman, menghitung pembayaran, dan menyimpan transaksi.

Aplikasi mengutamakan kemudahan penggunaan, kecepatan transaksi, tampilan minimalis, serta struktur kode yang mudah dikembangkan dan dirawat.

Aplikasi dapat digunakan melalui komputer kasir, laptop, tablet, dan smartphone.

## 1.2 Tujuan Produk

- Mempercepat proses input pesanan.
- Mengurangi kesalahan pemilihan menu dan varian.
- Menghitung total pembayaran secara otomatis.
- Menghitung kembalian pembayaran tunai.
- Menyimpan data pelanggan secara terstruktur.
- Menyimpan riwayat transaksi penjualan.
- Memudahkan staf baru dalam menggunakan aplikasi.
- Mengurangi pencatatan transaksi secara manual.

## 1.3 Product Vision

Menjadi aplikasi kasir coffeeshop yang ringan, cepat, dan mudah digunakan untuk mendukung aktivitas penjualan Pals Coffemate setiap hari.

---

# 2. PRODUCT PRINCIPLES

| Prinsip | Implementasi |
|---|---|
| **Fast** | Pemilihan menu dan perhitungan total berlangsung cepat. |
| **Minimalist** | Interface bersih dengan informasi yang relevan. |
| **Easy to Use** | Tombol dan navigasi mudah dipahami. |
| **Easy to Maintain** | Struktur kode modular dan sederhana. |
| **Responsive** | Mendukung desktop, tablet, dan smartphone. |
| **Accurate** | Harga, varian, dan pembayaran dihitung secara konsisten. |
| **Brand Consistency** | Menggunakan logo dan warna resmi Pals Coffemate. |

---

# 3. TARGET USERS

## 3.1 Kasir

Kasir menggunakan aplikasi untuk

- Memilih minuman.
- Memilih temperature.
- Memilih ukuran cup.
- Menambahkan espresso shot.
- Mengatur jumlah pesanan.
- Menerima pembayaran.
- Menghitung kembalian.
- Mencetak struk.
- Melihat riwayat transaksi.

## 3.2 Staf Coffeeshop

Staf menggunakan aplikasi untuk

- Mendaftarkan pelanggan.
- Mencari data pelanggan.
- Menghubungkan pelanggan dengan transaksi.
- Membantu proses penjualan.

Untuk MVP, kedua pengguna menggunakan interface operasional yang sama. Sistem akun dan pembagian hak akses dapat dikembangkan sesuai kebutuhan operasional.

---

# 4. APPLICATION STRUCTURE

Aplikasi dibagi menjadi dua modul utama.

```text
PALS COFFEMATE
│
├── Cashier
│   ├── Menu Catalog
│   ├── Menu Options
│   ├── Shopping Cart
│   ├── Customer Selection
│   ├── Payment
│   ├── Receipt
│   └── Transaction History
│
└── Customer Registration
    ├── Registration Form
    ├── Customer Validation
    └── Customer Search
```

## 4.1 Navigasi Utama

Header aplikasi menampilkan

- Logo Pals Coffemate.
- Cashier.
- Registration.

Halaman awal aplikasi adalah **Cashier**.

Riwayat transaksi dapat diakses melalui tombol **Riwayat Transaksi** di halaman Cashier.

---

# 5. BRAND IDENTITY

## 5.1 Logo

Gunakan logo resmi yang telah diberikan.

**Nama file referensi**

`pals logo.png`

Logo memiliki karakter visual hijau gelap, tulisan PALS COFFEMATE berwarna putih, serta elemen garis bergelombang.

### Penempatan Logo

- Header aplikasi.
- Halaman Customer Registration.
- Halaman awal jika diperlukan.
- Struk transaksi.
- Favicon menggunakan versi ikon yang sesuai.

### Ketentuan Logo

- Pertahankan proporsi asli.
- Jangan meregangkan gambar.
- Gunakan ukuran yang tetap terbaca.
- Hindari cropping yang memotong tulisan logo.
- Sediakan versi cetak yang sesuai untuk printer thermal.

## 5.2 Color Palette

| Elemen | Warna | HEX |
|---|---|---|
| Primary | Forest Green | `#095D40` |
| Brand Dark | Dark Green | `#123329` |
| Primary Hover | Deep Green | `#06452F` |
| Background | Off White | `#F7F9F7` |
| Surface | White | `#FFFFFF` |
| Accent | Light Green | `#E4F1EA` |
| Text Primary | Dark Charcoal | `#17251E` |
| Text Secondary | Gray Green | `#64746B` |
| Border | Light Gray | `#DCE5DF` |
| Success | Green | `#16804A` |
| Warning | Amber | `#B7791F` |
| Error | Red | `#C43D3D` |

## 5.3 Typography

Font utama menggunakan **Inter**.

| Elemen | Ukuran |
|---|---|
| Page Title | 24–32 px |
| Section Title | 18–24 px |
| Menu Name | 16–18 px |
| Body Text | 14–16 px |
| Button | 14–16 px |
| Total Payment | 24–32 px |

## 5.4 Design Style

- Minimalis.
- Modern.
- Clean.
- Tombol mudah ditekan.
- Card menu sederhana.
- Sudut kartu dan tombol 10–14 px.
- Bayangan tipis.
- Animasi ringan.
- Informasi harga mudah terlihat.
- Tombol utama menggunakan warna `#095D40`.

---

# 6. CUSTOMER REGISTRATION

## 6.1 Deskripsi

Customer Registration digunakan untuk mencatat informasi pelanggan Pals Coffemate.

Data pelanggan dapat digunakan untuk mengidentifikasi pelanggan saat transaksi dan mendukung pengembangan program loyalitas di masa depan.

## 6.2 Input Fields

Terdapat empat kolom utama.

| No. | Field | Tipe | Wajib | Keterangan |
|---|---|---|---|---|
| 1 | Nama Customer | Text | Ya | Nama lengkap pelanggan |
| 2 | Nama Panggilan | Text | Ya | Nama yang digunakan sehari-hari |
| 3 | No. Handphone | Telephone | Ya | Nomor telepon pelanggan |
| 4 | Birthday | Date | Ya | Tanggal lahir pelanggan |

## 6.3 UI Registration

```text
┌────────────────────────────────────────┐
│            PALS COFFEMATE              │
│                [LOGO]                  │
│                                        │
│          Customer Registration         │
│                                        │
│ Nama Customer                          │
│ [__________________________________]   │
│                                        │
│ Nama Panggilan                         │
│ [__________________________________]   │
│                                        │
│ No. Handphone                          │
│ [__________________________________]   │
│                                        │
│ Birthday                               │
│ [______________________________ 📅 ]   │
│                                        │
│ [ RESET ]           [ SIMPAN ]         │
└────────────────────────────────────────┘
```

## 6.4 Functional Requirements

### FR-REG-01 — Input Customer

Sistem menyediakan form untuk memasukkan empat data pelanggan.

### FR-REG-02 — Validation

Sistem memvalidasi data sebelum menyimpan.

Aturan validasi

- Nama Customer tidak boleh kosong.
- Nama Panggilan tidak boleh kosong.
- No. Handphone harus memiliki format yang valid.
- Tanggal lahir tidak boleh melebihi tanggal hari ini.
- Spasi tambahan pada nama di awal dan akhir dihapus.

### FR-REG-03 — Duplicate Customer

Sistem memeriksa nomor handphone yang sudah terdaftar.

Contoh

Jika nomor `081234567890` sudah terdaftar, sistem menampilkan pesan

**Nomor handphone sudah terdaftar.**

Kasir dapat membuka data pelanggan yang sudah ada.

Nomor dengan awalan `08` dan `+628` yang merujuk pada nomor Indonesia yang sama harus dianggap sebagai satu nomor setelah penyeragaman format.

### FR-REG-04 — Save Customer

Ketika tombol Simpan ditekan

1. Sistem memvalidasi form.
2. Sistem memeriksa nomor duplikat.
3. Sistem menyimpan data.
4. Sistem menampilkan notifikasi berhasil.
5. Form dikosongkan setelah penyimpanan berhasil.

### FR-REG-05 — Reset Form

Tombol Reset menghapus isi form yang belum disimpan.

### FR-REG-06 — Customer Search

Pencarian pelanggan tersedia berdasarkan

- Nama Customer.
- Nama Panggilan.
- No. Handphone.

### FR-REG-07 — Customer Selection

Kasir dapat memilih pelanggan yang sudah terdaftar untuk dihubungkan dengan transaksi.

Transaksi tetap dapat dilakukan tanpa memilih pelanggan.

---

# 7. CASHIER MODULE

## 7.1 Deskripsi

Cashier merupakan halaman utama untuk memproses penjualan minuman.

Fitur utama

- Kategori menu.
- Daftar minuman.
- Harga menu.
- Pilihan Hot dan Iced.
- Pilihan ukuran cup.
- Extra Espresso Shot.
- Quantity.
- Shopping Cart.
- Payment.
- Receipt.
- Transaction History.

## 7.2 Menu Categories

Terdapat tiga kategori.

1. Milkhy Ways.
2. Manual Brew.
3. Black Coffee.

---

# 8. MASTER MENU & PRICING

Semua harga berikut menggunakan Rupiah.

## 8.1 Milkhy Ways

| Menu | Temperature | Ukuran | Harga | Extra Shot |
|---|---|---|---:|---|
| Mont Blanc | Iced | 240 ml | Rp23.000 | Tidak |
| Latte | Hot / Iced | 240 ml | Rp18.000 | 0–3 |
| Cappuccino | Hot / Iced | 240 ml | Rp18.000 | 0–3 |
| Pals Kopsu | Iced | 240 ml | Rp15.000 | 0–3 |
| Pals Kopsu | Iced | 500 ml | **Rp26.000** | 0–3 |
| Pals Kopsuga | Iced | 240 ml | Rp18.000 | 0–3 |
| Pals Kopsuga | Iced | 500 ml | **Rp28.000** | 0–3 |

### Aturan Milkhy Ways

**Mont Blanc**

- Hanya Iced.
- Ukuran Small 240 ml.
- Harga Rp23.000.
- Tidak memiliki pilihan extra shot.

**Latte**

- Hot dan Iced.
- Ukuran Small 240 ml.
- Harga Rp18.000.
- Mendukung tambahan 0–3 espresso shot.

**Cappuccino**

- Hot dan Iced.
- Ukuran Small 240 ml.
- Harga Rp18.000.
- Mendukung tambahan 0–3 espresso shot.

**Pals Kopsu**

- Hanya Iced.
- Small 240 ml seharga Rp15.000.
- Large 500 ml seharga Rp26.000.
- Mendukung tambahan 0–3 espresso shot.

**Pals Kopsuga**

- Hanya Iced.
- Small 240 ml seharga Rp18.000.
- Large 500 ml seharga Rp28.000.
- Mendukung tambahan 0–3 espresso shot.

---

## 8.2 Manual Brew

| Menu | Temperature | Ukuran | Harga | Extra Shot |
|---|---|---|---:|---|
| V60 | Hot | 240 ml | Rp20.000 | Tidak |
| Japanese | Iced | 240 ml | Rp20.000 | Tidak |

### Aturan Manual Brew

**V60**

- Hanya Hot.
- Ukuran Small.
- Harga Rp20.000.

**Japanese**

- Hanya Iced.
- Ukuran Small.
- Harga Rp20.000.

Kategori Manual Brew tidak memiliki opsi extra espresso shot.

---

## 8.3 Black Coffee

| Menu | Temperature | Ukuran | Harga | Extra Shot |
|---|---|---|---:|---|
| Espresso | Hot | Small* | Rp8.000 | Tidak |
| Americano | Hot / Iced | 240 ml | Rp12.000 | Tidak |
| Long Black | Hot / Iced | 240 ml | Rp12.000 | Tidak |
| Black Iced | Iced | 240 ml | **Rp15.000** | Tidak |

### Aturan Black Coffee

**Espresso**

- Hanya Hot.
- Harga Rp8.000.
- Tidak memiliki pilihan ukuran.
- Disajikan sesuai resep espresso coffeeshop.

**Americano**

- Hot dan Iced.
- Ukuran Small 240 ml.
- Harga Rp12.000.

**Long Black**

- Hot dan Iced.
- Ukuran Small 240 ml.
- Harga Rp12.000.

**Black Iced**

- Hanya Iced.
- Ukuran Small 240 ml.
- Harga Rp15.000.

Kategori Black Coffee tidak memiliki opsi tambahan espresso shot dalam MVP.

\* Espresso menggunakan ukuran penyajian sesuai resep. Sistem tidak menetapkan volume espresso sebesar 240 ml.

---

# 9. CUP SIZE CONFIGURATION

## 9.1 Ukuran Cup

| Size | Volume |
|---|---|
| Small | 240 ml |
| Large | 500 ml |

## 9.2 Business Rules

Menu yang mendukung pilihan ukuran

- Pals Kopsu.
- Pals Kopsuga.

Menu lainnya menggunakan ukuran Small atau ukuran penyajian tetap.

Untuk menu yang hanya memiliki satu ukuran, pilihan ukuran otomatis ditetapkan dan tidak memerlukan tindakan kasir.

## 9.3 Size Display

Contoh tampilan Pals Kopsu

```text
Cup Size

[ Small 240 ml ]  [ Large 500 ml ]

Rp15.000           Rp26.000
```

Contoh tampilan Pals Kopsuga

```text
Cup Size

[ Small 240 ml ]  [ Large 500 ml ]

Rp18.000           Rp28.000
```

---

# 10. TEMPERATURE CONFIGURATION

## 10.1 Temperature Options

Terdapat dua pilihan temperature.

- Hot.
- Iced.

## 10.2 Menu Temperature Matrix

| Menu | Hot | Iced |
|---|:---:|:---:|
| Mont Blanc | ✗ | ✓ |
| Latte | ✓ | ✓ |
| Cappuccino | ✓ | ✓ |
| Pals Kopsu | ✗ | ✓ |
| Pals Kopsuga | ✗ | ✓ |
| V60 | ✓ | ✗ |
| Japanese | ✗ | ✓ |
| Espresso | ✓ | ✗ |
| Americano | ✓ | ✓ |
| Long Black | ✓ | ✓ |
| Black Iced | ✗ | ✓ |

## 10.3 Functional Rules

Jika menu memiliki dua temperature

- Sistem menampilkan Hot dan Iced.
- Kasir memilih salah satu sebelum menambahkan item ke keranjang.

Jika menu memiliki satu temperature

- Sistem mengisi temperature secara otomatis.
- Pilihan yang tidak tersedia tidak ditampilkan.

---

# 11. EXTRA ESPRESSO SHOT

## 11.1 Harga Tambahan

Harga tambahan espresso adalah **Rp6.000 per shot**.

| Jumlah Extra Shot | Harga Tambahan |
|---|---:|
| 0 | Rp0 |
| 1 | Rp6.000 |
| 2 | Rp12.000 |
| 3 | Rp18.000 |

## 11.2 Menu yang Mendukung Extra Shot

| Menu | Extra Shot |
|---|---|
| Mont Blanc | Tidak |
| Latte | Ya |
| Cappuccino | Ya |
| Pals Kopsu | Ya |
| Pals Kopsuga | Ya |
| V60 | Tidak |
| Japanese | Tidak |
| Espresso | Tidak |
| Americano | Tidak |
| Long Black | Tidak |
| Black Iced | Tidak |

## 11.3 UI Extra Shot

```text
Extra Espresso Shot

[ 0 ] [ 1 ] [ 2 ] [ 3 ]
```

Pilihan default adalah 0.

## 11.4 Price Calculation

**Harga Item = Harga Menu + (Jumlah Extra Shot × Rp6.000)**

Contoh

| Menu | Harga Dasar | Extra Shot | Harga Akhir |
|---|---:|---:|---:|
| Latte | Rp18.000 | 1 | Rp24.000 |
| Latte | Rp18.000 | 2 | Rp30.000 |
| Cappuccino | Rp18.000 | 3 | Rp36.000 |
| Pals Kopsu 240 ml | Rp15.000 | 1 | Rp21.000 |
| Pals Kopsu 500 ml | Rp26.000 | 2 | Rp38.000 |
| Pals Kopsuga 500 ml | Rp28.000 | 3 | Rp46.000 |

---

# 12. CASHIER INTERFACE

## 12.1 Desktop Layout

Halaman Cashier dibagi menjadi dua area.

**Area kiri**

- Kategori menu.
- Daftar menu.
- Harga.
- Pilihan minuman.

**Area kanan**

- Current Order.
- Daftar item.
- Quantity.
- Subtotal.
- Total.
- Pembayaran.

```text
┌──────────────────────────────────────────────────────────────────┐
│ [LOGO] PALS COFFEMATE      Cashier    Registration                │
├────────────────────────────────────────┬─────────────────────────┤
│                                        │ CURRENT ORDER           │
│ [Milkhy Ways] [Manual Brew] [Black]     │                         │
│                                        │ Customer                │
│ ┌───────────────┐ ┌───────────────┐    │ [ Cari Customer ]       │
│ │ Mont Blanc    │ │ Latte         │    │                         │
│ │ Rp23.000      │ │ Rp18.000      │    │ Latte                   │
│ └───────────────┘ └───────────────┘    │ Iced · Small            │
│                                        │ + 1 Shot                │
│ ┌───────────────┐ ┌───────────────┐    │ Rp24.000                │
│ │ Cappuccino    │ │ Pals Kopsu    │    │ [-] 1 [+]               │
│ │ Rp18.000      │ │ Rp15.000      │    │                         │
│ └───────────────┘ └───────────────┘    │ V60                     │
│                                        │ Hot · Small             │
│ ┌───────────────┐                      │ Rp20.000                │
│ │ Pals Kopsuga  │                      │ [-] 1 [+]               │
│ │ Rp18.000      │                      │                         │
│ └───────────────┘                      ├─────────────────────────┤
│                                        │ Total       Rp44.000    │
│                                        │                         │
│                                        │ [ BAYAR SEKARANG ]      │
│                                        │                         │
│                                        │ [ Riwayat Transaksi ]   │
└────────────────────────────────────────┴─────────────────────────┘
```

## 12.2 Menu Card

Setiap card menampilkan

- Nama minuman.
- Harga.
- Temperature yang tersedia.
- Ukuran jika relevan.
- Tombol atau area card yang dapat ditekan.

Contoh

```text
┌─────────────────────────┐
│ LATTE                   │
│                         │
│ Hot / Iced              │
│ Small · 240 ml          │
│                         │
│ Rp18.000                │
│                 [ + ]   │
└─────────────────────────┘
```

Menu dengan dua ukuran dapat menampilkan harga mulai dari.

Contoh

**Pals Kopsu**

Mulai Rp15.000

## 12.3 Category Navigation

Kategori aktif menggunakan warna hijau utama.

```text
[ MILKHY WAYS ] [ MANUAL BREW ] [ BLACK COFFEE ]
```

Ketika kategori ditekan, daftar menu berubah secara langsung.

---

# 13. MENU CONFIGURATION MODAL

## 13.1 Contoh Latte

```text
┌───────────────────────────────────┐
│ LATTE                         [×] │
│ Rp18.000                          │
│                                   │
│ Temperature                       │
│ [ HOT ]        [ ICED ]           │
│                                   │
│ Cup Size                          │
│ Small · 240 ml                    │
│                                   │
│ Extra Espresso                    │
│ [ 0 ] [ 1 ] [ 2 ] [ 3 ]             │
│                                   │
│ Quantity                          │
│ [ - ]          1          [ + ]   │
│                                   │
│ Total                 Rp18.000    │
│                                   │
│       [ ADD TO ORDER ]            │
└───────────────────────────────────┘
```

## 13.2 Contoh Pals Kopsu

```text
┌───────────────────────────────────┐
│ PALS KOPSU                    [×] │
│                                   │
│ Temperature                       │
│ Iced                              │
│                                   │
│ Cup Size                          │
│ [ 240 ml ]        [ 500 ml ]      │
│ Rp15.000           Rp26.000       │
│                                   │
│ Extra Espresso                    │
│ [ 0 ] [ 1 ] [ 2 ] [ 3 ]             │
│                                   │
│ Quantity                          │
│ [ - ]          1          [ + ]   │
│                                   │
│ Total                 Rp26.000    │
│                                   │
│        [ ADD TO ORDER ]           │
└───────────────────────────────────┘
```

Contoh di atas menampilkan kondisi ketika ukuran 500 ml dipilih.

## 13.3 Contoh Pals Kopsuga

```text
┌───────────────────────────────────┐
│ PALS KOPSUGA                  [×] │
│                                   │
│ Temperature                       │
│ Iced                              │
│                                   │
│ Cup Size                          │
│ [ 240 ml ]        [ 500 ml ]      │
│ Rp18.000           Rp28.000       │
│                                   │
│ Extra Espresso                    │
│ [ 0 ] [ 1 ] [ 2 ] [ 3 ]             │
│                                   │
│ Quantity                          │
│ [ - ]          1          [ + ]   │
│                                   │
│ Total                 Rp28.000    │
│                                   │
│        [ ADD TO ORDER ]           │
└───────────────────────────────────┘
```

## 13.4 Modal Behavior

- Harga diperbarui otomatis ketika pilihan berubah.
- Pilihan aktif berwarna hijau.
- Quantity minimal 1.
- Menu dengan satu temperature otomatis menggunakan temperature tersebut.
- Menu dengan satu ukuran otomatis menggunakan ukuran tersebut.
- Extra shot hanya muncul pada menu yang mendukungnya.
- Tombol Add to Order memasukkan item ke keranjang.
- Modal tertutup setelah item berhasil ditambahkan.

---

# 14. SHOPPING CART

## 14.1 Deskripsi

Shopping Cart menampilkan seluruh minuman yang sedang dipesan.

## 14.2 Informasi Item

Setiap item menampilkan

- Nama menu.
- Temperature.
- Ukuran.
- Extra shot.
- Harga satuan.
- Quantity.
- Subtotal.

## 14.3 Cart Features

### Add Item

Menambahkan minuman ke keranjang.

### Increase Quantity

Menambah jumlah minuman.

### Decrease Quantity

Mengurangi jumlah minuman.

### Edit Item

Mengubah pilihan temperature, ukuran, atau extra shot sesuai aturan menu.

### Remove Item

Menghapus item dari keranjang.

### Clear Cart

Menghapus seluruh pesanan setelah kasir mengonfirmasi tindakan tersebut.

### Merge Duplicate Items

Jika dua item memiliki konfigurasi yang sama, sistem menggabungkan quantity.

Contoh

Latte Iced Small + 1 Shot

dan

Latte Iced Small + 1 Shot

digabung menjadi

Latte Iced Small + 1 Shot × 2.

Latte Hot dan Latte Iced tetap menjadi item terpisah.

## 14.4 Cart Example

| Menu | Qty | Subtotal |
|---|---:|---:|
| Latte Iced + 1 Shot | 1 | Rp24.000 |
| Pals Kopsu 500 ml | 1 | Rp26.000 |
| V60 Hot | 2 | Rp40.000 |
| Black Iced | 1 | Rp15.000 |
| **Total** | **5** | **Rp105.000** |

## 14.5 Calculation Rules

**Harga Satuan = Harga Varian + Harga Extra Shot**

**Subtotal = Harga Satuan × Quantity**

**Total = Jumlah Seluruh Subtotal**

Harga dihitung dalam bilangan bulat Rupiah.

---

# 15. CUSTOMER SELECTION IN CASHIER

## 15.1 Tujuan

Menghubungkan transaksi dengan pelanggan yang sudah terdaftar.

## 15.2 Flow

1. Kasir menekan Cari Customer.
2. Kasir memasukkan nama atau nomor handphone.
3. Sistem menampilkan hasil pencarian.
4. Kasir memilih pelanggan.
5. Pelanggan terhubung dengan transaksi.

## 15.3 Display

```text
Customer

Nama       : Andi
Panggilan  : Andi

[ Ganti Customer ] [ Lepas Customer ]
```

## 15.4 Rules

- Customer bersifat opsional saat transaksi.
- Kasir dapat melepas pilihan customer.
- Data lengkap pelanggan tidak perlu tampil pada struk.
- Jika pelanggan belum terdaftar, kasir dapat membuka Registration.
- Pesanan yang sedang berlangsung tetap dipertahankan ketika membuka form registrasi.

---

# 16. PAYMENT MODULE

## 16.1 Metode Pembayaran

MVP mendukung tiga metode.

| Metode | Keterangan |
|---|---|
| Cash | Pembayaran tunai |
| QRIS | Pembayaran melalui QRIS yang dikonfirmasi kasir |
| Transfer | Pembayaran transfer yang dikonfirmasi kasir |

## 16.2 Payment Interface

```text
┌───────────────────────────────────┐
│ PAYMENT                       [×] │
│                                   │
│ Total Payment                     │
│ Rp105.000                         │
│                                   │
│ Metode Pembayaran                 │
│                                   │
│ [ CASH ] [ QRIS ] [ TRANSFER ]    │
│                                   │
│ Uang Diterima                     │
│ [ Rp________________________ ]    │
│                                   │
│ Kembalian                         │
│ Rp___________________________     │
│                                   │
│      [ COMPLETE TRANSACTION ]     │
└───────────────────────────────────┘
```

## 16.3 Cash Payment

Kasir memasukkan nominal uang yang diterima.

Sistem menghitung

**Kembalian = Uang Diterima − Total Pembayaran**

### Contoh

| Keterangan | Nominal |
|---|---:|
| Total | Rp105.000 |
| Uang diterima | Rp150.000 |
| Kembalian | Rp45.000 |

### Validasi

- Nominal diterima harus berupa angka.
- Nominal tidak boleh negatif.
- Nominal harus sama atau lebih besar dari total.
- Jika uang kurang, tombol penyelesaian transaksi dinonaktifkan.

### Quick Cash Buttons

Untuk mempercepat input, tersedia tombol nominal yang relevan.

Contoh

- Uang Pas.
- Rp50.000.
- Rp100.000.
- Rp150.000.
- Rp200.000.

Tombol nominal di bawah total dapat disembunyikan.

## 16.4 QRIS Payment

Alur

1. Kasir memilih QRIS.
2. Pelanggan membayar melalui QRIS coffeeshop.
3. Kasir memeriksa pembayaran pada sarana penerimaan yang digunakan.
4. Kasir mengonfirmasi pembayaran.
5. Sistem menyimpan transaksi.

Integrasi otomatis dengan penyedia QRIS berada di luar MVP.

## 16.5 Transfer Payment

Alur

1. Kasir memilih Transfer.
2. Pelanggan melakukan transfer.
3. Kasir memeriksa penerimaan dana.
4. Kasir mengonfirmasi pembayaran.
5. Sistem menyimpan transaksi.

## 16.6 Transaction Completion

Ketika transaksi berhasil

- Nomor transaksi dibuat.
- Data transaksi disimpan.
- Detail item disimpan.
- Metode pembayaran disimpan.
- Waktu transaksi disimpan.
- Struk ditampilkan.
- Kasir dapat memulai transaksi baru.

Jika penyimpanan gagal, keranjang tetap dipertahankan dan sistem menampilkan informasi kegagalan.

---

# 17. RECEIPT

## 17.1 Deskripsi

Setelah transaksi selesai, aplikasi menampilkan struk penjualan.

## 17.2 Receipt Information

- Logo Pals Coffemate.
- Nama coffeeshop.
- Nomor transaksi.
- Tanggal.
- Waktu.
- Daftar minuman.
- Temperature.
- Ukuran.
- Extra shot.
- Quantity.
- Harga.
- Subtotal.
- Total.
- Metode pembayaran.
- Uang diterima.
- Kembalian.

Informasi uang diterima dan kembalian hanya ditampilkan untuk Cash.

## 17.3 Receipt Example

```text
          PALS COFFEMATE
       --------------------
       No. TRX-000001
       20/12/2026 14:30
       --------------------

       Latte
       Iced · Small · 1 Shot
       1 x Rp24.000
                    Rp24.000

       Pals Kopsu
       Iced · 500 ml
       1 x Rp26.000
                    Rp26.000

       V60
       Hot · Small
       2 x Rp20.000
                    Rp40.000

       Black Iced
       1 x Rp15.000
                    Rp15.000

       --------------------
       TOTAL       Rp105.000
       CASH        Rp150.000
       KEMBALIAN    Rp45.000
       --------------------

         Thank You!
         Pals Coffemate
```

## 17.4 Print Receipt

Aplikasi menyediakan tombol

**Print Receipt**

Sistem menggunakan fitur cetak browser.

Target format

- Thermal 58 mm.
- Thermal 80 mm.
- Printer biasa melalui browser.

Ukuran cetak perlu diuji pada printer yang digunakan coffeeshop.

## 17.5 Reprint Receipt

Kasir dapat mencetak ulang struk melalui riwayat transaksi.

Pencetakan ulang tidak membuat transaksi baru.

---

# 18. TRANSACTION HISTORY

## 18.1 Deskripsi

Riwayat transaksi tersedia melalui halaman Cashier.

## 18.2 Information

| No. Transaksi | Waktu | Metode | Total |
|---|---|---|---:|
| TRX-000001 | 10:15 | Cash | Rp38.000 |
| TRX-000002 | 10:23 | QRIS | Rp23.000 |
| TRX-000003 | 10:35 | Transfer | Rp45.000 |

## 18.3 Features

- Melihat transaksi hari ini.
- Memilih tanggal transaksi.
- Melihat detail transaksi.
- Mencetak ulang struk.
- Melihat total penjualan berdasarkan tanggal.

## 18.4 Daily Sales Summary

Contoh

```text
Ringkasan Hari Ini

Total Transaksi       25
Total Penjualan       Rp675.000

Cash                  Rp285.000
QRIS                  Rp310.000
Transfer              Rp80.000
```

Total penjualan dihitung dari transaksi yang berhasil disimpan.

## 18.5 Transaction Detail

Detail transaksi menampilkan informasi yang tersimpan ketika transaksi dibuat.

Perubahan harga menu pada masa depan tidak mengubah transaksi lama.

---

# 19. RESPONSIVE DESIGN

## 19.1 Desktop

Target penggunaan utama.

- Menu berbentuk grid.
- Cart berada di sisi kanan.
- Total pembayaran selalu mudah terlihat.
- Navigasi horizontal.

## 19.2 Tablet

- Grid menu menyesuaikan lebar layar.
- Cart berada di kanan jika tersedia ruang.
- Pada layar sempit, cart dapat dibuka melalui panel.
- Tombol nyaman digunakan dengan sentuhan.

## 19.3 Smartphone

- Menu dua kolom jika lebar layar mencukupi.
- Navigasi ringkas.
- Tombol keranjang tetap mudah diakses.
- Pembayaran menggunakan halaman atau panel khusus.
- Form registrasi menggunakan satu kolom.

## 19.4 Responsive Requirements

- Tidak ada horizontal scrolling pada layar umum.
- Teks tidak terpotong.
- Tombol utama mudah ditekan.
- Modal menyesuaikan tinggi layar.
- Keyboard perangkat tidak menutupi input aktif.

---

# 20. DATA REQUIREMENTS

## 20.1 Customer Table

Nama tabel `customers`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| full_name | String | Nama lengkap |
| nickname | String | Nama panggilan |
| phone | String | Nomor handphone yang diseragamkan |
| birthday | Date | Tanggal lahir |
| created_at | Timestamp | Waktu registrasi |
| updated_at | Timestamp | Waktu perubahan |

Nomor handphone disimpan sebagai teks agar angka nol dan tanda `+` tidak hilang.

Kolom phone menggunakan batasan unik setelah format diseragamkan.

## 20.2 Menu Category Table

Nama tabel `menu_categories`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| name | String | Nama kategori |
| sort_order | Integer | Urutan tampilan |
| is_active | Boolean | Status kategori |

Data awal

- Milkhy Ways.
- Manual Brew.
- Black Coffee.

## 20.3 Menu Table

Nama tabel `menus`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| category_id | UUID | Relasi kategori |
| name | String | Nama minuman |
| extra_shot_enabled | Boolean | Extra shot tersedia |
| is_active | Boolean | Status menu |
| sort_order | Integer | Urutan menu |
| created_at | Timestamp | Waktu dibuat |

## 20.4 Menu Variant Table

Nama tabel `menu_variants`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| menu_id | UUID | Relasi menu |
| temperature | String | HOT atau ICED |
| size_ml | Integer, nullable | Volume cup |
| price | Integer | Harga Rupiah |
| is_active | Boolean | Status varian |

Untuk Espresso, `size_ml` dapat kosong karena mengikuti ukuran penyajian resep.

Contoh data

| Menu | Temperature | Size | Price |
|---|---|---:|---:|
| Latte | HOT | 240 | 18000 |
| Latte | ICED | 240 | 18000 |
| Pals Kopsu | ICED | 240 | 15000 |
| Pals Kopsu | ICED | 500 | 26000 |
| Pals Kopsuga | ICED | 240 | 18000 |
| Pals Kopsuga | ICED | 500 | 28000 |
| Black Iced | ICED | 240 | 15000 |

Setiap kombinasi menu, temperature, dan ukuran harus unik.

## 20.5 Application Settings

Nama tabel `app_settings`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| key | String | Nama pengaturan |
| value | String | Nilai pengaturan |

Contoh

| Key | Value |
|---|---|
| business_name | Pals Coffemate |
| currency | IDR |
| extra_shot_price | 6000 |

Zona waktu operasional ditetapkan sesuai lokasi coffeeshop saat deployment.

## 20.6 Transaction Table

Nama tabel `transactions`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| transaction_number | String | Nomor unik |
| customer_id | UUID, nullable | Pelanggan |
| total | Integer | Total Rupiah |
| payment_method | String | CASH, QRIS, TRANSFER |
| amount_received | Integer, nullable | Uang tunai diterima |
| change_amount | Integer, nullable | Kembalian |
| status | String | Status transaksi |
| request_id | String | Identitas permintaan transaksi unik |
| created_at | Timestamp | Waktu transaksi |

## 20.7 Transaction Items Table

Nama tabel `transaction_items`.

| Field | Type | Keterangan |
|---|---|---|
| id | UUID | Primary key |
| transaction_id | UUID | Relasi transaksi |
| menu_id | UUID | Relasi menu |
| variant_id | UUID | Relasi varian |
| menu_name | String | Nama saat transaksi |
| temperature | String | Hot atau Iced |
| size_ml | Integer, nullable | Volume |
| extra_shots | Integer | Jumlah shot |
| base_price | Integer | Harga varian |
| extra_shot_price | Integer | Total biaya extra shot per unit |
| unit_price | Integer | Harga satuan akhir |
| quantity | Integer | Jumlah |
| subtotal | Integer | Subtotal |

Nama dan harga disimpan sebagai catatan transaksi agar riwayat tetap sesuai ketika menu berubah.

---

# 21. BUSINESS RULES

| ID | Aturan |
|---|---|
| BR-01 | Setiap transaksi memiliki nomor unik. |
| BR-02 | Transaksi dapat dilakukan tanpa customer. |
| BR-03 | Nomor handphone customer tidak boleh duplikat setelah diseragamkan. |
| BR-04 | Menu hanya menerima temperature yang tersedia. |
| BR-05 | Mont Blanc hanya Iced. |
| BR-06 | Espresso hanya Hot. |
| BR-07 | V60 hanya Hot. |
| BR-08 | Japanese hanya Iced. |
| BR-09 | Pals Kopsu dan Pals Kopsuga hanya Iced. |
| BR-10 | Extra shot hanya tersedia pada menu Milkhy Ways kecuali Mont Blanc. |
| BR-11 | Extra shot maksimal 3 per minuman. |
| BR-12 | Harga extra shot Rp6.000 per shot. |
| BR-13 | Pals Kopsu 240 ml berharga Rp15.000. |
| BR-14 | Pals Kopsu 500 ml berharga Rp26.000. |
| BR-15 | Pals Kopsuga 240 ml berharga Rp18.000. |
| BR-16 | Pals Kopsuga 500 ml berharga Rp28.000. |
| BR-17 | Black Iced berharga Rp15.000. |
| BR-18 | Quantity minimal 1. |
| BR-19 | Keranjang kosong tidak dapat dibayar. |
| BR-20 | Harga transaksi dihitung dari konfigurasi menu yang berlaku. |
| BR-21 | Pembayaran Cash harus mencukupi total. |
| BR-22 | Transaksi yang sama tidak boleh tercatat dua kali. |
| BR-23 | Struk hanya dibuat setelah transaksi tersimpan. |
| BR-24 | Cetak ulang struk tidak mengubah data transaksi. |
| BR-25 | Total harga menggunakan bilangan bulat Rupiah. |

---

# 22. TECHNICAL ARCHITECTURE

## 22.1 Recommended Technology Stack

| Komponen | Teknologi |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Node.js |
| Backend Framework | Express |
| Database | PostgreSQL |
| ORM | Prisma |
| Icons | Lucide |
| Receipt | Browser Print |
| Deployment | Web Hosting + Database |

Stack ini merupakan rekomendasi awal untuk menjaga struktur pengembangan tetap sederhana dan mudah dirawat.

## 22.2 Architecture Diagram

```text
┌──────────────────────────┐
│       WEB BROWSER        │
│                          │
│  Cashier                 │
│  Registration            │
│  Payment                 │
│  Transaction History    │
└─────────────┬────────────┘
              │
              ▼
┌──────────────────────────┐
│       BACKEND API        │
│                          │
│  Customer Service        │
│  Menu Service            │
│  Transaction Service     │
│  Payment Calculation     │
└─────────────┬────────────┘
              │
              ▼
┌──────────────────────────┐
│       POSTGRESQL         │
│                          │
│  Customers               │
│  Categories              │
│  Menus                   │
│  Menu Variants           │
│  Transactions            │
│  Transaction Items       │
└──────────────────────────┘
```

## 22.3 Suggested Project Structure

```text
pals-coffemate/
│
├── frontend/
│   ├── public/
│   │   └── pals-logo.png
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── MenuCard.jsx
│   │   │   ├── MenuModal.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── PaymentModal.jsx
│   │   │   └── Receipt.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Cashier.jsx
│   │   │   └── Registration.jsx
│   │   │
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── styles/
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── validators/
│   │
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   │
│   └── package.json
│
└── README.md
```

---

# 23. API REQUIREMENTS

## 23.1 Customer API

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/customers` | Registrasi customer |
| GET | `/api/customers` | Pencarian customer |
| GET | `/api/customers/:id` | Detail customer |

## 23.2 Menu API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/categories` | Daftar kategori |
| GET | `/api/menus` | Daftar menu |
| GET | `/api/menus/:id` | Detail menu dan varian |

## 23.3 Transaction API

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/transactions` | Simpan transaksi |
| GET | `/api/transactions` | Riwayat transaksi |
| GET | `/api/transactions/:id` | Detail transaksi |
| GET | `/api/transactions/summary` | Ringkasan penjualan |

## 23.4 Transaction Validation

Saat transaksi dikirim

- Backend memeriksa menu dan varian.
- Backend memeriksa jumlah extra shot.
- Backend menghitung harga berdasarkan database.
- Backend memeriksa quantity.
- Backend memeriksa pembayaran tunai.
- Backend menyimpan transaksi dan detail secara bersamaan.
- Backend menggunakan identitas permintaan untuk mencegah penyimpanan ganda ketika permintaan diulang.

Jika harga berubah sejak pesanan dibuat, sistem memberi tahu kasir sebelum transaksi dikonfirmasi dengan total baru.

---

# 24. PERFORMANCE REQUIREMENTS

| Aspek | Target |
|---|---|
| Initial Page Load | ≤ 2 detik pada koneksi stabil |
| Interaksi lokal | ≤ 300 ms |
| Perhitungan total | Langsung diperbarui |
| Pergantian kategori | Langsung setelah menu tersedia |
| Input satu minuman | ≤ 10 detik sebagai target operasional |
| Registrasi customer | ≤ 30 detik sebagai target operasional |

Target perlu diuji pada perangkat dan jaringan yang digunakan coffeeshop.

## 24.1 Performance Guidelines

- Gunakan komponen UI ringan.
- Hindari gambar menu berukuran besar.
- Muat daftar menu saat aplikasi dibuka.
- Perbarui total langsung pada tampilan.
- Batasi permintaan pencarian ketika pengguna sedang mengetik.
- Tampilkan indikator proses saat menyimpan transaksi.

---

# 25. DATA PRIVACY & RELIABILITY

## 25.1 Data Privacy

Data pelanggan digunakan untuk kebutuhan operasional yang disetujui.

Informasi pelanggan tidak ditampilkan pada halaman publik atau struk secara lengkap.

Penyimpanan data ulang tahun dan nomor handphone perlu disertai penjelasan tujuan pengumpulan kepada pelanggan.

## 25.2 Data Reliability

- Transaksi baru dinyatakan berhasil setelah tersimpan.
- Transaksi dan detail item disimpan dalam satu proses database.
- Jika penyimpanan gagal, data pesanan tetap tersedia di layar.
- Tombol penyelesaian dinonaktifkan selama proses berlangsung.
- Pengulangan permintaan menggunakan identitas transaksi yang sama agar tidak membuat catatan ganda.
- Database memiliki proses pencadangan berkala untuk deployment operasional.

## 25.3 Error Handling

| Kondisi | Pesan |
|---|---|
| Form kosong | Lengkapi semua kolom yang wajib diisi. |
| Nomor duplikat | Nomor handphone sudah terdaftar. |
| Birthday tidak valid | Tanggal lahir tidak boleh melebihi hari ini. |
| Keranjang kosong | Tambahkan menu terlebih dahulu. |
| Uang kurang | Nominal pembayaran masih kurang. |
| Penyimpanan gagal | Transaksi belum dapat dikonfirmasi. Periksa koneksi dan coba kembali. |
| Varian tidak tersedia | Pilihan menu tidak tersedia. |
| Harga berubah | Harga menu telah berubah. Periksa total terbaru. |

---

# 26. ACCEPTANCE CRITERIA

## 26.1 Registration Testing

| ID | Skenario | Expected Result |
|---|---|---|
| REG-01 | Mengisi empat kolom valid | Customer tersimpan |
| REG-02 | Nama kosong | Validasi muncul |
| REG-03 | Nomor tidak valid | Penyimpanan ditolak |
| REG-04 | Nomor sudah terdaftar | Customer lama ditampilkan |
| REG-05 | Birthday di masa depan | Validasi muncul |
| REG-06 | Menekan Reset | Form dikosongkan |
| REG-07 | Mencari nama customer | Hasil pencarian sesuai |

## 26.2 Menu Testing

| ID | Skenario | Expected Result |
|---|---|---|
| MENU-01 | Mont Blanc | Iced, Rp23.000 |
| MENU-02 | Latte | Hot / Iced, Rp18.000 |
| MENU-03 | Cappuccino | Hot / Iced, Rp18.000 |
| MENU-04 | Pals Kopsu Small | Rp15.000 |
| MENU-05 | Pals Kopsu Large | Rp26.000 |
| MENU-06 | Pals Kopsuga Small | Rp18.000 |
| MENU-07 | Pals Kopsuga Large | Rp28.000 |
| MENU-08 | V60 | Hot, Rp20.000 |
| MENU-09 | Japanese | Iced, Rp20.000 |
| MENU-10 | Espresso | Hot, Rp8.000 |
| MENU-11 | Americano | Hot / Iced, Rp12.000 |
| MENU-12 | Long Black | Hot / Iced, Rp12.000 |
| MENU-13 | Black Iced | Iced, Rp15.000 |

## 26.3 Extra Shot Testing

| ID | Skenario | Expected Result |
|---|---|---|
| SHOT-01 | Latte + 1 Shot | Rp24.000 |
| SHOT-02 | Latte + 2 Shot | Rp30.000 |
| SHOT-03 | Cappuccino + 3 Shot | Rp36.000 |
| SHOT-04 | Kopsu 500 ml + 1 Shot | Rp32.000 |
| SHOT-05 | Kopsuga 500 ml + 2 Shot | Rp40.000 |
| SHOT-06 | Mont Blanc | Extra shot tidak tersedia |
| SHOT-07 | V60 | Extra shot tidak tersedia |
| SHOT-08 | Memilih 4 Shot | Pilihan ditolak |

## 26.4 Cart Testing

| ID | Skenario | Expected Result |
|---|---|---|
| CART-01 | Menambah Latte | Item masuk keranjang |
| CART-02 | Quantity menjadi 2 | Subtotal diperbarui |
| CART-03 | Menghapus item | Total diperbarui |
| CART-04 | Mengubah ukuran Kopsu | Harga berubah sesuai ukuran |
| CART-05 | Menambah item identik | Quantity digabung |
| CART-06 | Menambah Latte Hot dan Iced | Dua item terpisah |
| CART-07 | Keranjang kosong | Pembayaran dinonaktifkan |

## 26.5 Payment Testing

| ID | Skenario | Expected Result |
|---|---|---|
| PAY-01 | Total Rp20.000, bayar Rp50.000 | Kembalian Rp30.000 |
| PAY-02 | Total Rp20.000, bayar Rp20.000 | Kembalian Rp0 |
| PAY-03 | Total Rp20.000, bayar Rp10.000 | Transaksi tidak diselesaikan |
| PAY-04 | QRIS dikonfirmasi | Transaksi tersimpan |
| PAY-05 | Transfer dikonfirmasi | Transaksi tersimpan |
| PAY-06 | Tombol bayar ditekan berulang | Satu transaksi tersimpan |
| PAY-07 | Penyimpanan gagal | Pesanan tetap tersedia |

## 26.6 Receipt Testing

| ID | Skenario | Expected Result |
|---|---|---|
| REC-01 | Transaksi berhasil | Struk tampil |
| REC-02 | Print Receipt | Dialog cetak terbuka |
| REC-03 | Reprint Receipt | Struk lama dapat dicetak |
| REC-04 | Cetak thermal | Informasi terbaca pada lebar yang dipilih |

## 26.7 Responsive Testing

| ID | Skenario | Expected Result |
|---|---|---|
| UI-01 | Desktop | Menu dan cart tampil berdampingan |
| UI-02 | Tablet | Layout menyesuaikan layar |
| UI-03 | Smartphone | Navigasi dan cart dapat digunakan |
| UI-04 | Form Registration | Tidak ada input terpotong |
| UI-05 | Modal Menu | Tombol utama tetap dapat diakses |

---

# 27. MVP SCOPE

## 27.1 Included Features

### Customer Registration

- Empat input customer.
- Validasi form.
- Deteksi nomor duplikat.
- Penyimpanan customer.
- Pencarian customer.

### Cashier

- Tiga kategori menu.
- Sebelas jenis minuman.
- Pilihan temperature.
- Pilihan ukuran cup.
- Extra espresso shot.
- Quantity.
- Shopping cart.
- Edit item.
- Hapus item.
- Perhitungan total.

### Payment

- Cash.
- QRIS.
- Transfer.
- Perhitungan kembalian.
- Konfirmasi transaksi.

### Receipt

- Struk transaksi.
- Print receipt.
- Reprint receipt.

### Transaction History

- Riwayat transaksi.
- Filter tanggal.
- Detail transaksi.
- Total penjualan harian.

### UI

- Logo resmi Pals Coffemate.
- Warna utama `#095D40`.
- Responsive design.
- Desktop dan tablet friendly.

## 27.2 Future Features

Fitur yang dapat dikembangkan setelah MVP stabil

- Dashboard penjualan.
- Laporan mingguan dan bulanan.
- Export laporan Excel.
- Manajemen harga melalui interface.
- Manajemen menu.
- Sistem akun staf.
- Pembagian hak akses.
- Program loyalitas.
- Promo ulang tahun.
- Pengelolaan stok bahan baku.
- Integrasi QRIS otomatis.
- Integrasi printer langsung.
- Multi-cabang.

---

# 28. DEVELOPMENT ROADMAP

| Tahap | Pekerjaan | Hasil |
|---|---|---|
| 1 | Setup project dan design system | Struktur aplikasi dan identitas visual |
| 2 | Database dan master menu | Data menu dan harga tersedia |
| 3 | Customer Registration | Registrasi dan pencarian berjalan |
| 4 | Cashier Menu | Pemilihan menu dan varian berjalan |
| 5 | Shopping Cart | Quantity, edit, dan total berjalan |
| 6 | Payment | Cash, QRIS, Transfer berjalan |
| 7 | Receipt | Struk dapat dicetak |
| 8 | Transaction History | Riwayat transaksi tersedia |
| 9 | Testing | Validasi fungsi dan tampilan |
| 10 | Deployment | Aplikasi siap diuji oleh coffeeshop |

---

# 29. PRODUCT SUCCESS METRICS

| Metric | Target Awal |
|---|---|
| Waktu input satu minuman | ≤ 10 detik |
| Waktu registrasi customer | ≤ 30 detik |
| Kombinasi varian tidak valid | 0 |
| Transaksi tercatat ganda | 0 |
| Akurasi perhitungan harga | 100% pada pengujian |
| Akurasi kembalian | 100% pada pengujian |
| Keberhasilan penyimpanan | ≥ 99,9% sebagai target operasional |

Pengukuran dilakukan melalui pengujian dan penggunaan aktual.

---

# 30. FINAL MENU PRICE LIST

Daftar harga final Pals Coffemate untuk konfigurasi awal aplikasi.

| No. | Menu | Temperature | Ukuran | Harga |
|---:|---|---|---|---:|
| 1 | Mont Blanc | Iced | 240 ml | Rp23.000 |
| 2 | Latte | Hot / Iced | 240 ml | Rp18.000 |
| 3 | Cappuccino | Hot / Iced | 240 ml | Rp18.000 |
| 4 | Pals Kopsu | Iced | 240 ml | Rp15.000 |
| 5 | Pals Kopsu | Iced | 500 ml | **Rp26.000** |
| 6 | Pals Kopsuga | Iced | 240 ml | Rp18.000 |
| 7 | Pals Kopsuga | Iced | 500 ml | **Rp28.000** |
| 8 | V60 | Hot | 240 ml | Rp20.000 |
| 9 | Japanese | Iced | 240 ml | Rp20.000 |
| 10 | Espresso | Hot | Sesuai resep | Rp8.000 |
| 11 | Americano | Hot / Iced | 240 ml | Rp12.000 |
| 12 | Long Black | Hot / Iced | 240 ml | Rp12.000 |
| 13 | Black Iced | Iced | 240 ml | **Rp15.000** |
| 14 | Extra Espresso Shot | Add-on | 1 Shot | Rp6.000 |

---

# 31. FINAL DESIGN DIRECTION

## PALS COFFEMATE

**Brand Color**

`#095D40`

**Brand Logo**

Menggunakan logo resmi Pals Coffemate yang diberikan.

**Application Style**

Minimalis, modern, responsif, dan mudah digunakan.

**Primary Experience**

Kasir dapat membuka aplikasi, memilih menu, menentukan varian, menerima pembayaran, dan mencetak struk melalui alur yang ringkas.

**Registration Experience**

Staf dapat memasukkan empat data pelanggan, menyimpan registrasi, dan mencari pelanggan yang sudah terdaftar.

**Operational Priority**

1. Kecepatan input pesanan.
2. Ketepatan pilihan menu.
3. Akurasi harga.
4. Kemudahan pembayaran.
5. Penyimpanan transaksi yang konsisten.

---

# 32. IMPLEMENTATION NOTES

Beberapa keputusan awal untuk implementasi

- Harga Pals Kopsu 500 ml adalah **Rp26.000**.
- Harga Pals Kopsuga 500 ml adalah **Rp28.000**.
- Harga Black Iced adalah **Rp15.000**.
- Extra espresso adalah **Rp6.000 per shot**.
- Small berukuran 240 ml.
- Large berukuran 500 ml.
- Pals Kopsu dan Pals Kopsuga memiliki dua pilihan ukuran.
- Espresso hanya Hot dengan ukuran penyajian sesuai resep.
- Menu lainnya menggunakan ukuran Small sesuai ketentuan awal.
- Harga Hot dan Iced menggunakan harga yang sama dalam konfigurasi awal.
- Pembayaran QRIS dan Transfer dikonfirmasi secara manual oleh kasir.
- Logo resmi digunakan sebagai identitas visual aplikasi.

## Definition of Done

MVP dianggap selesai ketika seluruh fungsi berikut berjalan.

- [ ] Logo resmi tampil.
- [ ] Warna utama `#095D40` diterapkan.
- [ ] Registration menyimpan empat data customer.
- [ ] Validasi customer berjalan.
- [ ] Semua menu dan harga sesuai PRD.
- [ ] Temperature sesuai menu.
- [ ] Ukuran sesuai menu.
- [ ] Extra shot dihitung dengan benar.
- [ ] Shopping cart berfungsi.
- [ ] Total transaksi akurat.
- [ ] Pembayaran Cash menghitung kembalian.
- [ ] QRIS dan Transfer dapat dikonfirmasi.
- [ ] Transaksi tersimpan ke database.
- [ ] Struk dapat dicetak.
- [ ] Riwayat transaksi dapat dibuka.
- [ ] Aplikasi dapat digunakan pada desktop dan tablet.
- [ ] Seluruh acceptance criteria utama telah diuji.

---

**Pals Coffemate — Product Requirements Document v1.2**

Dokumen ini menjadi acuan pengembangan aplikasi web Pals Coffemate untuk versi MVP.
