import { Logo } from '@/components/ui/Logo'

const AUTH_LOGO_CLASS = 'h-auto w-[10.5rem] max-w-full object-contain sm:w-52 lg:w-56'

export function AuthLogo() {
  return <Logo darkOnly className={AUTH_LOGO_CLASS} />
}
