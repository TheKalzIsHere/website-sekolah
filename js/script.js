import{S,seed}from"./config.js";import{db,F,esc,all}from"./firebase.js";
const $=s=>document.querySelector(s),page=document.body.dataset.page;
const P={index:"Beranda",profile:"Profil",academic:"Akademik",teachers:"Guru",students:"Siswa",facilities:"Fasilitas",extracurricular:"Ekskul",news:"Berita",gallery:"Galeri",ppdb:"PPDB",contact:"Kontak"};
let items=seed;if(db)try{const r=await all("items");items=[...r,...seed.filter(s=>!r.some(x=>x.type==s.type&&x.judul==s.judul))]}catch(e){console.warn(e)}
const of=t=>items.filter(i=>i.type==t).sort((a,b)=>(b.tanggal||"").localeCompare(a.tanggal||""));
const news=()=>[...of("berita"),...of("pengumuman")];
const img=i=>`<img loading="lazy" src="${esc(i.gambar||S.foto)}" alt="${esc(i.judul)}">`;
const card=i=>`<article class="card" data-s="${esc([i.judul,i.kategori,i.isi].join(" ").toLowerCase())}" data-k="${esc(i.kategori||"")}">${img(i)}<h3>${esc(i.judul)}</h3><small>${esc([i.kategori,i.tanggal,i.jabatan,i.nip&&"NIP "+i.nip].filter(Boolean).join(", "))}</small><p>${esc((i.isi||"").slice(0,140))}</p>${/berita|pengumuman/.test(i.type)?`<a href="news.html?id=${encodeURIComponent(i.id)}">Baca selengkapnya</a>`:""}${i.video?`<a href="${esc(/^https:/.test(i.video)?i.video:"#")}" target="_blank" rel="noopener">Putar video</a>`:""}</article>`;
const grid=(a,c="grid")=>a.length?`<div class="${c}">${a.map(card).join("")}</div>`:`<p class="empty">Belum ada data yang dipublikasikan.</p>`;
const sec=(t,h)=>`<section class="reveal"><h2>${t}</h2>${h}</section>`;
const info=a=>`<dl class="info">${a.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(S[v])}</dd></div>`).join("")}</dl>`;
const btn=(h,t,c="")=>`<a class="btn ${c}" href="${h}">${t}</a>`;
const tool=(a,ph)=>`<input id="q" placeholder="${ph}" aria-label="${ph}"><select id="k" aria-label="Kategori"><option value="">Semua kategori</option>${[...new Set(a.map(i=>i.kategori).filter(Boolean))].map(k=>`<option>${esc(k)}</option>`).join("")}</select>`;
const field=(n,l,t="text")=>`<label>${l}${t=="area"?`<textarea name="${n}" required maxlength="2000"></textarea>`:`<input name="${n}" type="${t}" required maxlength="150">`}</label>`;
const R={
index:()=>`<div class="stats">${[["Siswa","siswa"],["Guru","guru"],["Tenaga kependidikan","tendik"],["Prestasi","prestasi"]].map(([l,k])=>`<div><b>${esc(S[k])}</b>${l}</div>`).join("")}</div>`
+sec("Sambutan kepala sekolah",`<blockquote><img src="${esc(S.fotoKepala)}" alt="Foto kepala sekolah">${esc(S.sambutan)}<footer>${esc(S.kepala)}</footer></blockquote>`)
+sec("Pengumuman terbaru",grid(of("pengumuman").slice(0,3)))+sec("Berita sekolah",grid(of("berita").slice(0,3)))
+sec("Fasilitas",grid(of("fasilitas").slice(0,3))+btn("facilities.html","Semua fasilitas"))+sec("Galeri kegiatan",grid(of("galeri").slice(0,4))+btn("gallery.html","Buka galeri")),
profile:()=>sec("Identitas sekolah",info([["Nama","nama"],["NPSN","npsn"],["Status","status"],["Akreditasi","akreditasi"],["Tahun berdiri","berdiri"],["Kepala sekolah","kepala"],["Alamat","alamat"]]))+[["Sejarah","sejarah"],["Visi","visi"],["Misi","misi"],["Tujuan","tujuan"],["Struktur organisasi","struktur"],["Sambutan kepala sekolah","sambutan"]].map(([t,k])=>sec(t,`<p>${esc(S[k])}</p>`)).join(""),
academic:()=>sec("Informasi akademik",info([["Kurikulum","kurikulum"],["Program pembelajaran","program"],["Jadwal pelajaran","jadwal"],["Kalender akademik","kalender"],["Ujian","ujian"],["Kegiatan","kegiatan"],["Kenaikan kelas","kenaikan"],["Kelulusan","kelulusan"]])),
teachers:()=>sec("Direktori guru dan tenaga kependidikan",tool(of("guru"),"Cari nama atau mata pelajaran")+grid(of("guru"))),
students:()=>sec("Data siswa",info([["Total siswa","siswa"],["Kelas X","kelasX"],["Kelas XI","kelasXI"],["Kelas XII","kelasXII"],["Kegiatan siswa","kegiatan"],["Prestasi","prestasi"]])),
facilities:()=>sec("Fasilitas sekolah",grid(of("fasilitas"))),
extracurricular:()=>sec("Ekstrakurikuler",grid(of("ekskul"))),
news:()=>{const id=new URLSearchParams(location.search).get("id");if(id){const i=news().find(x=>x.id==id);return i?sec(esc(i.judul),`<small>${esc(i.tanggal)}</small>${img(i)}<p class="pre">${esc(i.isi)}</p>${btn("news.html","Kembali ke berita")}`):sec("Artikel tidak ditemukan",btn("news.html","Kembali ke berita"))}return sec("Berita dan pengumuman",tool(news(),"Cari berita")+grid(news()))},
gallery:()=>sec("Galeri foto dan video",tool(of("galeri"),"Cari kegiatan")+grid(of("galeri"),"masonry")),
ppdb:()=>sec("Penerimaan peserta didik baru",info([["Informasi","ppdbInfo"],["Persyaratan","syarat"],["Jadwal","ppdbJadwal"],["Alur","alur"],["Panitia","panitia"]])+grid(of("ppdb")))
+sec("Formulir pendaftaran",`<form id="daftar">${field("nama","Nama lengkap")}${field("asal","Asal SMP/MTs")}${field("hp","No. HP orang tua/wali","tel")}<button class="btn">Kirim pendaftaran</button><output></output></form>`)
+sec("Cek status",`<form id="cek">${field("nomor","Nomor pendaftaran")}<button class="btn">Cek status</button><output></output></form>`),
contact:()=>sec("Hubungi kami",info([["Alamat","alamat"],["Email","email"]])+`<iframe title="Peta sekolah" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(S.nama+" "+S.alamat)}&output=embed"></iframe>`)
+sec("Pesan dan kritik",`<form id="pesan">${field("nama","Nama")}${field("email","Email","email")}${field("isi","Pesan","area")}<button class="btn">Kirim pesan</button><output></output></form>`)
+sec("Pertanyaan umum",[["Bagaimana cara mendaftar?","Buka halaman PPDB, isi formulir, lalu simpan nomor pendaftaran."],["Di mana lokasi sekolah?",S.alamat]].map(([q,a])=>`<details><summary>${q}</summary><p>${esc(a)}</p></details>`).join(""))};
const nav=Object.entries(P).map(([k,v])=>`<a href="${k}.html" ${k==page?'aria-current="page"':""}>${v}</a>`).join("");
const soc=["instagram","facebook","youtube"].filter(k=>S[k]).map(k=>`<a href="${esc(S[k])}" aria-label="${k}"><i class="fab fa-${k}"></i></a>`).join("");
document.body.innerHTML=`<header><a class="logo" href="index.html"><i class="fa-solid fa-graduation-cap"></i> SMAN 2 Konsel</a><button id="menu" aria-label="Menu"><i class="fa-solid fa-bars"></i></button><nav>${nav}</nav><button id="cari" aria-label="Cari"><i class="fa-solid fa-search"></i></button><a href="news.html" aria-label="Pengumuman"><i class="fa-solid fa-bell"></i><sup>${of("pengumuman").length||""}</sup></a><button id="tema" aria-label="Ganti tema"><i class="fa-solid fa-moon"></i></button></header>
<div class="hero ${page=="index"?"big":""}" ${S.hero?`style="background-image:linear-gradient(#08173acc,#08173ae6),url('${S.hero}')"`:""}><div class="glass"><h1>${page=="index"?S.nama:P[page]||"Halaman tidak ditemukan"}</h1>${page=="index"?`<p>${esc(S.moto)}</p><p>${S.deskripsi}</p>${btn("profile.html","Profil Sekolah")}${btn("ppdb.html","Pendaftaran Siswa Baru","ghost")}`:`<p><a href="index.html">Beranda</a> / ${P[page]||"404"}</p>`}<time></time></div></div>
<main>${R[page]?R[page]():sec("404",btn("index.html","Kembali ke beranda"))}</main>
<footer><b>${S.nama}</b><p>${S.alamat}</p><nav>${nav}<a href="admin.html">Admin</a></nav>${soc}</footer>
<dialog id="dlg"></dialog><div class="float">${S.wa?`<a href="https://wa.me/${S.wa}" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>`:""}<button id="atas" aria-label="Ke atas"><i class="fa-solid fa-arrow-up"></i></button></div>`;
document.title=(P[page]||"404")+" | "+S.nama;
const root=document.documentElement,dlg=$("#dlg");root.dataset.t=localStorage.t||"";
$("#tema").onclick=()=>localStorage.t=root.dataset.t=root.dataset.t?"":"dark";
$("#menu").onclick=()=>$("header nav").classList.toggle("open");
$("#atas").onclick=()=>scrollTo({top:0,behavior:"smooth"});
const tick=()=>$("time").textContent=new Date().toLocaleString("id-ID",{dateStyle:"full",timeStyle:"short"});tick();setInterval(tick,30000);
const io=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&e.target.classList.add("in")));document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
const filter=()=>document.querySelectorAll("main .card").forEach(c=>c.hidden=!c.dataset.s.includes($("#q").value.toLowerCase())||($("#k").value&&c.dataset.k!=$("#k").value));
if($("#q"))$("#q").oninput=$("#k").onchange=filter;
$("#cari").onclick=()=>{dlg.innerHTML=`<input placeholder="Cari di seluruh website" aria-label="Cari"><div></div><form method="dialog"><button class="btn">Tutup</button></form>`;dlg.showModal();
dlg.querySelector("input").oninput=e=>{const q=e.target.value.toLowerCase();dlg.querySelector("div").innerHTML=q?[...Object.entries(P).map(([k,v])=>[v,k+".html"]),...items.map(i=>[i.judul,/berita|pengumuman/.test(i.type)?"news.html?id="+i.id:({guru:"teachers",fasilitas:"facilities",ekskul:"extracurricular",galeri:"gallery",ppdb:"ppdb"}[i.type])+".html"])].filter(x=>String(x[0]).toLowerCase().includes(q)).slice(0,8).map(x=>`<p><a href="${esc(x[1])}">${esc(x[0])}</a></p>`).join("")||"Tidak ada hasil.":""}};
document.onclick=e=>{if(e.target.matches(".card img")){dlg.innerHTML=`<img src="${esc(e.target.src)}" alt=""><form method="dialog"><button class="btn">Tutup</button></form>`;dlg.showModal()}};
document.querySelectorAll("main form").forEach(f=>f.onsubmit=async e=>{e.preventDefault();const o=f.querySelector("output"),d=Object.fromEntries(new FormData(f));
if(!db)return o.textContent="Layanan online belum aktif. Silakan hubungi sekolah.";
try{if(f.id=="cek"){const s=await F.getDoc(F.doc(db,"status",d.nomor.trim()));o.textContent=s.exists()?"Status: "+s.data().status:"Nomor tidak ditemukan."}
else if(f.id=="daftar"){const r=F.doc(F.collection(db,"pendaftar")),b=F.writeBatch(db);b.set(r,d);b.set(F.doc(db,"status",r.id),{status:"Menunggu verifikasi"});await b.commit();f.reset();o.textContent="Terkirim. Simpan nomor Anda: "+r.id}
else{await F.addDoc(F.collection(db,"pesan"),d);f.reset();o.textContent="Pesan terkirim."}}catch{o.textContent="Gagal mengirim. Periksa koneksi lalu coba lagi."}});
