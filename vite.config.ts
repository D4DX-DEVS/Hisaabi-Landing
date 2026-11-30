import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

const REQUIRED = [
  'VITE_UPI_ID', 'VITE_RAZORPAY_URL',
  'VITE_BANK_ACCOUNT_NAME', 'VITE_BANK_TID', 'VITE_BANK_NAME',
  'VITE_BANK_ACCOUNT_NUMBER', 'VITE_BANK_IFSC', 'VITE_BANK_BRANCH',
  'VITE_APPSTORE_URL', 'VITE_PLAYSTORE_URL', 'VITE_WEB_EDITION_URL',
  'VITE_CONTACT_EMAIL', 'VITE_CONTACT_PHONE_DISPLAY', 'VITE_CONTACT_PHONE_TEL', 'VITE_ADDRESS',
  'VITE_COMPANY_URL', 'VITE_PRIVACY_URL', 'VITE_TERMS_URL', 'VITE_CONTACT_US_URL',
]

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Fail the build (so a bad deploy never replaces a good one) if .env or the host's env is incomplete.
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env }
  const missing = REQUIRED.filter((k) => !env[k])
  if (missing.length) throw new Error(`Missing env vars: ${missing.join(', ')} (see .env.example)`)

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  }
})
