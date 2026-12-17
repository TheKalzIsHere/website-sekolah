import{db,auth,F,A,esc,all}from"./firebase.js";
const m=document.querySelector("main"),T=["berita","pengumuman","galeri","guru","fasilitas","ekskul","ppdb","pesan","pendaftar"],K=["judul","kategori","tanggal","jabatan","nip","gambar","video","isi"];
let tab="berita";
const note=t=>{const o=document.querySelector("output");o.textContent=t};
const ask=()=>new Promise(r=>{const d=document.querySelector("dialog");d.returnValue="";d.showModal();d.onclose=()=>r(d.returnValue=="ya")});
if(!db)m.innerHTML="<p>Isi firebaseConfig di js/config.js terlebih dahulu (lihat README).</p>";
else A.onAuthStateChanged(auth,u=>u?show():login());
function login(){m.innerHTML=`<form><h2>Login admin</h2><input name="e" type="email" placeholder="Email" required><input name="p" type="password" placeholder="Kata sandi" required><button class="btn">Masuk</button></form>`;
m.querySelector("form").onsubmit=e=>{e.preventDefault();A.signInWithEmailAndPassword(auth,e.target.e.value,e.target.p.value).catch(()=>note("Email atau kata sandi salah."))}}
async function show(id){try{
const data=await all("items"),inbox=["pesan","pendaftar"].includes(tab),rows=inbox?await all(tab):data.filter(x=>x.type==tab),cur=rows.find(x=>x.id==id)||{};
m.innerHTML=`<div class="admin"><aside>${T.map(t=>`<button data-t="${t}" class="${t==tab?"on":""}">${t}</button>`).join("")}<button data-out>Keluar</button></aside><div>
<div class="stats">${["berita","guru","galeri","fasilitas"].map(t=>`<div><b>${data.filter(x=>x.type==t).length}</b>${t}</div>`).join("")}</div>
${inbox?"":`<form>${K.map(k=>k=="isi"?`<textarea name="isi" placeholder="isi / pendidikan / deskripsi">${esc(cur.isi)}</textarea>`:`<input name="${k}" placeholder="${{judul:"judul / nama",kategori:"kategori / mapel",gambar:"URL gambar",video:"URL video"}[k]||k}" type="${k=="tanggal"?"date":"text"}" value="${esc(cur[k])}" ${k=="judul"?"required":""}>`).join("")}<button class="btn">Simpan</button></form>`}
<div class="scroll"><table>${rows.map(r=>`<tr><td>${esc(r.judul||r.nama)}</td><td>${esc(inbox?[r.email,r.asal,r.hp,r.isi].filter(Boolean).join(", "):r.tanggal)}</td><td>${tab=="pendaftar"?`<button data-s="${r.id}">Ubah status</button>`:""}${inbox?"":`<button data-e="${r.id}">Edit</button>`}<button data-d="${r.id}">Hapus</button></td></tr>`).join("")||"<tr><td>Belum ada data.</td></tr>"}</table></div></div></div>`;
const f=m.querySelector("form");if(f)f.onsubmit=async e=>{e.preventDefault();const d={...Object.fromEntries(new FormData(f)),type:tab};try{id?await F.setDoc(F.doc(db,"items",id),d):await F.addDoc(F.collection(db,"items"),d);await show();note("Tersimpan.")}catch{note("Gagal menyimpan. Pastikan akun terdaftar sebagai admin.")}};
m.querySelector(".admin").onclick=async e=>{const b=e.target.dataset;
if(b.t){tab=b.t;show()}if("out"in b)A.signOut(auth);if(b.e)show(b.e);
if(b.s){const ref=F.doc(db,"status",b.s),s=await F.getDoc(ref);const n=s.data()?.status=="Diterima"?"Menunggu verifikasi":"Diterima";await F.setDoc(ref,{status:n});note("Status: "+n)}
if(b.d&&await ask()){await F.deleteDoc(F.doc(db,inbox?tab:"items",b.d));await show();note("Dihapus.")}};
}catch{note("Akses ditolak atau koneksi gagal.")}}
