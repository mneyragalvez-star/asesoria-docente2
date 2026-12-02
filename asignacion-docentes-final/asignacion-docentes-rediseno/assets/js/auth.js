(function () {
  const ADMIN = {
    user: 'admin@unheval.edu.pe',
    pass: '252421',
    nombre: 'Administrador'
  };

  const SK = 'unheval-admin-session';
  const LK = 'unheval-admin-lock';
  const MAX_TRY = 5;
  const LOCK_MS = 30000;
  const REMEMBER_MS = 7 * 24 * 3600 * 1000;

  const get = (st, k) => {
    try {
      const raw = st.getItem(k);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const set = (st, k, v) => {
    try {
      st.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  };

  const del = (st, k) => {
    try {
      st.removeItem(k);
    } catch {}
  };

  function session() {
    const s = get(sessionStorage, SK);
    if (s) return s;

    const l = get(localStorage, SK);
    if (l && typeof l.exp === 'number' && l.exp > Date.now()) {
      return l;
    }
    if (l) del(localStorage, SK);
    return null;
  }

  const Auth = {
    session,
    login(user, pass, remember = false) {
      const lock = get(localStorage, LK) || { n: 0, until: 0 };
      const now = Date.now();

      if (lock.until > now) {
        return {
          ok: false,
          wait: Math.ceil((lock.until - now) / 1000)
        };
      }

      const cleanUser = String(user ?? '').trim().toLowerCase();
      const cleanPass = String(pass ?? '');

      if (cleanUser === ADMIN.user && cleanPass === ADMIN.pass) {
        del(localStorage, LK);

        const baseSession = {
          user: ADMIN.user,
          nombre: ADMIN.nombre,
          t: Date.now()
        };

        del(sessionStorage, SK);
        del(localStorage, SK);

        const saved = remember
          ? set(localStorage, SK, { ...baseSession, exp: Date.now() + REMEMBER_MS })
          : set(sessionStorage, SK, baseSession);

        return saved ? { ok: true } : { ok: false, storage: true };
      }

      lock.n = (lock.n || 0) + 1;
      if (lock.n >= MAX_TRY) {
        lock.until = Date.now() + LOCK_MS;
        lock.n = 0;
        set(localStorage, LK, lock);
        return { ok: false, wait: LOCK_MS / 1000 };
      }

      set(localStorage, LK, lock);
      return { ok: false, left: MAX_TRY - lock.n };
    },
    logout() {
      del(sessionStorage, SK);
      del(localStorage, SK);
      location.replace('login.html');
    }
  };

  window.Auth = Auth;

  const isPublic = document.documentElement.hasAttribute('data-public');
  if (isPublic) {
    if (session()) {
      location.replace('index.html');
    }
  } else if (!session()) {
    document.documentElement.hidden = true;
    location.replace('login.html');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const currentSession = session();
    document.querySelectorAll('[data-user]').forEach((el) => {
      el.textContent = currentSession ? currentSession.nombre : '';
    });

    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        if (confirm('¿Cerrar la sesión de administrador?')) {
          Auth.logout();
        }
      };
    }
  });

  window.addEventListener('storage', (e) => {
    if (!isPublic && e.key === SK && !session()) {
      location.replace('login.html');
    }
  });
})();