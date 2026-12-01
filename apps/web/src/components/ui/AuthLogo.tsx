import { Logo } from '@/components/ui/Logo'

const AUTH_LOGO_CLASS = 'h-auto w-32 max-w-full object-contain sm:w-44 lg:w-56'

export function AuthLogo() {
  return <Logo darkOnly className={AUTH_LOGO_CLASS} />
}
