
function render(){
  save();
  const opts=a=>`<option value="">Sin asignar</option>`+db.docentes.map(d=>{const full=count(db,d.id)>=MAX&&a.docente!==d.id;return `<option value="${d.id}" ${a.docente===d.id?'selected':''} ${full?'disabled':''}>${esc(d.nombre)} (${count(db,d.id)}/${MAX})${full?' lleno':''}</option>`}).join('');
  const li=a=>`<li><span>${esc(a.nombre)}<small>${esc(a.trabajo)}</small></span><select data-move="${a.id}" aria-label="Reasignar ${esc(a.nombre)}">${opts(a)}</select></li>`;
  let h=db.docentes.map(d=>{const as=db.alumnos.filter(a=>a.docente===d.id),c=as.length;
    return `<div class="grupo"><header><h3 style="margin:0">${esc(d.nombre)}</h3><span class="tag ${c>=MAX?'full':''}">${c}/${MAX}</span></header><ul>${as.map(li).join('')||'<li><small>Sin alumnos asignados</small></li>'}</ul></div>`}).join('');
  const w=db.alumnos.filter(a=>!a.docente);
  if(w.length)h+=`<div class="grupo"><header><h3 style="margin:0">En espera</h3><span class="tag wait">${w.length}</span></header><ul>${w.map(li).join('')}</ul></div>`;
  $('#grupos').innerHTML=h}

document.addEventListener('change',e=>{const id=e.target.dataset.move;if(!id)return;
  const a=db.alumnos.find(x=>x.id===id),to=e.target.value||null;
  if(to&&count(db,to)>=MAX){toast('Ese docente ya tiene 10 alumnos.');return render()}
  a.docente=to;render();toast(to?`${a.nombre} → ${dName(to)}`:'Alumno sin asignar.')});
$('#auto').onclick=()=>{const n=autoAssign(db);render();toast(n?`${n} alumnos asignados.`:'No hay pendientes o no hay cupos libres.')};
$('#xls').onclick=()=>{exportXlsx(db,MAX);toast('Excel generado.')};
render();
