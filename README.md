This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Konten & aset

Semua teks, label navigasi, dan path gambar berada di `src/data/internshipData.ts`.

- `biodata.foto` — foto profil siswa (`public/images/profile-placeholder.svg`).
- `dokumentasi` — array item galeri dokumentasi magang. Tiap item memiliki `judul`, `tanggal`, `kategori`, `deskripsi`, dan `foto: { src, alt }`.
- Gambar dokumentasi berada di `public/images/docs/` dan proyek di `public/images/projects/`.

Semua gambar dirender dengan `next/image`. File SVG otomatis tidak melalui image optimizer, jadi placeholder bisa diganti dengan aman selama path di `internshipData.ts` diperbarui.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
