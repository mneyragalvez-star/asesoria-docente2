const X=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CRC=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=d=>{let c=0xFFFFFFFF;for(let i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zipStore(files){
  const enc=new TextEncoder(),out=[],cen=[];let off=0;
  files.forEach(([name,txt])=>{
    const d=enc.encode(txt),n=enc.encode(name),c=crc32(d);
    const h=new DataView(new ArrayBuffer(30));
    [[0,0x04034b50,4],[4,20,2],[6,0x0800,2],[8,0,2],[10,0,2],[12,33,2],[14,c,4],[18,d.length,4],[22,d.length,4],[26,n.length,2],[28,0,2]].forEach(([o,v,s])=>s==4?h.setUint32(o,v,true):h.setUint16(o,v,true));
    out.push(new Uint8Array(h.buffer),n,d);
    const e=new DataView(new ArrayBuffer(46));
    [[0,0x02014b50,4],[4,20,2],[6,20,2],[8,0x0800,2],[10,0,2],[12,0,2],[14,33,2],[16,c,4],[20,d.length,4],[24,d.length,4],[28,n.length,2],[30,0,2],[32,0,2],[34,0,2],[36,0,2],[38,0,4],[42,off,4]].forEach(([o,v,s])=>s==4?e.setUint32(o,v,true):e.setUint16(o,v,true));
    cen.push(new Uint8Array(e.buffer),n);
    off+=30+n.length+d.length});
  const cs=cen.reduce((a,b)=>a+b.length,0),end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,cs,true);end.setUint32(16,off,true);
  return new Blob([...out,...cen,new Uint8Array(end.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}

const STYLES=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="16"/><color rgb="FF0F3A42"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF5D6E75"/><name val="Calibri"/></font></fonts>
<fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0F3A42"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEAF1F2"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFDEFC8"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD3E3E6"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFC5D1D5"/></left><right style="thin"><color rgb="FFC5D1D5"/></right><top style="thin"><color rgb="FFC5D1D5"/></top><bottom style="thin"><color rgb="FFC5D1D5"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="13">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="4" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="4" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="9" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;

function sheetXml({cols,rows,merge,freeze,filter}){
  const L=i=>String.fromCharCode(65+i);
  const data=rows.map((row,i)=>{const r=i+1,cells=(row.c||[]).map(([v,s],j)=>typeof v==='number'
    ?`<c r="${L(j)}${r}" s="${s}"><v>${v}</v></c>`
    :`<c r="${L(j)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`).join('');
    return `<row r="${r}"${row.h?` ht="${row.h}" customHeight="1"`:''}>${cells}</row>`}).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="${freeze}" topLeftCell="A${freeze+1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${cols.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${data}</sheetData><autoFilter ref="${filter}"/><mergeCells count="1"><mergeCell ref="${merge}"/></mergeCells><pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`}

function exportXlsx(db,MAX){
  const fecha=new Date().toLocaleDateString('es-PE',{day:'2-digit',month:'long',year:'numeric'});
  const dn=id=>(db.docentes.find(d=>d.id===id)||{}).nombre||'';
  const cnt=id=>db.alumnos.filter(a=>a.docente===id).length;
  const hd=a=>a.map(t=>[t,1]);
 
  const al=[...db.alumnos].sort((a,b)=>(dn(a.docente)||'\uffff').localeCompare(dn(b.docente)||'\uffff','es')||a.nombre.localeCompare(b.nombre,'es'));
  const r1=[{h:30,c:[['Asignación de asesores de trabajos · Posgrado',2]]},{c:[[`Generado el ${fecha}  |  Cupo máximo por docente: ${MAX} alumnos`,3]]},{},
    {h:30,c:hd(['N°','Alumno','Programa','Título del trabajo','Línea de investigación','Docente asesor','Estado'])}];
  al.forEach((a,i)=>{const w=!a.docente,o=w?2:i%2,t=[4,5,6][o],c=[7,8,9][o];
    r1.push({h:22,c:[[i+1,c],[a.nombre,t],[a.programa,t],[a.trabajo,t],[a.linea,t],[w?'—':dn(a.docente),t],[w?'En espera':'Asignado',c]]})});
  const n1=r1.length;

  const r2=[{h:30,c:[['Resumen de carga por docente',2]]},{c:[[`Generado el ${fecha}`,3]]},{},
    {h:30,c:hd(['N°','Docente','Línea de investigación','Correo','Alumnos asignados','Cupos libres','Ocupación','Estado'])}];
  db.docentes.forEach((d,i)=>{const c=cnt(d.id),o=i%2;
    r2.push({h:22,c:[[i+1,[7,8][o]],[d.nombre,[4,5][o]],[d.linea,[4,5][o]],[d.email,[4,5][o]],[c,[7,8][o]],[MAX-c,[7,8][o]],[c/MAX,10],[c>=MAX?'Completo':'Con cupo',[7,8][o]]]})});
  const asg=db.alumnos.filter(a=>a.docente).length;
  r2.push({h:24,c:[['',11],['TOTAL',11],['',11],['',11],[asg,12],[db.docentes.length*MAX-asg,12],[db.docentes.length?asg/(db.docentes.length*MAX):0,12],[`${db.alumnos.length-asg} en espera`,12]]});
  const n2=r2.length;
  const ff=f=>f?String(f).split('-').reverse().join('/'):'';
  const jn=(a,k)=>dn(a.jurado&&a.jurado[k]);
  const ex=[...db.alumnos].sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')||a.nombre.localeCompare(b.nombre,'es'));
  const r3=[{h:30,c:[['Expedientes: asesor y jurado · Posgrado',2]]},{c:[[`Generado el ${fecha}  |  Jurado: Presidente, Secretario y Vocal`,3]]},{},
    {h:30,c:hd(['N°','Fecha','Alumno','Programa','Título del trabajo','Asesor','Presidente','Secretario','Vocal'])}];
  ex.forEach((a,i)=>{const o=i%2,t=[4,5][o],c=[7,8][o];
    r3.push({h:22,c:[[i+1,c],[ff(a.fecha),c],[a.nombre,t],[a.programa,t],[a.trabajo,t],[dn(a.docente)||'—',t],[jn(a,'presidente')||'—',t],[jn(a,'secretario')||'—',t],[jn(a,'vocal')||'—',t]]})});
  const n3=r3.length;

  const r4=[{h:30,c:[['Conteo por docente: asesor y jurado',2]]},{c:[[`Generado el ${fecha}`,3]]},{},
    {h:30,c:hd(['N°','Docente','Asesor','Presidente','Secretario','Vocal','Total jurado','Total general'])}];
  const fil=db.docentes.map(d=>{const q=jur(db,d.id),a=cnt(d.id);return{d,q,a,t:a+q.total}}).sort((x,y)=>y.t-x.t||x.d.nombre.localeCompare(y.d.nombre,'es'));
  fil.forEach(({d,q,a,t},i)=>{const o=i%2;
    r4.push({h:22,c:[[i+1,[7,8][o]],[d.nombre,[4,5][o]],[a,[7,8][o]],[q.presidente,[7,8][o]],[q.secretario,[7,8][o]],[q.vocal,[7,8][o]],[q.total,[7,8][o]],[t,[7,8][o]]]})});
  r4.push({h:24,c:[['',11],['TOTAL',11],...[fil.reduce((s,x)=>s+x.a,0),fil.reduce((s,x)=>s+x.q.presidente,0),fil.reduce((s,x)=>s+x.q.secretario,0),fil.reduce((s,x)=>s+x.q.vocal,0),fil.reduce((s,x)=>s+x.q.total,0),fil.reduce((s,x)=>s+x.t,0)].map(v=>[v,12])]});
  const n4=r4.length;
  const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const files=[
    ['[Content_Types].xml',H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet4.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels',H+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml',H+`<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets><sheet name="Asignaciones" sheetId="1" r:id="rId1"/><sheet name="Resumen docentes" sheetId="2" r:id="rId2"/><sheet name="Jurados" sheetId="3" r:id="rId4"/><sheet name="Conteo asesor y jurado" sheetId="4" r:id="rId5"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Asignaciones!$A$4:$G$${n1}</definedName><definedName name="_xlnm._FilterDatabase" localSheetId="1" hidden="1">'Resumen docentes'!$A$4:$H$${n2}</definedName><definedName name="_xlnm._FilterDatabase" localSheetId="2" hidden="1">Jurados!$A$4:$I$${n3}</definedName><definedName name="_xlnm._FilterDatabase" localSheetId="3" hidden="1">'Conteo asesor y jurado'!$A$4:$H$${n4-1}</definedName></definedNames></workbook>`],
    ['xl/_rels/workbook.xml.rels',H+`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${rel}/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="${rel}/styles" Target="styles.xml"/><Relationship Id="rId4" Type="${rel}/worksheet" Target="worksheets/sheet3.xml"/><Relationship Id="rId5" Type="${rel}/worksheet" Target="worksheets/sheet4.xml"/></Relationships>`],
    ['xl/styles.xml',STYLES],
    ['xl/worksheets/sheet1.xml',sheetXml({cols:[6,28,32,46,28,28,14],rows:r1,merge:'A1:G1',freeze:4,filter:`A4:G${n1}`})],
    ['xl/worksheets/sheet2.xml',sheetXml({cols:[6,28,28,30,14,12,12,16],rows:r2,merge:'A1:H1',freeze:4,filter:`A4:H${n2-1}`})],
    ['xl/worksheets/sheet3.xml',sheetXml({cols:[6,12,30,34,34,30,30,30,30],rows:r3,merge:'A1:I1',freeze:4,filter:`A4:I${n3}`})],
    ['xl/worksheets/sheet4.xml',sheetXml({cols:[6,36,10,12,12,10,13,14],rows:r4,merge:'A1:H1',freeze:4,filter:`A4:H${n4-1}`})]];
  const l=document.createElement('a');l.href=URL.createObjectURL(zipStore(files));
  l.download='Asignacion_Docentes_'+new Date().toISOString().slice(0,10)+'.xlsx';l.click()}
