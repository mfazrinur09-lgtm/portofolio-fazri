==================================================
  PANDUAN PENGISIAN KONTEN PORTOFOLIO
  Muhamad Fazri Nur Iman
==================================================

STRUKTUR FOLDER:
  website/
  ├── index.html        ← File utama (edit di sini)
  ├── style.css         ← Tampilan/desain
  ├── script.js         ← Fungsi JavaScript
  ├── README.txt        ← Panduan ini
  └── assets/
      ├── foto.jpg          ← Taruh foto profil Anda di sini
      ├── certificates/     ← Taruh foto sertifikat di sini
      │   ├── cert1.jpg
      │   ├── cert2.jpg
      │   └── ...
      └── projects/         ← Taruh file dokumentasi project di sini
          ├── project1.pdf
          ├── project2.pdf
          └── ...

==================================================
CARA MENAMBAH FOTO PROFIL:
==================================================
1. Siapkan foto Anda (JPG/PNG)
2. Rename menjadi "foto.jpg"
3. Taruh di folder: assets/foto.jpg

==================================================
CARA MENAMBAH SERTIFIKAT:
==================================================
1. Scan atau foto sertifikat Anda (JPG/PNG)
2. Taruh di folder: assets/certificates/
   Contoh: cert1.jpg, cert2.jpg, cert3.jpg

3. Buka index.html, cari bagian <!-- CERTIFICATES -->
4. Salin template kartu sertifikat ini dan isi datanya:

   <div class="cert-card">
     <div class="cert-img-wrap">
       <img src="assets/certificates/cert4.jpg" alt="Nama Sertifikat" onerror="this.parentElement.classList.add('no-img')" />
       <div class="cert-overlay">
         <a href="assets/certificates/cert4.jpg" target="_blank" class="cert-view-btn">
           <i class="fas fa-eye"></i> Lihat
         </a>
       </div>
     </div>
     <div class="cert-info">
       <h3 class="cert-title">Nama Sertifikat Anda</h3>
       <p class="cert-issuer"><i class="fas fa-building"></i> Nama Lembaga/Sekolah</p>
       <p class="cert-date"><i class="fas fa-calendar"></i> 2024</p>
     </div>
   </div>

==================================================
CARA MENAMBAH PROJECT:
==================================================
1. Siapkan dokumentasi project (PDF atau DOC → convert ke PDF)
2. Taruh di folder: assets/projects/
   Contoh: project1.pdf, project2.pdf

3. Buka index.html, cari bagian <!-- PROJECTS -->
4. Salin template kartu project ini dan isi datanya:

   <div class="proj-card">
     <div class="proj-icon">
       <i class="fas fa-network-wired"></i>  <!-- Ganti ikon sesuai topik -->
     </div>
     <div class="proj-info">
       <h3 class="proj-title">Nama Project Anda</h3>
       <p class="proj-desc">Deskripsi singkat project ini.</p>
       <div class="proj-tags">
         <span class="tag-sm">Tag 1</span>
         <span class="tag-sm">Tag 2</span>
       </div>
       <div class="proj-links">
         <a href="assets/projects/project4.pdf" target="_blank" class="proj-btn">
           <i class="fas fa-file-alt"></i> Lihat Dokumentasi
         </a>
       </div>
     </div>
   </div>

Ikon yang bisa dipakai (Font Awesome):
  - Jaringan  : fas fa-network-wired
  - Server    : fas fa-server
  - WiFi      : fas fa-wifi
  - Keamanan  : fas fa-shield-alt
  - Database  : fas fa-database
  - Kode      : fas fa-code
  - Dokumen   : fas fa-file-alt
  - Cloud     : fas fa-cloud

==================================================
CARA MENGUBAH INFO KONTAK:
==================================================
Buka index.html, cari bagian <!-- CONTACT -->
Ganti:
  - fazri@email.com     → email Anda
  - 628XXXXXXXXXX       → nomor WhatsApp Anda (format: 628...)
  - @username (Instagram) → username Instagram Anda
  - github.com/username  → akun GitHub Anda

==================================================
CARA MEMBUKA WEBSITE:
==================================================
Cukup klik 2x file index.html untuk membuka di browser.
Tidak perlu install apapun!

==================================================
