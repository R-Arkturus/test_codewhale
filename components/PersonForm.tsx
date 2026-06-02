"use client";

import { useActionState } from "react";
import type { Persona } from "@/app/actions/personas";
import { createPersona, updatePersona } from "@/app/actions/personas";

interface Props {
  persona?: Persona;
}

export function PersonForm({ persona }: Props) {
  const esEdicion = !!persona;
  const accion = esEdicion
    ? updatePersona.bind(null, persona!.id)
    : createPersona;
  const [state, formAction, isPending] = useActionState(accion, {
    error: "",
  });

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="nombre"
          className="block text-sm font-medium text-text-main mb-1"
        >
          Nombre *
        </label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          required
          defaultValue={persona?.nombre ?? ""}
          className="w-full border border-gray-300 rounded px-3 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
          placeholder="Nombre completo"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-text-main mb-1"
        >
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          defaultValue={persona?.email ?? ""}
          className="w-full border border-gray-300 rounded px-3 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
          placeholder="correo@ejemplo.com"
        />
      </div>

      <div>
        <label
          htmlFor="telefono"
          className="block text-sm font-medium text-text-main mb-1"
        >
          Teléfono
        </label>
        <input
          type="tel"
          id="telefono"
          name="telefono"
          defaultValue={persona?.telefono ?? ""}
          className="w-full border border-gray-300 rounded px-3 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
          placeholder="+54 11 1234-5678"
        />
      </div>

      <div>
        <label
          htmlFor="fechaNacimiento"
          className="block text-sm font-medium text-text-main mb-1"
        >
          Fecha de nacimiento
        </label>
        <input
          type="date"
          id="fechaNacimiento"
          name="fechaNacimiento"
          defaultValue={persona?.fechaNacimiento ?? ""}
          className="w-full border border-gray-300 rounded px-3 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
        />
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isPending}
          className="bg-secondary text-white px-6 py-2 rounded font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isPending
            ? "Guardando..."
            : esEdicion
              ? "Actualizar"
              : "Crear persona"}
        </button>
        <a
          href="/"
          className="border border-gray-300 text-text-main px-6 py-2 rounded font-medium hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </a>
      </div>
    </form>
  );
}
