"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { 
  listPersons, 
  getPersonById, 
  createPerson, 
  updatePerson, 
  deletePerson 
} from "@/lib/dataconnect";

export interface Persona {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
  createdAt: string;
  updatedAt: string;
}

interface ActionState {
  error: string;
}

export async function getPersonas(): Promise<Persona[]> {
  const response = await listPersons();
  return response.data.people.map(p => ({
    id: p.id,
    nombre: p.nombre,
    email: p.email,
    telefono: p.telefono ?? "",
    fechaNacimiento: p.fechaNacimiento ?? "",
    createdAt: p.createdAt,
    updatedAt: p.updatedAt ?? ""
  }));
}

export async function getPersona(id: string): Promise<Persona | null> {
  const response = await getPersonById({ id });
  const p = response.data.person;
  if (!p) return null;
  
  return {
    id: p.id,
    nombre: p.nombre,
    email: p.email,
    telefono: p.telefono ?? "",
    fechaNacimiento: p.fechaNacimiento ?? "",
    createdAt: p.createdAt,
    updatedAt: p.updatedAt ?? ""
  };
}

export async function createPersona(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const nombre = formData.get("nombre")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const telefono = formData.get("telefono")?.toString().trim() || null;
  const fechaNacimiento = formData.get("fechaNacimiento")?.toString() || null;

  if (!nombre || !email) {
    return { error: "Nombre y email son obligatorios." };
  }

  await createPerson({ nombre, email, telefono, fechaNacimiento });

  revalidatePath("/");
  redirect("/");
}

export async function updatePersona(
  id: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const nombre = formData.get("nombre")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const telefono = formData.get("telefono")?.toString().trim() || null;
  const fechaNacimiento = formData.get("fechaNacimiento")?.toString() || null;

  if (!nombre || !email) {
    return { error: "Nombre y email son obligatorios." };
  }

  await updatePerson({ id, nombre, email, telefono, fechaNacimiento });

  revalidatePath("/");
  redirect("/");
}

export async function deletePersona(id: string): Promise<void> {
  await deletePerson({ id });
  revalidatePath("/");
}
