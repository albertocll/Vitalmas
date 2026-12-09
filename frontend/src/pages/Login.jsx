import { useState } from "react";
import { DEMO, login } from "../api";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import TextInput from "../components/ui/TextInput.jsx";

export default function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const location = useLocation();

  const entrar = async (usuario, password) => {
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const token = await login(usuario, password);
      if (!token) {
        setError("Credenciales inválidas");
        return;
      }
      const authData = { token, usuario: { usuario } };
      sessionStorage.setItem("auth", JSON.stringify(authData));
      onLogin?.(authData);

      const from = location.state?.from;
      const to = from
        ? `${from.pathname}${from.search || ""}${from.hash || ""}`
        : "/";
      nav(to, { replace: true });
    } catch (err) {
      setError(err?.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    entrar(usuario, password);
  };

  const errorId = "login-error";

  return (
    <div className="mt-16 grid w-full grid-cols-[minmax(0,1fr)] place-items-center px-4">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur">
        <h2 className="mb-2 text-xl font-semibold">Ingresar (Médico)</h2>

        {DEMO && (
          <div className="mb-5 rounded-xl border border-cyan-900/60 bg-cyan-950/30 p-4">
            <p className="text-sm text-slate-300">
              Esto es una demo con datos de ejemplo. Usuario <code className="text-cyan-300">demo</code> y
              contraseña <code className="text-cyan-300">demo</code>, o entra directamente.
            </p>
            <Button
              type="button"
              variant="primary"
              disabled={loading}
              className="mt-3 h-10 w-full font-semibold"
              onClick={() => entrar("demo", "demo")}
            >
              Entrar como demo
            </Button>
          </div>
        )}

        <form
          onSubmit={onSubmit}
          className="space-y-4"
          autoComplete="on"
          noValidate
        >
          <TextInput
            id="usuario"
            label="Usuario"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            inputMode="text"
            required
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            error={error}
            disabled={loading}
          />

          <TextInput
            id="password"
            label="Contraseña"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error}
            disabled={loading}
          />

          <div className="flex gap-2 pt-2">
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="h-10 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
              )}
              Entrar
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              className="h-10 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => {
                setUsuario("");
                setPassword("");
                setError("");
              }}
            >
              Limpiar
            </Button>
          </div>
        </form>

        {error && (
          <p
            id={errorId}
            role="alert"
            aria-live="polite"
            className="mt-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}