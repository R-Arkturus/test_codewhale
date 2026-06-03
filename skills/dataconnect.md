---
name: dataconnect
description: Utiliza esta habilidad cuando necesites comandos relacionados con esquemas de bases de datos PostgreSQL, Firebase Data Connect o generación de SDKs.
---

# Habilidades: Firebase Data Connect (SQL)

> **Importante:** Ejecuta todos estos comandos desde el directorio raíz del proyecto (donde se ubica el `package.json`).

*   `firebase dataconnect:sdk:generate`: Genera los SDKs tipados de TypeScript tras modificar un esquema en `dataconnect/`.
*   `firebase emulators:start --only dataconnect`: Levanta la base de datos PostgreSQL local en el emulador.
*   `firebase deploy --only dataconnect`: Despliega y aplica las migraciones de esquemas en producción.
