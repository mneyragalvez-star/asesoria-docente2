
const jurTag=id=>{const q=jur(db,id);return q.total?`<span class="tag">${q.presidente} / ${q.secretario} / ${q.vocal}</span>`:'—'};
function render(){
  save();
  $('#tDoc').innerHTML=db.docentes.map(d=>{const c=count(db,d.id);
    return `<tr><td>${esc(d.nombre)}</td><td>${esc(d.linea)}</td><td>${esc(d.email)}</td><td>${esc(d.celular||'')}</td><td><span class="tag ${c>=MAX?'full':''}">${c}/${MAX}${c>=MAX?' · lleno':''}</span></td><td>${jurTag(d.id)}</td><td><button class="del" data-del-d="${d.id}">Eliminar</button></td></tr>`}).join('')||'<tr><td class="empty" colspan="7">Aún no hay docentes. Agrega el primero arriba.</td></tr>';}

$('#fDoc').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
  db.docentes.push({id:uid('d'),...f});const n=autoAssign(db);e.target.reset();render();
  toast('Docente agregado.'+(n?` Se asignaron ${n} alumnos en espera.`:''))};
document.addEventListener('click',e=>{
  const dd=e.target.dataset.delD;
  if(dd&&confirm('¿Eliminar este docente? Sus alumnos se reasignarán si hay cupo y se liberarán sus cargos de jurado.')){
    db.alumnos.forEach(a=>{if(a.docente===dd)a.docente=null;ROLES.forEach(([k])=>{if(a.jurado&&a.jurado[k]===dd)a.jurado[k]=null})});db.docentes=db.docentes.filter(d=>d.id!==dd);
    const n=autoAssign(db);render();toast(`Docente eliminado. ${n} alumnos reasignados.`)}});
render();
