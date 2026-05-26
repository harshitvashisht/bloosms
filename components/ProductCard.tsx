'use client'

import { useState } from 'react'
import { CUT_FLOWERS } from "@/lib/flower"

type Product = typeof CUT_FLOWERS[0]

export default function ProductCard({
  product,
  qty,
  onAdd,
  onInc,
  onDec,
}: {
  product: Product
  qty: number
  onAdd: () => void
  onInc: () => void
  onDec: () => void
}) {
  const [wished, setWished] = useState(false)

  return (
    <div className="group flex flex-col overflow-hidden rounded-[18px] border border-[#f0f0f0] bg-white shadow-sm transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(0,0,0,0.10)]">

      {/* ── Image ── */}
      <div className="relative w-full overflow-hidden rounded-t-[18px]" style={{ height: '260px' }}>
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button
          onClick={() => setWished((w) => !w)}
          aria-label="Wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110"
        >
          <svg width="17" height="17" viewBox="0 0 24 24"
            fill={wished ? '#C2185B' : 'none'}
            stroke={wished ? '#C2185B' : '#0E4A67'}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* ── Divider ── */}
      <div className="flex justify-center">
        <div style={{ width: '50%', height: '1px', background: '#e8e8e8' }} />
      </div>

      {/* ── Info ── */}
      <div style={{ padding: '14px 16px 16px 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>

        {/* Name */}
        <p style={{ fontSize: '14px', fontWeight: 500, color: '#1a1a1a', margin: 0, lineHeight: 1.3 }}>
          {product.name}
        </p>

        {/* Price row + Add button */}
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ fontSize: '18px', fontWeight: 700, color: '#1a1a1a' }}>₹ {product.price}</span>
            <span style={{ fontSize: '13px', color: '#bbb', textDecoration: 'line-through' }}>₹ {Math.round(product.price * 1.2)}</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#E65100' }}>17% OFF</span>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            {qty === 0 ? (
              <button
                onClick={onAdd}
                style={{ borderRadius: '9999px', border: '2px solid #7B6B8D', padding: '4px 16px', fontSize: '13px', fontWeight: 600, color: '#7B6B8D', background: 'transparent', cursor: 'pointer', transition: 'all 0.15s' }}
              >
                Add
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '9999px', background: '#7B6B8D', width: '100px', padding: '2px 4px' }}>
                <button onClick={onDec} style={{ width: '24px', height: '24px', borderRadius: '9999px', color: 'white', fontSize: '18px', fontWeight: 300, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'white' }}>{qty}</span>
                <button onClick={onInc} style={{ width: '24px', height: '24px', borderRadius: '9999px', color: 'white', fontSize: '18px', fontWeight: 300, background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
              </div>
            )}
          </div>
        </div>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#2E7D32', borderRadius: '6px', padding: '2px 6px' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span style={{ fontSize: '11px', fontWeight: 700, color: 'white' }}>4.8</span>
          </div>
          <span style={{ fontSize: '12px', color: '#bbb' }}>·</span>
          <span style={{ fontSize: '12px', fontWeight: 500, color: '#00838F' }}>(124 Reviews)</span>
        </div>

        {/* Delivery */}
        <p style={{ fontSize: '13px', color: '#444', margin: 0, marginTop: '2px' }}>
          <span style={{ fontWeight: 600, color: '#1a1a1a' }}>Earliest Delivery :</span> In 3 hours
        </p>

      </div>
    </div>
  )
}