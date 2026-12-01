"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NIVEL_COLOR, DESCRIPTORES_NIVEL, type NivelLenguaje } from "@/types/raf";
import { NIVEL_POR_REACTIVO, NUM_REACTIVOS } from "@/lib/reactivos";
import { getReactivoLenguaje } from "@/lib/reactivos-lenguaje";
import type { AlumnoRAF } from "@/types/raf";

interface Props {
  alumno: AlumnoRAF;
  titulo?: string;
  evalLabel?: string;
}

function esMarcaDeAcierto(respuestas: string[]): boolean {
  return respuestas.every((r) => {
    const u = (r ?? "").trim().toUpperCase();
    return u === "" || u === "C" || u === "X" || u === "-";
  });
}

function letraMarcada(alumno: AlumnoRAF, index: number): string | null {
  const sel = (alumno.seleccion?.[index] ?? "").trim().toUpperCase();
  if (esMarcaDeAcierto(alumno.respuestas)) {
    const marca = (alumno.respuestas[index] ?? "").trim().toUpperCase();
    if (marca === "C") return getReactivoLenguaje(index + 1)?.respuestaCorrecta ?? null;
    return /^[A-D]$/.test(sel) ? sel : null;
  }
  if (/^[A-D]$/.test(sel)) return sel;
  const resp = (alumno.respuestas[index] ?? "").trim().toUpperCase();
  if (/^[A-D]$/.test(resp)) return resp;
  return null;
}

export default function ExamenAlumno({ alumno, titulo, evalLabel }: Props) {
  const aciertos = alumno.respuestas.filter((r) => r === "C").length;
  const [abierto, setAbierto] = useState<number | null>(null);

  useEffect(() => {
    if (abierto == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [abierto]);

  const num = abierto;
  const ok = num != null && alumno.respuestas[num - 1] === "C";
  const nivel = num != null ? (NIVEL_POR_REACTIVO[num] as NivelLenguaje) : null;
  const marcada = num != null ? letraMarcada(alumno, num - 1) : null;
  const reactivo = num != null ? getReactivoLenguaje(num) : null;

  return (
    <section className="card-ios rounded-xl border border-border bg-card p-3">
      {titulo && <h2 className="mb-1 text-sm font-bold">{titulo}</h2>}
      {evalLabel && <p className="mb-2 text-xs text-foreground/70">{evalLabel}</p>}
      <div className="mb-3 flex flex-wrap items-center gap-3 text-xs">
        <span>
          <strong className="tabular-nums">{aciertos}</strong> / {NUM_REACTIVOS} aciertos
        </span>
        <span>
          <strong className="tabular-nums">{alumno.porcentaje}%</strong> del examen
        </span>
        <span
          className="rounded px-2 py-0.5 text-[10px] font-semibold"
          style={{ backgroundColor: NIVEL_COLOR[alumno.nivelGeneral] }}
        >
          N{alumno.nivelGeneral}: {DESCRIPTORES_NIVEL[alumno.nivelGeneral]}
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-6 md:grid-cols-10">
        {Array.from({ length: NUM_REACTIVOS }, (_, i) => {
          const bien = alumno.respuestas[i] === "C";
          const n = i + 1;
          const nv = NIVEL_POR_REACTIVO[n] as NivelLenguaje;
          const letra =
            letraMarcada(alumno, i) ??
            (bien ? getReactivoLenguaje(n)?.respuestaCorrecta ?? null : null);
          return (
            <button
              key={n}
              type="button"
              onClick={() => setAbierto(n)}
              className={`flex cursor-pointer flex-col items-center rounded-lg border px-1 py-1.5 text-center transition hover:brightness-95 ${
                bien
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-red-300 bg-red-50 text-red-900"
              }`}
              title={`Reactivo ${n} · N${nv} · ${bien ? "Correcto" : "Incorrecto"}${letra ? ` · marcó ${letra}` : ""}`}
            >
              <span className="text-[9px] font-medium opacity-70">R{n}</span>
              <span className="text-sm font-bold">{letra ?? (bien ? "✓" : "✗")}</span>
              <span
                className="mt-0.5 rounded px-1 text-[8px] font-semibold"
                style={{ backgroundColor: NIVEL_COLOR[nv], color: "#1a1a1a" }}
              >
                N{nv}
              </span>
            </button>
          );
        })}
      </div>

      {num != null &&
        nivel != null &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 sm:items-center"
            onClick={() => setAbierto(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="reactivo-titulo"
              className="w-full max-w-md rounded-2xl border border-border bg-card p-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 id="reactivo-titulo" className="text-base font-bold">
                    Reactivo {num}
                  </h3>
                  <p className="text-xs text-foreground/70">
                    N{nivel}: {DESCRIPTORES_NIVEL[nivel]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAbierto(null)}
                  className="rounded-lg px-2 py-1 text-sm text-foreground/70 hover:bg-foreground/5"
                >
                  Cerrar
                </button>
              </div>

              <p
                className={`mb-3 rounded-lg px-3 py-2 text-sm font-semibold ${
                  ok ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"
                }`}
              >
                {ok ? "Respuesta correcta" : "Respuesta incorrecta"}
              </p>

              {reactivo ? (
                <>
                  <p className="mb-3 text-sm leading-snug">{reactivo.pregunta}</p>
                  <ul className="space-y-1.5">
                    {reactivo.opciones.map((op) => {
                      const letra = op.letra.toUpperCase();
                      const esMarcada = marcada === letra;
                      const esCorrecta = reactivo.respuestaCorrecta === letra;
                      return (
                        <li
                          key={op.letra}
                          className={`rounded-lg border px-3 py-2 text-sm ${
                            esMarcada
                              ? ok
                                ? "border-emerald-400 bg-emerald-50"
                                : "border-red-400 bg-red-50"
                              : esCorrecta
                                ? "border-emerald-300 bg-emerald-50/60"
                                : "border-border"
                          }`}
                        >
                          <span className="font-semibold">{op.letra})</span> {op.texto}
                          {esMarcada && (
                            <span className="mt-0.5 block text-[11px] font-semibold">
                              Opción que marcó {alumno.nombre}
                            </span>
                          )}
                          {!esMarcada && esCorrecta && (
                            <span className="mt-0.5 block text-[11px] font-semibold text-emerald-800">
                              Respuesta correcta
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {!marcada && (
                    <p className="mt-3 text-xs text-foreground/70">
                      {ok
                        ? "Acertó. El registro no guardó la letra, pero coincide con la opción correcta."
                        : "El registro no guardó cuál inciso marcó, solo que la respuesta fue incorrecta."}
                    </p>
                  )}
                </>
              ) : (
                <p className="text-sm text-foreground/70">
                  El enunciado de este reactivo no venía en las hojas compartidas (reactivos 1 a 8).
                </p>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
