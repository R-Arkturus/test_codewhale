---
name: firebase-infra
description: Utiliza esta habilidad cuando necesites comandos relacionados con la Local Emulator Suite de Firebase, configuración de secretos (Secret Manager) o despliegues en App Hosting.
---

# Habilidades: Firebase Infraestructura y Despliegue

> **Importante:** Ejecuta todos estos comandos desde el directorio raíz del proyecto (donde se ubica el `package.json`).

*   `firebase emulators:start`: Levanta toda la Local Emulator Suite (Auth, Storage, Functions).
*   `firebase apphosting:secrets:set`: Configura un nuevo secreto de forma segura en Cloud Secret Manager.
*   `firebase deploy --only hosting`: Despliega directamente el frontend a App Hosting.
