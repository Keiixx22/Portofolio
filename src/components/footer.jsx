import { ArrowUpRight } from 'lucide-react'
import { DISPLAY_NAME } from '@/data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-wrap site-footer__inner">
        <span>© {new Date().getFullYear()} {DISPLAY_NAME}. Crafted with care.</span>
        <a href="#home">Back to top <ArrowUpRight size={15} /></a>
      </div>
    </footer>
  )
}
