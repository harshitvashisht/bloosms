'use client'

import { redirect } from 'next/dist/server/api-utils'
import Link from 'next/link'

export default function NavBar({ cartCount = 0 }: { cartCount?: number }) {
  return (
    <header className="w-full border-b border-[#ececec] bg-white">
      <div
        className="mx-auto grid max-w-[1284px] items-center"
        style={{
          gridTemplateColumns: 'auto 1fr auto',
          height: 'clamp(56px, 6vw, 72px)',
          paddingLeft: 'clamp(12px, 4vw, 32px)',
          paddingRight: 'clamp(12px, 4vw, 32px)',
          gap: 'clamp(8px, 2vw, 24px)',
        }}
      >

        {/* ── LOGO ── */}
        <Link href="/" className="flex flex-shrink-0 items-center no-underline" style={{ gap: 'clamp(6px, 1vw, 12px)' }}>
          <svg
            viewBox="0 0 80 80"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ width: 'clamp(28px, 3.5vw, 48px)', height: 'clamp(28px, 3.5vw, 48px)', flexShrink: 0 }}
          >
            <g transform="translate(40,40)">
              <ellipse cx="0" cy="-19" rx="9" ry="15" fill="#D4537E" transform="rotate(0)"   />
              <ellipse cx="0" cy="-19" rx="9" ry="15" fill="#C2185B" transform="rotate(72)"  />
              <ellipse cx="0" cy="-19" rx="9" ry="15" fill="#D4537E" transform="rotate(144)" />
              <ellipse cx="0" cy="-19" rx="9" ry="15" fill="#C2185B" transform="rotate(216)" />
              <ellipse cx="0" cy="-19" rx="9" ry="15" fill="#D4537E" transform="rotate(288)" />
              <circle cx="0" cy="0" r="8" fill="#FAC775" />
              <circle cx="0" cy="0" r="4" fill="#EF9F27" />
            </g>
          </svg>
          <span
            className="font-bold uppercase text-[#0E4A67]"
            style={{
              fontFamily: 'Georgia, serif',
              letterSpacing: '0.12em',
              fontSize: 'clamp(13px, 1.6vw, 26px)',
            }}
          >
            FreshPhool
          </span>
        </Link>

        {/* ── TAGLINE — center column ── */}
        <p
          className="inline-flex items-center justify-center font-bold uppercase color-pulse"
          style={{
            fontFamily: 'Georgia, serif',
            letterSpacing: '0.08em',
            margin: 0,
            fontSize: 'clamp(8px, 1.2vw, 18px)',
            gap: 'clamp(4px, 0.5vw, 10px)',
          }}
        >
          <svg
            viewBox="0 0 100 120"
            fill="none"
            style={{
              flexShrink: 0,
              width: 'clamp(10px, 1.2vw, 22px)',
              height: 'clamp(12px, 1.4vw, 26px)',
            }}
          >
            <defs>
              <radialGradient id="pinPink" cx="40%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#f9a8d4" />
                <stop offset="100%" stopColor="#db2777" />
              </radialGradient>
            </defs>
            <path d="M50 0 C28 0 10 18 10 40 C10 70 50 115 50 115 C50 115 90 70 90 40 C90 18 72 0 50 0 Z" fill="url(#pinPink)" />
            <circle cx="50" cy="40" r="18" fill="white" opacity="0.95" />
            <circle cx="50" cy="40" r="9" fill="#db2777" opacity="0.85" />
          </svg>
          At Your Doorstep , in Bengaluru
        </p>

        {/* ── RIGHT ICONS ── */}
        <div className="flex items-center flex-shrink-0" style={{ gap: 'clamp(0px, 1vw, 16px)' }}>

          {/* CALL */}
          
          <a  href="tel:+918147613636"
            aria-label="Call us"
            className="group relative flex cursor-pointer no-underline flex-col items-center text-[#444] transition-colors duration-150 hover:bg-[#f5f7fa] hover:text-[#0E4A67] rounded-xl"
            style={{ gap: 'clamp(2px, 0.3vw, 4px)', padding: 'clamp(6px, 0.8vw, 8px) clamp(6px, 1vw, 12px)' }}
          >
            <svg fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" aria-hidden="true"
              style={{ width: 'clamp(16px, 1.6vw, 22px)', height: 'clamp(16px, 1.6vw, 22px)' }}
            >
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            <span style={{ fontSize: 'clamp(8px, 0.8vw, 11px)' }} className="font-medium leading-none tracking-[0.01em]">Call Us</span>
          </a>

          {/* CART */}
          <button type="button" aria-label="Cart"
            className="group relative flex cursor-pointer flex-col items-center text-[#444] transition-colors duration-150 hover:bg-[#f5f7fa] hover:text-[#0E4A67] rounded-xl"
            style={{ gap: 'clamp(2px, 0.3vw, 4px)', padding: 'clamp(6px, 0.8vw, 8px) clamp(6px, 1vw, 12px)' }}
          >
            <div className="relative">
              <svg fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" aria-hidden="true"
                style={{ width: 'clamp(16px, 1.6vw, 22px)', height: 'clamp(16px, 1.6vw, 22px)' }}
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span
                  className="absolute -right-[5px] -top-[5px] flex items-center justify-center rounded-full bg-[#e53935] font-bold text-white"
                  style={{ width: 'clamp(14px, 1.2vw, 18px)', height: 'clamp(14px, 1.2vw, 18px)', fontSize: 'clamp(8px, 0.7vw, 10px)' }}
                >
                  {cartCount}
                </span>
              )}
            </div>
            <span style={{ fontSize: 'clamp(8px, 0.8vw, 11px)' }} className="font-medium leading-none tracking-[0.01em]">Cart</span>
          </button>

          {/* SIGN IN */}
  <a  href="https://wa.me/c/918147613636"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Order"
  className="group relative flex cursor-pointer flex-col items-center no-underline text-[#444] transition-colors duration-150 hover:bg-[#f5f7fa] hover:text-[#0E4A67] rounded-xl"
  style={{ gap: 'clamp(2px, 0.3vw, 4px)', padding: 'clamp(6px, 0.8vw, 8px) clamp(6px, 1vw, 12px)' }}
