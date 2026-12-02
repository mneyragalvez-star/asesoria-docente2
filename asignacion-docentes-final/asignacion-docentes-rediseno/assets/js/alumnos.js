
function render(){
  save();
  $('#lineas').innerHTML=[...new Set(db.docentes.map(d=>d.linea))].map(l=>`<option value="${esc(l)}">`).join('');
  const q=$('#busA').value.toLowerCase();
  const list=db.alumnos.filter(a=>(a.nombre+a.programa+a.trabajo).toLowerCase().includes(q));
  $('#tAlu').innerHTML=list.map(a=>`<tr><td>${fmtF(a.fecha)}</td><td>${esc(a.nombre)}</td><td>${esc(a.programa)}</td><td>${esc(a.trabajo)}</td><td>${a.docente?esc(dName(a.docente)):'<span class="tag wait">En espera</span>'}</td><td><button class="del" data-del-a="${a.id}">Eliminar</button></td></tr>`).join('')||'<tr><td class="empty" colspan="6">No hay alumnos que mostrar.</td></tr>';}

$('#fAlu').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
  const a={id:uid('a'),...f,docente:null,jurado:{presidente:null,secretario:null,vocal:null}};a.docente=pick(db,a);db.alumnos.push(a);e.target.reset();$('#fAlu [name=fecha]').value=hoy();render();
  toast(a.docente?`Asignado a ${dName(a.docente)}.`:'No hay cupos: el alumno quedó en espera. Agrega un docente.')};
$('#busA').oninput=render;
$('#fAlu [name=fecha]').value=hoy();
document.addEventListener('click',e=>{
  const da=e.target.dataset.delA;
  if(da&&confirm('¿Eliminar este alumno?')){db.alumnos=db.alumnos.filter(a=>a.id!==da);autoAssign(db);render();toast('Alumno eliminado.')}});
render();
