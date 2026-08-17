import { Search, Sun, Moon, ChevronDown, Car } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Topbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex h-14 items-center justify-between bg-wine-600 px-4 text-white">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
          <Car className="h-4 w-4" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="rounded-full p-2 text-white/80 hover:bg-white/10"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-semibold text-wine-600">
              A
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-wine-600 bg-emerald-400" />
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <div className="text-xs font-semibold">admin@drivedesk.com</div>
            <div className="text-[11px] text-white/60"></div>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-white/60" />
        </div>
      </div>
    </header>
  )
}