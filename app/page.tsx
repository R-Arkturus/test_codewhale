import { getPersonas } from "@/app/actions/personas";
import { PersonList } from "@/components/PersonList";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const personas = await getPersonas();

  return (
    <div>
      <h2 className="text-2xl font-bold font-heading text-text-main mb-6">
        Personas registradas
      </h2>
      <PersonList personas={personas} />
    </div>
  );
}
