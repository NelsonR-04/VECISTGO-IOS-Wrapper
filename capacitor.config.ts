import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'cl.munistgo.vecistgo',
  appName: 'VECI STGO',
  webDir: '../FRONT-END/dist',
  server: {
    androidScheme: 'https',
    iosScheme: 'https',
    // Permitir navegación a dominios de OAuth
    allowNavigation: [
      'tramites.munistgo.cl',
      'claveunica.gob.cl',
      'accounts.claveunica.gob.cl',
      'accounts.google.com'
    ]
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#072E6D',
      androidScaleType: 'CENTER_CROP',
      showSpinner: true,
      iosSpinnerStyle: 'large',
      spinnerColor: '#FFC100',
      splashFullScreen: true,
      splashImmersive: true
    },
    Browser: {
      // Configuración para OAuth en iOS
      presentationStyle: 'popover'
    }
  },
  ios: {
    contentInset: 'automatic',
    scheme: 'VECI STGO',
  },
};

export default config;