import lightLogo from '@/assets/light mode.png'
import darkLogo from '@/assets/darkmode.png'

interface LogoProps {
  className?: string
  darkOnly?: boolean
}

export function Logo({ className = '', darkOnly = false }: LogoProps) {
  if (darkOnly) return <img src={darkLogo} alt="PeopleCore" className={className} />
  return (
    <>
      <img src={lightLogo} alt="PeopleCore" className={`${className} dark:hidden`} />
      <img src={darkLogo} alt="PeopleCore" className={`${className} hidden dark:block`} />
    </>
  )
}
