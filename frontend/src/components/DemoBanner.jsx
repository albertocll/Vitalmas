export default function DemoBanner() {
  return (
    <div className="border-b border-cyan-900/60 bg-cyan-950/60 px-4 py-2 text-center text-xs text-cyan-100 sm:text-sm">
      Modo demo con datos de ejemplo. Los cambios se pierden al recargar.{" "}
      <a
        href={`${import.meta.env.BASE_URL}../`}
        className="font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
      >
        Volver a la web
      </a>
    </div>
  );
}
