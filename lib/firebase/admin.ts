import { initializeApp, getApps, applicationDefault, App } from "firebase-admin/app";

let _adminApp: App | null = null;

export function getAdminApp(): App {
  if (_adminApp) return _adminApp;

  const projectId =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-project";

  // Emulador local: no requiere credenciales
  if (process.env.FIREBASE_EMULATOR_HUB) {
    console.log("🔥 Conectando a emulador de Firebase:", process.env.FIREBASE_EMULATOR_HUB);
    _adminApp = initializeApp({ projectId });
    return _adminApp;
  }

  // Producción (Cloud Run / App Hosting): usa ADC
  console.log("☁️  Inicializando Firebase en producción (ADC) para proyecto:", projectId);
  _adminApp = initializeApp({
    projectId,
    credential: applicationDefault(),
  });
  return _adminApp;
}
