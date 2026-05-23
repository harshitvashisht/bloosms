'use client'

import { useEffect, useState } from 'react'

const slides = [
  {
    bg: '#eadcf7',
    textColor: '#b90b34',
    titleTop: 'Divinity Came With:',
    titleMain: 'Lotus',
    titleBottom: 'And Stayed Eternal !',
    image: 'https://images.unsplash.com/photo-1594882471743-2758d2ce5f00?q=200&w=1284&h=344.4&fit=crop&crop=center',
    imagePosition: 'center 40%',
  },
  {
    bg: '#dfeaf8',
    textColor: '#9c4a24',
    titleTop: 'Memories We Made',
    titleMain: 'Flowers',
    titleBottom: 'Stayed !',
    image: 'https://images.unsplash.com/photo-1778919392147-f1a95eec3fa6?q=200&w=1284&h=344.4&fit=crop&crop=center',
    imagePosition: 'center 20%',
  },
  {
    bg: '#fff1f4',
    textColor: '#e9e9e9e3',
    titleTop: 'Bouquet made to',
    titleMain: 'Impress',
    titleBottom: 'and Express !',
    image: 'https://plus.unsplash.com/premium_photo-1671815629144-2ea0698bb3c9?w=2400&h=700&fit=crop&crop=center&auto=format&q=80',
    imagePosition: 'center 30%',
  },
  {
    bg: '#eef7e8',
    textColor: '#e80c0c',
    titleTop: 'Home Filled with',
    titleMain: 'Flowers',
    titleBottom: 'Radiates Energy !',
    image: 'https://plus.unsplash.com/premium_photo-1664391914821-29ee0b3d98ee?q=200&w=1284&h=344&fit=crop&crop=center',
    imagePosition: 'center center',
  },
  {
    bg: '#fff7e7',
    textColor: '#a65b00',
    titleTop: 'Your Occasions And',
    titleMain: 'Our',
    titleBottom: 'Flowers !',
    image: 'https://images.unsplash.com/photo-1602615576820-ea14cf3e476a?q=200&w=1284&h=344.4&fit=crop&crop=center',
    imagePosition: 'center 35%',
  },
]

const categories = ['Door-Step Delivery', 'Cut-Flowers', 'Pooja Phool', 'Fresh Phool', 'Personlised', 'Bengaluru']

export default function HeroSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  return (
    <>
      <style>{`div::-webkit-scrollbar { display: none; }`}</style>

      {/* ───────────────── CATEGORY NAV ───────────────── */}
      <div className="border-y border-[#e5e5e5] bg-white w-full overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: 'clamp(38px, 3.5vw, 46px)',
            width: 'max-content',
            minWidth: '100%',
            justifyContent: 'center',
            padding: '0 clamp(8px, 2vw, 18px)',
          }}
        >
          {categories.map((item, index) => (
            <div key={item} className="flex items-center">
              <div
                className="whitespace-nowrap font-medium text-[#222] transition hover:text-[#C2185B]"
                style={{
                  fontSize: 'clamp(10px, 1.1vw, 14px)',
                  padding: '0 clamp(4px, 0.8vw, 12px)',
                  margin: 'clamp(4px, 1vw, 12px)',
                }}
              >
                {item}
              </div>
              {index !== categories.length - 1 && (
                <div
                  style={{
                    width: '1px',
                    height: 'clamp(14px, 2vw, 20px)',
                    background: '#dddddd',
                    flexShrink: 0,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <br />

      {/* ───────────────── HERO BANNER ───────────────── */}
      <section className="w-full bg-[#fafafa] pb-12">
        <div className="mx-auto mt-20 max-w-[1284px] px-6">
          <div
            className="relative overflow-hidden rounded-[38px]"
            style={{ background: slide.bg, height: 'clamp(180px, 30vw, 344px)', margin: 5 }}
          >
            {/* FULL IMAGE */}
            <img
              src={slide.image}
              alt={slide.titleMain}
              className="absolute inset-0 z-10 h-full w-full object-cover"
              style={{ objectPosition: slide.imagePosition }}
            />

            {/* GRADIENT OVERLAY */}
            <div className="absolute inset-0 z-[11] bg-gradient-to-r from-white/95 via-white/65 to-transparent" />

            {/* SOFT COLOR TINT */}
            <div className="absolute inset-0 z-[12] opacity-30" style={{ background: slide.bg }} />

            {/* TEXT CONTENT */}
            <div
              className="absolute left-[5%] top-1/2 z-20 -translate-y-1/2"
              style={{ color: slide.textColor }}
            >
              <div style={{ fontSize: 'clamp(9px, 2.6vw, 42px)', fontWeight: 300, lineHeight: 1.05 }}>
                {slide.titleTop}
              </div>
              <div style={{ fontSize: 'clamp(24px, 7vw, 108px)', fontWeight: 600, lineHeight: 0.88, letterSpacing: 'clamp(-1px, -0.4vw, -5px)' }}>
                {slide.titleMain}
              </div>
              <div style={{ marginTop: 'clamp(3px, 0.5vw, 8px)', fontSize: 'clamp(8px, 2.1vw, 34px)', fontWeight: 300, lineHeight: 1.05, maxWidth: '50vw' }}>
                {slide.titleBottom}
              </div>
            </div>

            {/* FLOATING BLURS */}
            <div className="absolute left-[60px] top-[50px] z-[13] h-14 w-14 rounded-full bg-white/30 blur-2xl" />
            <div className="absolute bottom-[50px] left-[420px] z-[13] h-10 w-10 rounded-full bg-white/30 blur-xl" />
            <div className="absolute right-[300px] top-[30px] z-[13] h-16 w-16 rounded-full bg-white/20 blur-3xl" />
          </div>
        </div>
      </section>

      <br />

      {/* ───────────────── SLIDER DOTS ───────────────── */}
      <div className="mb-24 flex items-center justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            style={{
              width: current === index ? '10px' : '8px',
              height: current === index ? '10px' : '8px',
              borderRadius: '9999px',
              border: `1px solid ${current === index ? '#0E4A67' : '#aaaaaa'}`,
              backgroundColor: current === index ? '#0E4A67' : 'transparent',
              transition: 'all 0.3s',
              padding: 0,
              cursor: 'pointer',
              display: 'block',
              flexShrink: 0,
              margin: 3,
            }}
          />
        ))}
      </div>
    </>
  )
}