const ESTILOS = {
  BAJO: "bg-emerald-900/30 text-emerald-200 border-emerald-800/50",
  MEDIO: "bg-amber-900/30 text-amber-200 border-amber-800/50",
  MODERADO: "bg-orange-900/30 text-orange-200 border-orange-800/50",
  ALTO: "bg-red-900/35 text-red-200 border-red-800/60",
};

const NEUTRO = "bg-slate-800 text-slate-200 border-slate-700/50";

export default function RiskBadge({ nivel }) {
  if (!nivel) return null;
  const clave = String(nivel).trim().toUpperCase();
  return (
    <small
      className={`inline-block rounded border px-2 py-0.5 text-xs font-medium ${ESTILOS[clave] ?? NEUTRO}`}
    >
      Riesgo {clave.toLowerCase()}
    </small>
  );
}
