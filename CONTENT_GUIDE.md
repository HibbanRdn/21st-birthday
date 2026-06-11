# Content Guide

Semua konten utama bisa diedit dari:

```text
src/data/content.js
```

## Mengubah Teks Utama

Edit nilai berikut:

```js
heroTitle: 'Selamat ulang tahun ke-21, Sap',
heroSubtitle: 'ini bukan website NASA, tapi ini udah pake keahlian anak teknik informatika',
openingButtonText: 'buka dulu lah',
```

## Mengubah Timeline

Tambahkan atau ubah item di array `timeline`:

```js
{
  title: 'Judul momen',
  label: 'chapter 01',
  caption: 'Caption aman, manis, dan personal.',
  image: '/images/memories/memory-01.jpeg',
}
```

## Mengubah Gallery

Masukkan foto ke folder:

```text
public/images/memories/
```

Gunakan nama file yang rapi dan aman untuk web:

```text
memory-01.jpeg
memory-02.jpeg
memory-03.jpeg
```

Lalu referensikan dengan path:

```js
{
  src: '/images/memories/memory-01.jpeg',
  alt: 'foto kenangan Sap dan Ban',
  title: 'judul card yang gemes',
  caption: 'Caption pendek yang terasa Sap-Ban.',
}
```

Kalau mengganti foto, simpan file baru di `public/images/memories/`, lalu ubah `src`, `image`, `alt`, `title`, dan `caption` di `src/data/content.js`. Jangan menyebut lokasi, tanggal, atau kejadian spesifik kalau tidak yakin dari fotonya.

File asli beresolusi penuh boleh disimpan di `private/original-images/`. Folder `private/` tidak ikut commit karena sudah masuk `.gitignore`.

## Mengubah Surat Digital

Edit bagian `loveLetter`:

```js
loveLetter: {
  eyebrow: 'surat digital dari Ban',
  title: 'Judul surat',
  paragraphs: [
    'Paragraf pertama.',
    'Paragraf kedua.',
  ],
}
```

## Mengubah Inside Jokes

Gunakan versi aman dan manis. Jangan copy chat mentah.

```js
{
  title: 'mau main?',
  caption: 'Kode kecil yang langsung mengubah rencana satu hari.',
}
```

## Mengubah Closing

Edit:

```js
closingTitle: 'Happy 21st birthday, Saffa',
closingMessage: 'Pesan akhir yang heartfelt.',
```

## Musik Opsional

Taruh file musik di:

```text
public/audio/birthday-song.mp3
```

Lalu pastikan `audioPath` mengarah ke:

```js
audioPath: '/audio/birthday-song.mp3',
```
