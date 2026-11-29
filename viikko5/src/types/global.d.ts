export {};

declare global {
  interface Window {
    _cfq?: unknown[][];
  }

  interface ImportMetaEnv {
    readonly VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}
