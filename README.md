# Shadow Monarch — Theme untuk Claude Code

Theme gelap untuk aplikasi desktop dan mobile Claude Code, pasangan dari [Shadow Monarch untuk Antigravity](https://github.com/RidhuanDEV/monarch-theme-agy-app).

- **Warna**: navy tengah malam, aksen cyan, sorotan ungu. Mode gelap saja.
- **Latar bergerak (SVG murni)**: langit malam di bawah bulan biru, pegunungan berkabut ungu, dua naga tinta Kaisel melintas pelan di bagian atas, dan Beru berjaga di tebing kanan dengan aura bayangan ungu dan mata menyala. Cahaya cyan di tepi kiri dan kanan sengaja redup.
- **Bubble pesan**: pesan kamu ungu tua, balasan navy, keduanya cukup pekat agar teks tetap terbaca di atas latar.
- Gerakan dibuat lambat dan tanpa kedip. Bila pengaturan *reduce motion* aktif, latar tampil diam.

Theme hanya digambar di aplikasi desktop dan mobile Claude. Terminal dan editor tidak menampilkan theme.

## Install

Di prompt sesi Claude Code di terminal:

```
/plugin install theme-monarch --marketplace RidhuanDEV/monarch-theme-claude-code
```

Jawab `y` untuk menambahkan marketplace, lalu tekan Enter untuk memilih scope *user* (berlaku di semua sesi).

Dari shell:

```
claude plugin install theme-monarch --marketplace RidhuanDEV/monarch-theme-claude-code
```

Di aplikasi desktop, tempat `/plugin` tidak tersedia: klik **+** di samping kotak prompt, pilih **Plugins**, **Add marketplace** dengan `RidhuanDEV/monarch-theme-claude-code`, lalu **Add plugin**.

Theme mulai tampil di sesi yang dibuka setelah pemasangan.

## Lisensi

[MIT](LICENSE)

## Regenerating the scene

The backdrop in `hooks/scene.ts` is generated from the Antigravity theme's assets
([monarch-theme-agy-app](https://github.com/RidhuanDEV/monarch-theme-agy-app)): the default background
traced into posterized vector layers, the Beru side-profile SVG cut into body and legs, and the Kaisel dragon.

```
uv run --no-project --with opencv-python-headless --with numpy python tools/trace_background.py "<agy>/assets/Lone Warrior Beneath the Blue Moon.png" bg.json 640 12 1.1 5
python tools/build_beru.py "<agy>/tools/build_beru_sprite.py" 10 0.1 beru.json
python tools/build_scene.py bg.json beru.json tools/kaisel.svg hooks/scene.ts
```
