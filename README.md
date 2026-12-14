# GiatKu (Kegiatan Harian Ku)

Aplikasi pencatat kegiatan harian berbasis **Expo (React Native) + TypeScript + React Native Paper (Material 3)**.

## Fitur

- **Hari ini**: daftar kegiatan hari ini, penilaian Baik / Netral / Buruk lewat `SegmentedButtons`, ringkasan penilaian, dan hapus kegiatan lewat menu ⋮.
- **Tambah kegiatan** (modal): nama kegiatan, lalu bagian lipat **Detail** (tertutup secara default) berisi tanggal dan catatan. Kegiatan baru disimpan sebagai "Belum dinilai".
- **Ringkasan bulanan**: kesimpulan bulan (persentase Baik + Baik / Cukup / Perlu perbaikan) dan daftar **per minggu**. Minggu dihitung Senin–Minggu dan tidak melewati batas bulan (mis. Desember 2026: 1–6, 7–13, 14–20, 21–27, 28–31).
- Data tersimpan lokal di perangkat dengan AsyncStorage.

### Aturan penilaian

Skor = jumlah kegiatan Baik ÷ kegiatan yang sudah dinilai.

- **Baik**: skor ≥ 60% dan Buruk ≤ 20%
- **Perlu perbaikan**: skor < 40% atau Buruk > 30%
- Selain itu **Cukup**

Ambang ini ada di `src/summary.ts` dan bisa diubah.

## Menjalankan

```bash
npm install
npx expo start
```

Lalu pindai QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk emulator Android / `i` untuk simulator iOS.

## Struktur

```
App.tsx                      # PaperProvider, tema, BottomNavigation
src/theme.ts                 # tema MD3 (hijau toska) + warna penilaian
src/types.ts                 # tipe Activity
src/storage.ts               # simpan/muat AsyncStorage
src/ActivitiesContext.tsx    # state kegiatan + tambah/nilai/hapus
src/date.ts                  # format tanggal Indonesia + pembagian minggu per bulan
src/summary.ts               # hitung persentase & kesimpulan
src/screens/TodayScreen.tsx
src/screens/MonthlyScreen.tsx
src/components/ActivityCard.tsx
src/components/AddActivityModal.tsx
src/components/RatingBar.tsx
```
