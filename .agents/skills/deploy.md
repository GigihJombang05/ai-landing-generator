# deploy.md - Zero-Touch Auto-Deploy ke GitHub Pages

- Tujuan: Setelah proyek disetujui klien, deploy berjalan otomatis via GitHub Actions tanpa buka website GitHub.
- Syarat awal (1x per repo): Repo Public, Settings -> Pages -> Source pilih GitHub Actions.
- Pipeline: .github/workflows/deploy.yml (push ke main -> npm ci -> npm run build -> upload ./out -> deploy).
- Perintah deploy: git add . && git commit -m 'deploy: revisi final' && git push origin main
- URL live: https://gigihjombang05.github.io/<nama-repo>/
