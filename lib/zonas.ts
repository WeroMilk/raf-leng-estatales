/**
 * CCT completo → zona de supervisión (clave 26FIS50xx).
 * Estatal (26EES) y técnica estatal (26EST) pueden compartir número de escuela
 * y pertenecer a zonas distintas, por eso la clave es el CCT.
 */
export const ESCUELA_A_ZONA: Record<string, number> = {
  "26EES0001W": 5008,
  "26EES0003U": 5018,
  "26EES0004T": 5006,
  "26EES0005S": 5005,
  "26EES0006R": 5002,
  "26EES0007Q": 5013,
  "26EES0008P": 5004,
  "26EES0009O": 5020,
  "26EES0010D": 5002,
  "26EES0011C": 5020,
  "26EES0013A": 5013,
  "26EES0015Z": 5010,
  "26EES0016Y": 5013,
  "26EES0018W": 5021,
  "26EES0019V": 5016,
  "26EES0020K": 5011,
  "26EES0021J": 5008,
  "26EES0024G": 5019,
  "26EES0026E": 5017,
  "26EES0028C": 5012,
  "26EES0030R": 5001,
  "26EES0034N": 5019,
  "26EES0038J": 5003,
  "26EST0001O": 5002,
  "26EST0002N": 5008,
  "26EST0003M": 5015,
  "26EST0004L": 5009,
  "26EST0006J": 5023,
  "26EST0007I": 5013,
  "26EST0009G": 5022,
  "26EST0010W": 5020,
  "26EST0013T": 5015,
  "26EST0016Q": 5020,
  "26EST0018O": 5004,
  "26EST0021B": 5024,
  "26EST0022A": 5007,
  "26EST0023Z": 0,
};

/** Zonas que tienen al menos una escuela en el sistema */
export const ZONAS_CON_ESCUELAS = [...new Set(Object.values(ESCUELA_A_ZONA))].sort(
  (a, b) => (a === 0 ? 1 : 0) - (b === 0 ? 1 : 0) || a - b
);

/** Extrae el número de escuela del CCT */
export function getNumeroEscuela(cct: string): number | null {
  const m = cct.match(/26(?:EES|EST)(\d{4})/i);
  if (!m) return null;
  const num = parseInt(m[1], 10);
  return num;
}

/** Obtiene la zona de una escuela por su CCT */
export function getZonaPorCct(cct: string): number | null {
  return ESCUELA_A_ZONA[cct.trim().toUpperCase()] ?? null;
}

/** Filtra escuelas por zona(s): si zonas está vacío, devuelve todas */
export function filtrarEscuelasPorZona<T extends { cct: string }>(
  escuelas: T[],
  zonas: number[]
): T[] {
  if (zonas.length === 0) return escuelas;
  return escuelas.filter((e) => {
    const z = getZonaPorCct(e.cct);
    return z != null && zonas.includes(z);
  });
}

/** Parsea ?zona=1&zona=3 desde searchParams o page params */
export function parseZonasParam(z?: string | string[] | null): number[] {
  if (!z) return [];
  const arr = Array.isArray(z) ? z : [z];
  return arr
    .map((x) => parseInt(String(x), 10))
    .filter((n) => !isNaN(n) && n >= 0)
    .sort((a, b) => a - b);
}

/** Etiqueta compacta para el selector de zonas */
export function etiquetaFiltroZonas(zonas: number[]): string {
  if (zonas.length === 1) return zonas[0] === 0 ? "Sin asignar" : `Zona ${zonas[0]}`;
  return "Zonas";
}
