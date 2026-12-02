// Jurados: conteo por docente y edición del jurado de cada expediente.
function render(){
  save();
  const q=$('#busJ').value.trim().toLowerCase();

  // 1) Conteo por docente
  const filas=db.docentes.map(d=>{const j=jur(db,d.id),a=count(db,d.id);return{d,j,a,t:a+j.total}})
    .filter(x=>!q||x.d.nombre.toLowerCase().includes(q))
    .sort((x,y)=>y.t-x.t||x.d.nombre.localeCompare(y.d.nombre,'es'));
  const z=n=>`<span class="tag ${n?'':'zero'}">${n}</span>`;
  $('#tCuenta').innerHTML=filas.map(({d,j,a,t})=>`<tr><td>${esc(d.nombre)}</td><td class="num">${z(a)}</td><td class="num">${z(j.presidente)}</td><td class="num">${z(j.secretario)}</td><td class="num">${z(j.vocal)}</td><td class="num"><b>${j.total}</b></td><td class="num"><b>${t}</b></td></tr>`).join('')
    ||'<tr><td class="empty" colspan="7">No hay docentes que mostrar.</td></tr>';

  // 2) Expedientes (un alumno = un expediente)
  const sel=(a,k)=>{const usados=new Set([a.docente,...ROLES.map(([r])=>a.jurado&&a.jurado[r])].filter(Boolean));
    const act=a.jurado&&a.jurado[k];
    return `<select data-al="${a.id}" data-rol="${k}" aria-label="${k} de ${esc(a.nombre)}"><option value="">Sin asignar</option>`+
      db.docentes.map(d=>`<option value="${d.id}" ${act===d.id?'selected':''} ${usados.has(d.id)&&act!==d.id?'disabled':''}>${esc(d.nombre)}</option>`).join('')+'</select>'};
  const lista=db.alumnos.filter(a=>!q||a.nombre.toLowerCase().includes(q)||dName(a.docente).toLowerCase().includes(q)||ROLES.some(([k])=>a.jurado&&dName(a.jurado[k]).toLowerCase().includes(q)));
  $('#tExp').innerHTML=lista.map((a,i)=>`<tr><td class="num">${db.alumnos.indexOf(a)+1}</td><td><input type="date" data-fecha="${a.id}" value="${a.fecha||''}" aria-label="Fecha de ${esc(a.nombre)}"></td><td>${esc(a.nombre)}</td><td>${a.docente?esc(dName(a.docente)):'<span class="tag wait">Sin asesor</span>'}</td>${ROLES.map(([k])=>`<td>${sel(a,k)}</td>`).join('')}</tr>`).join('')
    ||'<tr><td class="empty" colspan="7">No hay expedientes que mostrar.</td></tr>';
}

document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.fecha){const a=db.alumnos.find(x=>x.id===t.dataset.fecha);a.fecha=t.value||a.fecha;save();toast('Fecha actualizada.');return}
  if(!t.dataset.rol)return;
  const a=db.alumnos.find(x=>x.id===t.dataset.al),k=t.dataset.rol,v=t.value||null;
  if(v){
    if(v===a.docente){toast('El asesor no puede ser jurado del mismo expediente.');return render()}
    if(ROLES.some(([r])=>r!==k&&a.jurado&&a.jurado[r]===v)){toast('Ese docente ya tiene otro cargo en este jurado.');return render()}
  }
  a.jurado=a.jurado||{presidente:null,secretario:null,vocal:null};
  a.jurado[k]=v;render();
  toast(v?`${dName(v)} → ${k} de ${a.nombre}`:'Cargo liberado.');
});
$('#busJ').oninput=render;
$('#xls').onclick=()=>{exportXlsx(db,MAX);toast('Excel generado.')};
render();
