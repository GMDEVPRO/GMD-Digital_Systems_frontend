import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/helpers'

interface LogoProps {
  dark?: boolean
  className?: string
  onClick?: () => void
}

export function Logo({ dark, className, onClick }: LogoProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) { onClick(); return }
    navigate('/')
  }

  return (
    <span
      className={cn(
        'logo-mark',
        dark && 'border-white text-white after:border-l-white hover:border-white hover:text-white',
        className,
      )}
      onClick={handleClick}
      role="button"
    >
      <span className="flex flex-col items-center">
        <span className="font-display text-[15px] tracking-[3px] uppercase leading-none">
          GMD DIGITAL
        </span>
        <span className="font-body text-[9px] tracking-[4px] uppercase mt-0.5 text-ac text-center w-full">
          SYSTEMS
        </span>
      </span>
    </span>
  )
}
