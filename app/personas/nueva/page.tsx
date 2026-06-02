import { PersonForm } from "@/components/PersonForm";

export default function NuevaPersonaPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold font-heading text-text-main mb-6">
        Nueva persona
      </h2>
      <div className="bg-surface rounded shadow-sm border border-gray-200 p-6 max-w-lg">
        <PersonForm />
      </div>
    </div>
  );
}
