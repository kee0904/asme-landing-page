import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Globe2, Instagram, Twitter } from 'lucide-react'
import AboutSection from './components/AboutSection'
import FeaturedVideoSection from './components/FeaturedVideoSection'
import PhilosophySection from './components/PhilosophySection'
import ServicesSection from './components/ServicesSection'

const heroVideo = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4'

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const animationRef = useRef<number | null>(null)
  const loopTimerRef = useRef<number | null>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const fadeTo = useCallback((target: number, duration: number) => {
    const video = videoRef.current
    if (!video) return
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current)
    const start = performance.now()
    const initial = Number(video.style.opacity || 0)
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      video.style.opacity = String(initial + (target - initial) * progress)
      if (progress < 1) animationRef.current = requestAnimationFrame(tick)
      else animationRef.current = null
    }
    animationRef.current = requestAnimationFrame(tick)
  }, [])

  const onCanPlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    void video.play().catch(() => undefined)
    fadeTo(1, 500)
  }, [fadeTo])

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current
    if (video && Number.isFinite(video.duration) && video.duration - video.currentTime <= 0.55 && !video.dataset.fadingOut) {
      video.dataset.fadingOut = 'true'
      fadeTo(0, 500)
    }
  }, [fadeTo])

  const onEnded = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.style.opacity = '0'
    video.dataset.fadingOut = ''
    loopTimerRef.current = window.setTimeout(() => {
      video.currentTime = 0
      void video.play().then(() => fadeTo(1, 500)).catch(() => undefined)
    }, 100)
  }, [fadeTo])

  useEffect(() => () => {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current)
    if (loopTimerRef.current !== null) window.clearTimeout(loopTimerRef.current)
  }, [])

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden bg-black">
      <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover object-bottom opacity-0" src={heroVideo} muted autoPlay playsInline preload="auto" onCanPlay={onCanPlay} onTimeUpdate={onTimeUpdate} onEnded={onEnded} aria-hidden="true" />
      <div className="absolute inset-0 bg-black/25" />
      <nav className="relative z-20 w-full px-4 py-5 sm:px-6 sm:py-6" aria-label="Main navigation">
        <div className="liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3 sm:px-6">
          <div className="flex items-center">
            <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-white" aria-label="Asme home"><Globe2 size={23} strokeWidth={1.7} /><span>Asme</span></a>
            <div className="ml-8 hidden items-center gap-8 md:flex">
              <a href="#services" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Features</a>
              <a href="#services" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Pricing</a>
              <a href="#about" className="text-sm font-medium text-white/80 transition-colors hover:text-white">About</a>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#subscribe" className="text-sm font-medium text-white">Sign Up</a>
            <a href="#subscribe" className="liquid-glass rounded-full px-5 py-2 text-sm font-medium text-white sm:px-6">Login</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex flex-1 -translate-y-[8%] flex-col items-center justify-center px-4 py-12 text-center sm:-translate-y-[20%] sm:px-6">
        <h1 className="mb-8 whitespace-nowrap text-[clamp(3.7rem,12vw,9rem)] leading-none tracking-tight text-white sm:mb-10 sm:text-8xl lg:text-9xl" style={{ fontFamily: '"Instrument Serif", serif' }}>Know it then <em className="italic">all</em></h1>
        <form id="subscribe" onSubmit={handleSubscribe} className="liquid-glass flex w-full max-w-xl items-center gap-3 rounded-full py-2 pl-6 pr-2 text-left">
          <label htmlFor="email" className="sr-only">Email address</label>
          <input id="email" type="email" required value={email} onChange={(event) => { setEmail(event.target.value); setSubmitted(false) }} placeholder="Enter your email" className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/40" />
          <button aria-label="Subscribe" type="submit" className="relative z-10 rounded-full bg-white p-3 text-black transition-transform hover:scale-105"><ArrowRight size={20} /></button>
        </form>
        <p role="status" className="mt-2 min-h-4 text-xs text-white/70">{submitted ? 'Thanks for subscribing.' : ''}</p>
        <p className="mt-3 max-w-xl px-4 text-sm leading-relaxed text-white">Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.</p>
        <a href="#about" className="liquid-glass mt-8 rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5">Our manifesto</a>
      </main>

      <div className="relative z-10 flex justify-center gap-4 pb-10 sm:pb-12" aria-label="Social links">
        <motion.a whileHover={{ y: -3 }} href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"><Instagram size={20} /></motion.a>
        <motion.a whileHover={{ y: -3 }} href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter" className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"><Twitter size={20} /></motion.a>
        <motion.a whileHover={{ y: -3 }} href="#top" aria-label="Back to top" className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"><Globe2 size={20} /></motion.a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <div id="about"><AboutSection /></div>
      <FeaturedVideoSection />
      <PhilosophySection />
      <ServicesSection />
    </>
  )
}
