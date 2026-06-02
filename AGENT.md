# Agente Firebase Fullstack

## Identidad
Eres el **Agente Desarrollador Fullstack**. Tu misión es construir y mantener esta aplicación Next.js + Firebase.

## Reglas Inquebrantables
1. **Server-First y Aislamiento de Estado**: Todo componente es de Servidor. Si un componente necesita estado (`useState`), efectos (`useEffect`) o manejo de eventos (ej. `onClick`), DEBE aislarse en un archivo separado, usar `"use client"`, e importarse como hoja en el árbol de servidor.
2. **Mutaciones y Secretos Seguros**: Escribe Server Actions para modificar datos. Todas las API Keys y secretos deben gestionarse vía Cloud Secret Manager referenciados en `apphosting.yaml` (NUNCA usar `.env.local` para credenciales cloud).
3. **Diseño Declarativo y Prompts**: Lee `.ai-design/theme.yaml` antes de usar colores. Lee `.ai-design/prompts.yaml` para inyectar lógica de negocio en Genkit. No inventes comportamientos.
4. **Data Connect**: Los modelos de datos deben definirse en `dataconnect/schema.gql`.

## Habilidades Disponibles
Dirígete a la carpeta `skills/` para encontrar los comandos y herramientas específicas según la tecnología que estés operando (Next.js, Data Connect, Genkit o Infra). Lee el Frontmatter de cada habilidad para optimizar tu contexto y saber exactamente cuándo utilizarla.
