function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-24 bg-gradient-to-br from-sky-200 via-purple-200 to-white animate-gradient-slow">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-gray-800 animate-fade-in" style={{ animationDuration: '1.5s' }}>
          Pause. Breathe. Begin again.
        </h1>
        <p className="text-lg md:text-2xl text-gray-600 animate-fade-in" style={{ animationDelay: '0.2s', animationDuration: '1.6s' }}>
          A minimalist breathing companion that helps you slow down, refocus, and build calm — one breath at a time.
        </p>
        <a href="#waitlist" className="inline-block px-6 py-3 bg-blue-300 text-white rounded-md hover:bg-blue-400 focus:ring-2 focus:ring-blue-200/70 focus:outline-none transition">
          Join the Waitlist
        </a>
      </div>
    </section>
  )
}

export default Hero

