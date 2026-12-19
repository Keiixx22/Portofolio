import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { DISPLAY_NAME } from '@/data'
import { useTheme } from '@/lib/theme'

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <header className="site-header">
      <div className="site-header__inner page-wrap">
        <a className="brand" href="#home" aria-label={`${DISPLAY_NAME}, back to top`}>
          <span className="brand__mark" aria-hidden="true">
            <span>{DISPLAY_NAME[0]}</span>
          </span>
          <span className="brand__name">{DISPLAY_NAME}<br /><small>WEB DEVELOPER</small></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="site-header__actions">
          <button className="theme-toggle" type="button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}>
            {resolvedTheme === 'dark' ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
          </button>
          <a href="#contact" className="header-contact">Let’s talk <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  )
}
