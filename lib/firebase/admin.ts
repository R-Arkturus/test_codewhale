import { initializeApp, getApps, applicationDefault } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function getAdminApp() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const projectId =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-project";

  // Emulador local: no requiere credenciales
  if (process.env.FIRESTORE_EMULATOR_HOST) {
    console.log("🔥 Usando emulador de Firestore:", process.env.FIRESTORE_EMULATOR_HOST);
    return initializeApp({ projectId });
  }

  // Producción (Firebase App Hosting): usa Application Default Credentials
  console.log("☁️  Usando Firestore en producción con ADC");
  return initializeApp({
    projectId,
    credential: applicationDefault(),
  });
}

export const adminApp = getAdminApp();
export const db = getFirestore(adminApp);
