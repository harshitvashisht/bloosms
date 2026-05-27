'use client'

import { useState, useRef } from 'react'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Indiranagar, Bengaluru',
    avatar: '🌸',
    rating: 5,
    text: 'FreshPhool has completely changed my mornings! The flowers arrive so fresh every day and the WhatsApp ordering is incredibly convenient. Highly recommend to every apartment resident.',
  },
  {
    name: 'Ananya Krishnan',
    location: 'Koramangala, Bengaluru',
    avatar: '🌺',
    rating: 5,
    text: 'I order roses and gerberas every week for my pooja. The quality is always top notch and delivery is always on time. Baby breath complimentary is such a sweet touch!',
  },
  {
    name: 'Meera Iyer',
    location: 'HSR Layout, Bengaluru',
    avatar: '🌷',
    rating: 5,
    text: 'Ordered orchids for my mom\'s birthday — they were stunning! The stems were long and fresh. The ordering experience via WhatsApp was seamless. Will definitely order again.',
  },
  {
    name: 'Divya Nair',
    location: 'Whitefield, Bengaluru',
    avatar: '💐',
    rating: 4,
    text: 'Love the pooja flowers especially the jasmine and marigold. Priced very reasonably and the 100g portions are perfect for daily use. Great service overall!',
  },
  {
    name: 'Sunita Rao',
    location: 'Jayanagar, Bengaluru',
    avatar: '🌻',
    rating: 5,
    text: 'Been ordering sunflowers and liliums weekly for 3 months now. Never disappointed. The flowers stay fresh for days. Best flower delivery service in Bengaluru!',
  },
  {
    name: 'Kavitha Menon',
    location: 'Malleshwaram, Bengaluru',
    avatar: '🪷',
    rating: 5,
    text: 'The lotus flowers for our daily pooja are always perfect. So happy to find a service that delivers fresh pooja flowers right to my door every morning.',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="14" height="14" viewBox="0 0 24 24"
          fill={s <= rating ? '#F59E0B' : '#e5e7eb'}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return
    const card = scrollRef.current.children[index] as HTMLElement
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    setActive(index)
  }

  const handleScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    const cardWidth = scrollWidth / TESTIMONIALS.length
    const index = Math.round(scrollLeft / cardWidth)
    setActive(Math.min(index, 2))
  }

  return (
    <section className="w-full bg-[#fafafa] py-14 mt-8">
      <br />
      <div className="mx-auto max-w-[1284px] px-6">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C2185B]">
            What our customers say
          </p>
          <h2 className="font-serif text-[28px] font-normal text-[#1a1a1a] sm:text-[32px]">
            Loved by Bengaluru 🌸
          </h2>
        </div>

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            gap: 'clamp(12px, 2vw, 20px)',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            paddingBottom: '8px',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              style={{
                flex: '0 0 clamp(280px, 80vw, 340px)',
                scrollSnapAlign: 'start',
                borderRadius: '20px',
                background: '#ffffff',
                border: '1px solid #e8e8e8',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                padding: 'clamp(16px, 2.5vw, 28px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                transition: 'box-shadow 0.2s',
              }}
              className="hover:shadow-md"
            >
              {/* Stars */}
              <StarRating rating={t.rating} />

              {/* Quote */}
              <p className="flex-1 leading-[1.75] text-[#444]" style={{ fontSize: 'clamp(13px, 1.2vw, 15px)' }}>
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 mt-2">
                <div
                  className="flex shrink-0 items-center justify-center rounded-full bg-[#fce4ec]"
                  style={{
                    width: 'clamp(40px, 4vw, 56px)',
                    height: 'clamp(40px, 4vw, 56px)',
                    fontSize: 'clamp(18px, 2vw, 26px)',
                  }}
                >
                  {t.avatar}
                </div>
                <div style={{ marginLeft: '8px' }}>
                  <p style={{ fontSize: 'clamp(13px, 1.1vw, 15px)', fontWeight: 700, color: '#1a1a1a', margin: 0, lineHeight: 1.3 }}>{t.name}</p>
                  <p style={{ fontSize: 'clamp(11px, 0.9vw, 13px)', color: '#999', margin: 0, marginTop: '2px', lineHeight: 1.3 }}>{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <br />

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {[0, 1, 2].map((d) => (
            <button
              key={d}
              onClick={() => scrollToIndex(d * 2)}
              style={{
                width: active === d ? '20px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                background: active === d ? '#C2185B' : '#e0c4cc',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
                padding: 0,
              }}
            />
          ))}
        </div>

      </div>

      {/* Hide scrollbar for webkit */}
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  )
}