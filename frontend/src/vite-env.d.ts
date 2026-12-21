interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_OAUTH_URL: string
  readonly VITE_OAUTH_CLIENT_ID: string
  readonly VITE_HOST_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}