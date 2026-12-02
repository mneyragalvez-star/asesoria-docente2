const MAX=10, KEY='asignacion-docentes-v4';
const $=(s,r=document)=>r.querySelector(s);
let db;
function seed(){
  const B=BASE_DATOS,cargos={Presidente:'presidente',Secretario:'secretario',Vocal:'vocal'};
  const docentes=B.docentes.map(d=>({id:'d'+d.id_docente,nombre:d.nombre,linea:d.linea,email:d.email,celular:d.celular}));
  const alumnos=B.alumnos.map(a=>{
    const as=B.asesores.find(x=>x.id_alumno===a.id_alumno),jurado={};
    B.jurados.filter(x=>x.id_alumno===a.id_alumno).forEach(x=>jurado[cargos[x.cargo]]='d'+x.id_docente);
    return{id:'a'+a.id_alumno,nombre:a.nombre,programa:a.programa,trabajo:a.trabajo,linea:a.linea,docente:'d'+as.id_docente,fecha:as.fecha_asignacion,jurado}});
  const s={docentes,alumnos};autoAssign(s);return s}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||seed()}catch{return seed()}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}};
const count=(s,id)=>s.alumnos.filter(a=>a.docente===id).length;
const ROLES=[['presidente','Presidente'],['secretario','Secretario'],['vocal','Vocal']];
const jur=(s,id)=>{const r={presidente:0,secretario:0,vocal:0};s.alumnos.forEach(a=>ROLES.forEach(([k])=>{if(a.jurado&&a.jurado[k]===id)r[k]++}));r.total=r.presidente+r.secretario+r.vocal;return r};
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmtF=f=>f?String(f).split('-').reverse().join('/'):'—';
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2800)}

function pick(s,al){
  const libres=s.docentes.filter(d=>count(s,d.id)<MAX);
  if(!libres.length)return null;
  const prefer=libres.filter(d=>d.linea.toLowerCase()===al.linea.toLowerCase());
  const pool=prefer.length?prefer:libres;
  return pool.sort((a,b)=>count(s,a.id)-count(s,b.id))[0].id}
function autoAssign(s){let n=0;s.alumnos.filter(a=>!a.docente).forEach(a=>{const d=pick(s,a);if(d){a.docente=d;n++}});return n}
const dName=id=>(db.docentes.find(d=>d.id===id)||{}).nombre||'';

function fecha(){const f=new Date().toLocaleDateString('es-PE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});const e=$('#fecha');if(e.textContent!==f){e.textContent=f;e.dateTime=new Date().toISOString().slice(0,10)}}
setInterval(fecha,30000);document.addEventListener('visibilitychange',fecha);
$('#reset').onclick=()=>{if(confirm('Se borrarán tus datos y se cargarán los datos iniciales.')){db=seed();save();if(typeof render==='function')render();toast('Datos restaurados.')}};
db=load();save();fecha();
