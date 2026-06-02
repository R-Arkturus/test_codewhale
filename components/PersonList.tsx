"use client";

import type { Persona } from "@/app/actions/personas";
import { deletePersona } from "@/app/actions/personas";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Props {
  personas: Persona[];
}

export function PersonList({ personas }: Props) {
  const router = useRouter();

  const handleDelete = async (id: string, nombre: string) => {
    if (!confirm(`¿Eliminar a "${nombre}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    await deletePersona(id);
    router.refresh();
  };

  if (personas.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-muted text-lg mb-4">
          No hay personas registradas.
        </p>
        <Link
          href="/personas/nueva"
          className="inline-block bg-secondary text-white px-6 py-2 rounded font-medium hover:opacity-90 transition-opacity"
        >
          Crear la primera persona
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <Link
          href="/personas/nueva"
          className="inline-block bg-accent text-white px-4 py-2 rounded font-medium hover:opacity-90 transition-opacity"
        >
          + Nueva persona
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-surface rounded shadow-sm border border-gray-200">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="text-left px-4 py-3 text-sm font-semibold text-text-main">
                Nombre
              </th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-text-main">
                Email
              </th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-text-main">
                Teléfono
              </th>
              <th className="text-left px-4 py-3 text-sm font-semibold text-text-main">
                Fecha Nac.
              </th>
              <th className="text-right px-4 py-3 text-sm font-semibold text-text-main">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {personas.map((persona) => (
              <tr
                key={persona.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 text-text-main">{persona.nombre}</td>
                <td className="px-4 py-3 text-text-muted text-sm">
                  {persona.email}
                </td>
                <td className="px-4 py-3 text-text-muted text-sm">
                  {persona.telefono}
                </td>
                <td className="px-4 py-3 text-text-muted text-sm">
                  {persona.fechaNacimiento}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex gap-2 justify-end">
                    <Link
                      href={`/personas/${persona.id}/editar`}
                      className="text-secondary hover:underline text-sm font-medium"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(persona.id, persona.nombre)}
                      className="text-red-600 hover:underline text-sm font-medium cursor-pointer"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
