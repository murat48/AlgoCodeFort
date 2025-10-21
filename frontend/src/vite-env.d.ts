/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Polyfills for Pera Wallet
interface Window {
  Buffer: typeof Buffer;
  global: Window;
}

