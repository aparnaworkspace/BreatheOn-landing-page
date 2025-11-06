import { useState } from 'react'
import { supabase } from '../lib/supabase'
import confetti from 'canvas-confetti'

function WaitlistForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError(null)
  }

  const triggerConfetti = () => {
    const colors = ['#A7C7E7', '#D8B4FE', '#FFFFFF']
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: colors,
      startVelocity: 20,
      gravity: 0.8,
      scalar: 0.6,
      ticks: 200,
      decay: 0.94
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { data, error: submitError } = await supabase
        .from('waitlist')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message || null
          }
        ])
        .select()

      if (submitError) {
        // Surface the Supabase/PostgREST error message to the user
        throw submitError
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      triggerConfetti()
    } catch (err) {
      console.error('Error submitting form:', err)
      // Prefer the Supabase error message when available
      const readableMessage = (err && (err.message || err.error_description || err.hint)) || 'Unexpected error. Please try again.'
      setError(readableMessage)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block px-8 py-4 bg-green-100/60 backdrop-blur-md rounded-full text-green-700 font-light text-lg border border-green-200/40">
              You're one breath closer to calm!
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl mx-auto w-full">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Join the Waitlist
          </h2>
          <p className="text-lg text-gray-600 font-light max-w-xl mx-auto">
            Be among the first to experience BreatheOn.
            <br />
            We'll notify you when we're ready.
          </p>
        </div>

        <div className="rounded-2xl bg-white/70 backdrop-blur-md border border-white/60 shadow-sm p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in">
          <div className="space-y-5">
            <div className="rounded-[10px] p-[1px] bg-gradient-to-r from-sky-200/70 via-purple-200/70 to-white/70 shadow focus-within:from-sky-200/90 focus-within:via-purple-200/90">
              <div className="rounded-[10px] bg-white/80 backdrop-blur-md shadow-md border border-white/70 hover:shadow-lg transition-shadow">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full px-6 py-4 bg-transparent rounded-[10px] text-gray-700 font-light text-base focus:outline-none focus:ring-2 focus:ring-sky-200/70 focus:bg-white/90 transition-all duration-300 placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="rounded-[10px] p-[1px] bg-gradient-to-r from-sky-200/70 via-purple-200/70 to-white/70 shadow focus-within:from-sky-200/90 focus-within:via-purple-200/90">
              <div className="rounded-[10px] bg-white/80 backdrop-blur-md shadow-md border border-white/70 hover:shadow-lg transition-shadow">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Where we can reach you"
                  required
                  className="w-full px-6 py-4 bg-transparent rounded-[10px] text-gray-700 font-light text-base focus:outline-none focus:ring-2 focus:ring-sky-200/70 focus:bg-white/90 transition-all duration-300 placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="rounded-[10px] p-[1px] bg-gradient-to-r from-sky-200/70 via-purple-200/70 to-white/70 shadow focus-within:from-sky-200/90 focus-within:via-purple-200/90">
              <div className="rounded-[10px] bg-white/80 backdrop-blur-md shadow-md border border-white/70 hover:shadow-lg transition-shadow">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please specify your interest / curiosity"
                  rows="4"
                  className="w-full px-6 py-4 bg-transparent rounded-[10px] text-gray-700 font-light text-base focus:outline-none focus:ring-2 focus:ring-sky-200/70 focus:bg-white/90 transition-all duration-300 placeholder:text-gray-400 resize-none"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm font-light text-center animate-fade-in">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-4 rounded-[10px] text-gray-800 font-light text-base border border-white/70 shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-sky-200/90 via-purple-200/90 to-white/90 hover:from-sky-200 hover:via-purple-200 hover:to-white hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-sky-200/70"
          >
            {loading ? 'Joining...' : 'Join the Waitlist'}
          </button>
        </form>
        </div>
      </div>
    </section>
  )
}

export default WaitlistForm
