import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Features from './components/Features'
import WaitlistForm from './components/WaitlistForm'

function App() {
  return (
    <div className="bg-gradient-to-b from-sky-200 via-purple-200 to-white text-gray-800">
      <NavBar />
      <section id="home">
        <Hero />
      </section>
      <div id="features">
        <Features />
      </div>
      <section id="waitlist" className="py-16 px-4 bg-white">
        <WaitlistForm />
      </section>
      <footer className="px-6 py-10 border-t border-white/60 bg-gradient-to-b from-white/40 to-white/70 text-gray-700">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <a href="https://www.linkedin.com/in/aparnasajeevan" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-full bg-white/70 border border-white/60 hover:bg-white/90 transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-700"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zM8.5 8h3.8v2.05h.05c.53-1 1.82-2.05 3.74-2.05 4 0 4.74 2.63 4.74 6.05V23h-4v-6.6c0-1.58-.03-3.62-2.2-3.62-2.2 0-2.54 1.72-2.54 3.5V23h-4V8z"/></svg>
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter" className="p-2 rounded-full bg-white/70 border border-white/60 hover:bg-white/90 transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-700"><path d="M23.95 4.57a10 10 0 0 1-2.82.77 4.93 4.93 0 0 0 2.16-2.72 9.86 9.86 0 0 1-3.12 1.2 4.92 4.92 0 0 0-8.39 4.49 13.96 13.96 0 0 1-10.15-5.15 4.93 4.93 0 0 0 1.52 6.57A4.9 4.9 0 0 1 .96 8.8v.06a4.92 4.92 0 0 0 3.95 4.82 4.93 4.93 0 0 1-2.21.08 4.93 4.93 0 0 0 4.6 3.42A9.88 9.88 0 0 1 0 19.54a13.94 13.94 0 0 0 7.56 2.21c9.05 0 14-7.5 14-14v-.64a9.93 9.93 0 0 0 2.39-2.49z"/></svg>
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2 rounded-full bg-white/70 border border-white/60 hover:bg-white/90 transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-700"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.65 0 3 1.35 3 3v10c0 1.65-1.35 3-3 3H7c-1.65 0-3-1.35-3-3V7c0-1.65 1.35-3 3-3zm5 3.5A5.5 5.5 0 1 0 17.5 13 5.51 5.51 0 0 0 12 7.5zm0 2A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zm5.75-3.25a1 1 0 1 0 1 1 1 1 0 0 0-1-1z"/></svg>
            </a>
          </div>

          <div className="text-sm text-gray-600 flex items-center gap-6">
            <a href="#" className="hover:text-gray-800 transition">Privacy Policy</a>
            <span className="opacity-70">@2025 | Built mindfully by Aparna Sajeevan</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
