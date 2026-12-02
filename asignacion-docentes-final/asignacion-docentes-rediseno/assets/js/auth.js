ñ(function(){
  const ADMIN={user:'admin@unheval.edu.pe',pass:'252421',nombre:'Administrador'};
  const SK='unheval-admin-session', LK='unheval-admin-lock';
  const MAX_TRY=5, LOCK_MS=30000, REMEMBER_MS=7*24*3600*1000;

  const get=(st,k)=>{try{return JSON.parse(st.getItem(k))}catch{return null}};
  const set=(st,k,v)=>{try{st.setItem(k,JSON.stringify(v));return true}catch{return false}};
  const del=(st,k)=>{try{st.removeItem(k)}catch{}};

  function session(){
    const s=get(sessionStorage,SK);if(s)return s;
    const l=get(localStorage,SK);
    if(l&&l.exp>Date.now())return l;
    if(l)del(localStorage,SK);
    return null;
  }

  const Auth={
    session,
    login(user,pass,remember){
      const lock=get(localStorage,LK)||{n:0,until:0};
      if(lock.until>Date.now())return{ok:false,wait:Math.ceil((lock.until-Date.now())/1000)};
      if(user.trim().toLowerCase()===ADMIN.user&&pass===ADMIN.pass){
        del(localStorage,LK);
        const s={user:ADMIN.user,nombre:ADMIN.nombre,t:Date.now()};
        del(sessionStorage,SK);del(localStorage,SK);
        const ok=remember?set(localStorage,SK,{...s,exp:Date.now()+REMEMBER_MS}):set(sessionStorage,SK,s);
        return ok?{ok:true}:{ok:false,storage:true};
      }
      lock.n++;
      if(lock.n>=MAX_TRY){lock.until=Date.now()+LOCK_MS;lock.n=0;set(localStorage,LK,lock);return{ok:false,wait:LOCK_MS/1000}}
      set(localStorage,LK,lock);
      return{ok:false,left:MAX_TRY-lock.n};
    },
    logout(){del(sessionStorage,SK);del(localStorage,SK);location.replace('login.html')}
  };
  window.Auth=Auth;

  const pub=document.documentElement.hasAttribute('data-public');
  if(pub){ if(session())location.replace('index.html'); }
  else if(!session()){ document.documentElement.hidden=true; location.replace('login.html'); }

  document.addEventListener('DOMContentLoaded',()=>{
    const s=session();
    document.querySelectorAll('[data-user]').forEach(e=>e.textContent=s?s.nombre:'');
    const b=document.getElementById('logout');
    if(b)b.onclick=()=>{if(confirm('¿Cerrar la sesión de administrador?'))Auth.logout()};
  });
  // Si se cierra sesión en otra pestaña, esta también sale.
  addEventListener('storage',e=>{if(!pub&&e.key===SK&&!session())location.replace('login.html')});
})();
