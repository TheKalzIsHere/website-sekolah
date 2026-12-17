import{firebaseConfig as c}from"./config.js";
export let db,auth,F,A;
if(c.apiKey){const u="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const app=(await import(u+"app.js")).initializeApp(c);F=await import(u+"firestore.js");A=await import(u+"auth.js");db=F.getFirestore(app);auth=A.getAuth(app)}
export const esc=s=>String(s??"").replace(/[&<>"']/g,m=>"&#"+m.charCodeAt(0)+";");
export const all=async n=>(await F.getDocs(F.collection(db,n))).docs.map(d=>({id:d.id,...d.data()}));
