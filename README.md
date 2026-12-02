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
