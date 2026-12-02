
function render(){
  save();
  const pend=db.alumnos.filter(a=>!a.docente).length, conJ=db.alumnos.filter(a=>ROLES.every(([k])=>a.jurado&&a.jurado[k])).length, cap=db.docentes.length*MAX;
  const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I={doc:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    alu:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    ok:'<path d="m16 11 2 2 4-4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
    wait:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    free:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'};
  $('#stats').innerHTML=[
    [db.docentes.length,'Docentes','doc',''],[db.alumnos.length,'Alumnos','alu',''],
    [db.alumnos.length-pend,'Asignados','ok',''],[pend,'En espera (sin cupo)','wait',pend?'warn':''],
    [Math.max(cap-(db.alumnos.length-pend),0),'Cupos libres','free',''],
    [conJ,'Con jurado completo','ok','']
  ].map(x=>`<div class="stat ${x[3]}"><i class="ico">${ic(I[x[2]])}</i><div><b>${x[0]}</b><span>${x[1]}</span></div></div>`).join('');
  $('#bars').innerHTML=db.docentes.map(d=>{const c=count(db,d.id),cl=c>=MAX?'full':c>=8?'mid':'';
    return `<div class="bar"><span class="bn">${esc(d.nombre)}</span><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="${MAX}" aria-valuenow="${c}"><div class="fill ${cl}" style="width:${c/MAX*100}%"></div></div><b class="bc">${c}/${MAX}</b></div>`}).join('')||'<p>Agrega docentes para comenzar.</p>';}
render();
