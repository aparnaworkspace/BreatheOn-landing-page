function Features() {
  const features = [
    {
      emoji: '🌬️',
      title: 'Breathe Better',
      description: 'Simple visual cues guide mindful breathing.'
    },
    {
      emoji: '🧘‍♀️',
      title: 'Reset Mindfully',
      description: 'Tiny pauses, big impact on focus.'
    },
    {
      emoji: '💡',
      title: 'Track Calm',
      description: 'See your progress as you build calm habits.'
    }
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-transparent to-white/20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center space-y-4 p-8 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/50 shadow-sm hover:bg-white/60 hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ 
                animationDelay: `${0.2 * index}s`,
                animationFillMode: 'both'
              }}
            >
              <div className="text-5xl mb-4">
                {feature.emoji}
              </div>
              <h3 className="text-2xl font-light text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

