import { useState } from "react";
import { store } from "../lib/store";
import { DEMO_ACCOUNTS, ROLE_LABEL } from "../lib/seed";
import { Logo } from "../components/Logo";

const ENTRY_LABEL: Record<string, string> = { family: "Familia", teacher: "Docente", director: "Administración" };

const ENTRY_ICON: Record<string, string> = { family: "👨‍👩‍👧", teacher: "🧑‍🏫", director: "🏫" };

export function Login() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function quick(acc: (typeof DEMO_ACCOUNTS)[number]) {
    setError(null); setLoading(true);
    const res = await store.loginDemo(acc);
    if (!res.ok) { setError(res.reason ?? "No se pudo entrar"); setLoading(false); }
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-brand">
          <Logo size={64} />
          <h1>Edu<span className="brand-plop">Plop</span></h1>
          <p className="muted">Colegio San Martín</p>
        </div>

        {error && <div className="login-error" role="alert">{error}</div>}

        <div className="role-picker" role="group" aria-label="Elegí cómo querés entrar">
          <p className="muted small">Elegí cómo querés entrar</p>
          <div className="role-row">
            {DEMO_ACCOUNTS.map((u) => (
              <button key={u.email} className="role-btn" onClick={() => quick(u)} disabled={loading}>
                <span className={`role-circle role-${u.role}`} aria-hidden="true">{ENTRY_ICON[u.role]}</span>
                <span className="role-label">{ENTRY_LABEL[u.role] ?? ROLE_LABEL[u.role]}</span>
              </button>
            ))}
          </div>
          {loading && <p className="muted small" role="status">Entrando…</p>}
        </div>
      </div>
    </div>
  );
}
