import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const videoUrl = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4'

export default function FeaturedVideoSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section ref={ref} className="overflow-hidden bg-black px-6 pb-20 pt-6 md:pb-32 md:pt-10">
      <motion.div initial={{ opacity: 0, y: 60 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }} className="relative mx-auto aspect-video max-w-6xl overflow-hidden rounded-3xl bg-white/[.03]">
        <video className="h-full w-full object-cover" src={videoUrl} muted autoPlay loop playsInline preload="auto" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 p-5 sm:p-6 md:flex-row md:items-end md:justify-between md:p-10">
          <div className="liquid-glass max-w-md rounded-2xl p-5 md:p-8">
            <p className="mb-3 text-xs uppercase tracking-[.2em] text-white/50">Our Approach</p>
            <p className="text-sm leading-relaxed text-white md:text-base">We believe in the power of curiosity-driven exploration. Every project starts with a question, and every answer opens a new door to innovation.</p>
          </div>
          <motion.a href="#services" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="liquid-glass inline-flex shrink-0 items-center rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5">Explore more</motion.a>
        </div>
      </motion.div>
    </section>
  )
}
