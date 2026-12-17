// EDIT DATA SEKOLAH DI SINI
export const firebaseConfig={apiKey:"",authDomain:"",projectId:"",appId:""};
const X="[Belum diisi]";
export const S={nama:"SMAN 2 Konawe Selatan",moto:"[Moto sekolah]",
deskripsi:"Sekolah menengah atas negeri di Kabupaten Konawe Selatan, Sulawesi Tenggara.",
// Sumber akreditasi & alamat: Aku Pintar (pihak ketiga), mohon verifikasi
alamat:"Jl. Stasiun Radar, Kabupaten Konawe Selatan, Sulawesi Tenggara",akreditasi:"A",status:"Negeri",
npsn:X,berdiri:X,kepala:X,sambutan:X,sejarah:X,visi:X,misi:X,tujuan:X,struktur:X,
kurikulum:X,program:X,jadwal:X,kalender:X,ujian:X,kegiatan:X,kenaikan:X,kelulusan:X,
siswa:X,guru:X,tendik:X,prestasi:X,kelasX:X,kelasXI:X,kelasXII:X,
ppdbInfo:X,syarat:X,ppdbJadwal:X,alur:"Isi formulir, simpan nomor pendaftaran, serahkan berkas ke panitia, lalu cek status.",panitia:X,
wa:"",email:X,instagram:"",facebook:"",youtube:"",hero:"assets/images/sekolah.jpg",foto:"assets/images/sekolah.jpg",fotoKepala:"assets/images/sekolah.jpg"};
const f=n=>({type:"fasilitas",judul:n,isi:"[Deskripsi "+n+"]"}),e=n=>({type:"ekskul",judul:n,isi:"[Deskripsi dan jadwal "+n+"]"});
export const seed=[...["Ruang Kelas","Perpustakaan","Laboratorium Komputer","Laboratorium IPA","Lapangan Olahraga","Ruang Guru","Ruang Kepala Sekolah","Toilet","Kantin","Mushola","Area Parkir"].map(f),
...["OSIS","Pramuka","Paskibra","PMR","Olahraga","Seni dan Budaya","Karya Ilmiah Remaja","Kegiatan Lainnya"].map(e),
...["Kegiatan Belajar","Upacara Bendera","Kegiatan OSIS","Ekstrakurikuler","Acara Sekolah","Prestasi Siswa","Lingkungan Sekolah"].map(n=>({type:"galeri",judul:n,kategori:n}))];
