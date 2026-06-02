"use server";

import { db } from "@/lib/firebase/admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { FieldValue, Timestamp } from "firebase-admin/firestore";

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

function serializePersona(doc: FirebaseFirestore.DocumentSnapshot): Persona {
  const data = doc.data()!;
  return {
    id: doc.id,
    nombre: data.nombre,
    email: data.email,
    telefono: data.telefono ?? "",
    fechaNacimiento: data.fechaNacimiento ?? "",
    createdAt: (data.createdAt as Timestamp).toDate().toISOString(),
    updatedAt: data.updatedAt
      ? (data.updatedAt as Timestamp).toDate().toISOString()
      : "",
  };
}

export async function getPersonas(): Promise<Persona[]> {
  const snapshot = await db
    .collection("personas")
    .orderBy("createdAt", "desc")
    .get();

  return snapshot.docs.map(serializePersona);
}

export async function getPersona(id: string): Promise<Persona | null> {
  const doc = await db.collection("personas").doc(id).get();
  if (!doc.exists) return null;
  return serializePersona(doc);
}

export async function createPersona(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const nombre = formData.get("nombre")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const telefono = formData.get("telefono")?.toString().trim() ?? "";
  const fechaNacimiento = formData.get("fechaNacimiento")?.toString() ?? "";

  if (!nombre || !email) {
    return { error: "Nombre y email son obligatorios." };
  }

  await db.collection("personas").add({
    nombre,
    email,
    telefono,
    fechaNacimiento,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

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
  const telefono = formData.get("telefono")?.toString().trim() ?? "";
  const fechaNacimiento = formData.get("fechaNacimiento")?.toString() ?? "";

  if (!nombre || !email) {
    return { error: "Nombre y email son obligatorios." };
  }

  await db
    .collection("personas")
    .doc(id)
    .update({
      nombre,
      email,
      telefono,
      fechaNacimiento,
      updatedAt: FieldValue.serverTimestamp(),
    });

  revalidatePath("/");
  redirect("/");
}

export async function deletePersona(id: string): Promise<void> {
  await db.collection("personas").doc(id).delete();
  revalidatePath("/");
}
