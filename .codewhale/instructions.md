# Project Context & AI Instructions

> Este archivo guía a agentes como CodeWhale para entender la arquitectura y comportamiento esperado en este repositorio.

**Tipo de Proyecto**: Next.js 15 (App Router) + Firebase Data Connect (PostgreSQL) + Firebase Genkit + Tailwind CSS.

## 🚨 Reglas Criticas (OBLIGATORIO)
0. **NO USES FIRESTORE**: Toda la interacción de base de datos debe hacerse única y exclusivamente a través de Firebase Data Connect (SQL). Queda estrictamente prohibido importar o usar `firebase/firestore` o `firebase-admin/firestore`. Si no encuentras el SDK de Data Connect generado, detente y pide al usuario que corra el comando de generación, nunca hagas fallback a Firestore.
1. **Lee `AGENT.md` siempre**: Antes de proponer o implementar un cambio arquitectónico, debes revisar las reglas definidas en la raíz del proyecto (`AGENT.md`). Allí se definen las convenciones de Server Components, Client Components y Server Actions.
2. **Diseño Declarativo (`.ai-design/`)**: Cualquier modificación visual, rutas de navegación o flujos de IA DEBE respetar las definiciones en `.ai-design/`. 
   *Carga de contexto condicional:*
   - Si tu tarea involucra UI o componentes visuales -> LEE `.ai-design/theme.yaml` y `.ai-design/navigation.yaml`.
   - Si tu tarea involucra Inteligencia Artificial -> LEE `.ai-design/prompts.yaml`.
   - Si tu tarea es solo backend/SQL -> IGNORA la carpeta `.ai-design/` para no saturar tu contexto.
3. **Consulta las Habilidades (`skills/`)**: Para saber cómo compilar, hacer deploy, ejecutar la base de datos local o probar los flujos de IA, revisa los archivos markdown dentro de la carpeta `skills/`.

## 📁 Estructura del Proyecto
*   `app/`: Rutas y vistas de la aplicación (Server Components por defecto).
*   `app/actions/`: Mutaciones de datos (Server Actions).
*   `components/`: Componentes UI. Aquellos con interactividad (`useState`, `onClick`) deben ser extraídos aquí y usar `"use client"`.
*   `dataconnect/`: Definición de esquemas de base de datos relacional (GraphQL) y consultas.
*   `lib/`: Utilidades compartidas y configuración de Genkit/Firebase Admin.
*   `skills/`: Referencia de comandos para el agente IA.
*   `.ai-design/`: Configuración declarativa de diseño y prompts IA.