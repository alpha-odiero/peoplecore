import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import './index.css'
import { App } from './app/App'
import { AuthProvider } from '@/lib/auth'
import lightLogo from '@/assets/light mode.png'
import darkLogo from '@/assets/darkmode.png'

const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
if (favicon) {
  const syncFavicon = () => { favicon.href = document.documentElement.classList.contains('dark') ? darkLogo : lightLogo }
  syncFavicon()
  new MutationObserver(syncFavicon).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
}

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, refetchOnWindowFocus: false, retry: 1 } },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <App />
          <Toaster position="top-right" richColors toastOptions={{ style: { width: 'min(calc(100vw - 2rem), 356px)' } }} />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)
