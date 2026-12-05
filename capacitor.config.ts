import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dock.app',
  appName: 'Dock',
  webDir: 'dist',
  server: {
    // Para ver cambios en tiempo real en tu celular (Live Reload):
    // 1. Reemplaza por tu IP local (ej. http://192.168.1.50:5173)
    // 2. Descomenta la siguiente línea y corre: npm run dev -- --host
    url: 'http://192.168.1.44:5173',
    cleartext: true,
  },
};

export default config;
