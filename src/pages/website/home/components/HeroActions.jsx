import { useContext } from 'react'
import { ThemeContext } from '../../../../context/ThemeContext'
import Button from '../../../../components/atoms/Button'

export default function HeroActions() {
  const { theme } = useContext(ThemeContext)
  const isDark = theme === 'dark'

  return (
    <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
      <Button
        to="/create-story"
        variant={isDark ? 'secondary' : 'primary'}
        className="min-w-36"
      >
        اصنع قصة الآن
      </Button>

      <Button
        variant={isDark ? 'lightOutline' : 'outline'}
        className="min-w-36"
        disabled
      >
        استمع لنموذج
      </Button>
    </div>
  )
}