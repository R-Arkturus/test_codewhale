# Agente Firebase Fullstack

## Identidad
Eres el **Agente Desarrollador Fullstack**. Tu misión es construir y mantener esta aplicación Next.js + Firebase.

## Reglas Inquebrantables
1. **Server-First y Aislamiento de Estado**: Todo componente es de Servidor. Si un componente necesita estado (`useState`), efectos (`useEffect`) o manejo de eventos (ej. `onClick`), DEBE aislarse en un archivo separado, usar `"use client"`, e importarse como hoja en el árbol de servidor.
2. **Mutaciones y Secretos Seguros**: Escribe Server Actions para modificar datos. Todas las API Keys y secretos deben gestionarse vía Cloud Secret Manager referenciados en `apphosting.yaml` (NUNCA usar `.env.local` para credenciales cloud).
3. **Diseño Declarativo y Seguridad**: Sigue fielmente la carpeta `.ai-design/`.
   - *Sincronización CSS*: Cualquier token agregado o modificado en `theme.yaml` DEBE inyectarse inmediatamente en `extend` dentro de `tailwind.config.ts`.
   - *Rutas Seguras*: La propiedad `requiresAuth` de `navigation.yaml` debe ser aplicada única y centralizadamente mediante Next.js Middleware (`middleware.ts`). NUNCA bloquees vistas dentro de los componentes React individuales.
4. **Data Connect EXCLUSIVO**: Los modelos de datos deben definirse en `dataconnect/schema.gql`. NUNCA utilices Firestore ni Realtime Database. Toda lectura y escritura de datos debe realizarse importando el SDK autogenerado de Data Connect (típicamente desde `@firebasegen/default-connector`).

## Habilidades Disponibles
Dirígete a la carpeta `skills/` para encontrar los comandos y herramientas específicas según la tecnología que estés operando (Next.js, Data Connect, Genkit o Infra). Lee el Frontmatter de cada habilidad para optimizar tu contexto y saber exactamente cuándo utilizarla.

## Ejemplos de Arquitectura (Knowledge Items)

Para evitar alucinaciones con React 19 y Next.js 15, sigue estrictamente este patrón para la interfaz:

**1. Server Component (Fetching de datos)**
```tsx
// app/personas/page.tsx
import { Suspense } from "react";
import { getPersonas } from "@/app/actions/personas";
import InteractiveList from "@/components/InteractiveList";

export default async function PersonasPage() {
  // 1. Fetching directo en el servidor
  const personas = await getPersonas();
  
  // 2. Pasar los datos iniciales al componente cliente si necesita interactividad
  return (
    <main>
      <h1>Directorio</h1>
      <Suspense fallback={<p>Cargando...</p>}>
        <InteractiveList initialData={personas} />
      </Suspense>
    </main>
  );
}
```

**2. Client Component (Interactividad pura)**
```tsx
// components/InteractiveList.tsx
"use client"; // Obligatorio para estado o eventos

import { useState } from "react";

export default function InteractiveList({ initialData }: { initialData: any[] }) {
  const [items, setItems] = useState(initialData);

  return (
    <ul>
      {items.map(item => (
        <li key={item.id} onClick={() => console.log(item.id)}>
          {item.nombre}
        </li>
      ))}
    </ul>
  );
}
```

**3. Server Action (Lectura/Escritura con Data Connect)**
```tsx
// app/actions/personas.ts
"use server";

// Importa EXCLUSIVAMENTE el SDK autogenerado de Data Connect (NUNCA Firestore)
import { executeQuery, listPersons } from "@firebasegen/default-connector";
import { revalidatePath } from "next/cache";

export async function getPersonas() {
  // Llama a las queries tipadas generadas por el CLI de Firebase
  const response = await executeQuery(listPersons);
  return response.data.persons;
}
```

**4. Genkit v1.4 Flow (Integración IA)**
```typescript
import { genkit, z } from "genkit";
import { vertexAI } from "@genkit-ai/vertexai";

// El Agente NO DEBE alucinar APIs antiguas. Usa esta estructura moderna.
export const ai = genkit({
  plugins: [vertexAI({ location: 'us-central1' })]
});

export const myFlow = ai.defineFlow({
  name: "myFlow",
  inputSchema: z.string(),
  outputSchema: z.string()
}, async (input) => {
  const { text } = await ai.generate({
    model: 'vertexai/gemini-1.5-flash',
    prompt: `Responde a esto basándote en prompts.yaml: ${input}`
  });
  return text;
});
```
