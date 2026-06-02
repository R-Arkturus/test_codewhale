import { getPersona } from "@/app/actions/personas";
import { PersonForm } from "@/components/PersonForm";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditarPersonaPage({ params }: Props) {
  const { id } = await params;
  const persona = await getPersona(id);

  if (!persona) {
    notFound();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold font-heading text-text-main mb-6">
        Editar persona
      </h2>
      <div className="bg-surface rounded shadow-sm border border-gray-200 p-6 max-w-lg">
        <PersonForm persona={persona} />
      </div>
    </div>
  );
}
