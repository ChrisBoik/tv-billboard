import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'dev.boik.billboard',
  appName: 'TV Billboard',
  webDir: 'out',
  server:{
    hostname: 'localhost',
    url: 'http://192.168.0.42:3000',
    cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 500,
    },
  },
};

export default config;