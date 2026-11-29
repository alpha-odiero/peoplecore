import lightLogo from '@/assets/light mode.png'
import darkLogo from '@/assets/darkmode.png'

const LOGOS = {
  light: { src: lightLogo, width: 593, height: 135 },
  dark: { src: darkLogo, width: 345, height: 70 },
}

interface LogoProps {
  className?: string
  variant?: 'auto' | 'light' | 'dark'
  darkOnly?: boolean
}

export function Logo({ className = '', variant = 'auto', darkOnly = false }: LogoProps) {
  const resolved = darkOnly ? 'dark' : variant
  if (resolved !== 'auto') {
    const logo = LOGOS[resolved]
    return <img src={logo.src} alt="PeopleCore" width={logo.width} height={logo.height} className={className} />
  }
  return (
    <>
      <img src={LOGOS.light.src} alt="PeopleCore" width={LOGOS.light.width} height={LOGOS.light.height} className={`${className} dark:hidden`} />
      <img src={LOGOS.dark.src} alt="PeopleCore" width={LOGOS.dark.width} height={LOGOS.dark.height} className={`${className} hidden dark:block`} />
    </>
  )
}
