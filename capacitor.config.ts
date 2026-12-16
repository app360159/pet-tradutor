import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.pettradutor.web',
  appName: 'PetTradutor',
  webDir: 'dist',
  backgroundColor: '#00053d',
  server: {
    androidScheme: 'https',
  },
};

export default config;
