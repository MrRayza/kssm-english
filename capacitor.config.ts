import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'my.edu.kssm.english',
  appName: 'English KSSM',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
