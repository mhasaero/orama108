# Poin 108 – Pencatat Skor Majiang Sport Indonesia

Situs statis (tanpa build, tanpa dependensi). Data tersimpan di browser (localStorage).

## Deploy ke Vercel
**Via GitHub (disarankan)**
1. `git init && git add . && git commit -m "poin108"`
2. Buat repo di GitHub, lalu `git remote add origin <url> && git push -u origin main`
3. Di vercel.com klik **Add New → Project**, pilih repo ini.
4. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan. Klik **Deploy**.

**Via CLI**
```
npm i -g vercel
vercel --prod
```

## Scan kamera (membaca ubin)
Fitur **SCAN** di layar tangan memotret ubin lalu mengirimnya ke `api/scan.js`, yang memanggil Claude (vision).
1. Di Vercel: **Project → Settings → Environment Variables**, tambahkan:
   - `ANTHROPIC_API_KEY` = kunci API Anthropic Anda (wajib)
   - `SCAN_CODE` = kode rahasia buatan Anda (disarankan; dimasukkan sekali di aplikasi saat pertama kali scan)
   - `ANTHROPIC_MODEL` = opsional, default `claude-sonnet-5-5`
2. Redeploy. Setiap scan memakai kuota API Anda.
3. Scan tidak berfungsi saat `index.html` dibuka langsung dari file (butuh `/api/scan` di Vercel).