>
  <div className="relative">
    <svg
      style={{ width: 'clamp(16px, 1.6vw, 22px)', height: 'clamp(16px, 1.6vw, 22px)' }}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#25D366"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.386A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.946 7.946 0 0 1-4.073-1.117l-.292-.173-3.032.845.857-2.96-.19-.304A7.96 7.96 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8zm4.406-5.884c-.242-.121-1.43-.706-1.652-.786-.221-.08-.382-.121-.543.121-.16.242-.623.786-.764.947-.14.162-.282.182-.523.061-.242-.121-1.02-.376-1.943-1.198-.718-.64-1.203-1.43-1.344-1.672-.14-.242-.015-.373.106-.493.109-.108.242-.283.363-.424.12-.141.16-.242.242-.403.08-.162.04-.303-.02-.424-.061-.121-.543-1.31-.744-1.794-.196-.471-.395-.407-.543-.414l-.463-.008a.888.888 0 0 0-.644.303c-.221.242-.845.826-.845 2.015 0 1.189.866 2.338.987 2.5.12.161 1.704 2.603 4.129 3.649.577.249 1.027.398 1.378.51.579.184 1.106.158 1.523.096.464-.069 1.43-.585 1.632-1.15.2-.564.2-1.047.14-1.148-.06-.1-.221-.162-.463-.283z"/>
    </svg>
  </div>
  <span style={{ fontSize: 'clamp(8px, 0.8vw, 11px)' }} className="font-medium leading-none tracking-[0.01em]">Order</span>
</a>

        </div>
      </div>
    </header>
  )
}