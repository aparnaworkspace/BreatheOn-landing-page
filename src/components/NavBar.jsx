import { useState } from 'react'

function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/40 backdrop-blur-md border-b border-white/60">
      <nav className="mx-auto max-w-6xl px-4 py-3 md:py-4 flex items-center justify-between text-gray-700">
        <a href="#home" className="font-light tracking-wide text-gray-800">BreatheOn</a>
        <button
          aria-label="Toggle navigation"
          className="md:hidden p-2 rounded hover:bg-white/60 transition"
          onClick={() => setOpen(v => !v)}
        >
          <span className="block w-6 h-[2px] bg-gray-700 mb-1"></span>
          <span className="block w-6 h-[2px] bg-gray-700 mb-1"></span>
          <span className="block w-6 h-[2px] bg-gray-700"></span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="hover:text-gray-900 transition-colors">Home</a>
          <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
          <a href="#waitlist" className="px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-white/60 hover:bg-white/90 transition-colors">Join Waitlist</a>
        </div>
      </nav>
      {open && (
        <div className="md:hidden mx-auto max-w-6xl px-4 pb-4">
          <div className="flex flex-col gap-2 text-gray-700">
            <a href="#home" onClick={() => setOpen(false)} className="py-2 px-2 rounded hover:bg-white/60 transition-colors">Home</a>
            <a href="#features" onClick={() => setOpen(false)} className="py-2 px-2 rounded hover:bg-white/60 transition-colors">Features</a>
            <a href="#waitlist" onClick={() => setOpen(false)} className="py-2 px-2 rounded bg-white/70 border border-white/60 rounded-full text-center hover:bg-white/90 transition-colors">Join Waitlist</a>
          </div>
        </div>
      )}
    </header>
  )
}

export default NavBar


