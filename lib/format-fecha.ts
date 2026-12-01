/** Sonora no usa horario de verano: UTC−7 todo el año. */
const SONORA_OFFSET_MS = 7 * 60 * 60 * 1000;

/** Formato: dd/mm/yyyy, hh:mm:ss a.m./p.m. (hora de Sonora). Sin Intl, para que servidor y navegador coincidan. */
export function formatUltimaActualizacion(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;

  const sonora = new Date(d.getTime() - SONORA_OFFSET_MS);
  const day = String(sonora.getUTCDate()).padStart(2, "0");
  const month = String(sonora.getUTCMonth() + 1).padStart(2, "0");
  const year = String(sonora.getUTCFullYear());
  const hour24 = sonora.getUTCHours();
  const minute = String(sonora.getUTCMinutes()).padStart(2, "0");
  const second = String(sonora.getUTCSeconds()).padStart(2, "0");
  const hour12 = hour24 % 12 || 12;
  const ampm = hour24 >= 12 ? "p.m." : "a.m.";

  return `${day}/${month}/${year}, ${String(hour12).padStart(2, "0")}:${minute}:${second} ${ampm}`;
}
