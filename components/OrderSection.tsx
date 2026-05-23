'use client'

import { useState, useEffect } from 'react'
import { CUT_FLOWERS, POOJA_FLOWERS } from '@/lib/flower'
import ProductCard from './ProductCard'
import OrderFooter from './orderFooter'

// Only addition: accept onCartCountChange prop
export default function OrderSection({ onCartCountChange }: { onCartCountChange?: (count: number) => void }) {
  const [tab, setTab] = useState<'cut' | 'pooja'>('cut')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [address, setAddress] = useState('')

  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 640 : false)

useEffect(() => {
  const check = () => setIsMobile(window.innerWidth < 640)
  check()
  window.addEventListener('resize', check)
  return () => window.removeEventListener('resize', check)
}, [])

  const products = tab === 'cut' ? CUT_FLOWERS : POOJA_FLOWERS

  const setQty = (id: string, delta: number) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }))

  const allProducts = [...CUT_FLOWERS, ...POOJA_FLOWERS]
  const orderLines = allProducts
    .filter((p) => (quantities[p.id] ?? 0) > 0)
    .map((p) => ({ ...p, qty: quantities[p.id], subtotal: p.price * quantities[p.id] }))
  const grandTotal = orderLines.reduce((s, l) => s + l.subtotal, 0)
  const hasOrder = orderLines.length > 0

  // Notify parent whenever total item count changes
  useEffect(() => {
    const totalItems = Object.values(quantities).reduce((s, q) => s + q, 0)
    onCartCountChange?.(totalItems)
  }, [quantities, onCartCountChange])

  const handleWhatsApp = () => {
    if (!hasOrder) return
    const lines = orderLines.map((l) => `• ${l.name} × ${l.qty} → ₹${l.subtotal}`).join('\n')
    const msg = `🌸 *New order — FreshPhool*\n\n${lines}\n\n*Total: ₹${grandTotal}*\n\n📍 *Delivery address:*\n${address || '(not provided)'}\n\n_Sent via FreshPhool order page_`
    window.open(`https://wa.me/918147613636?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <section className="w-full bg-[#fafafa] py-10">
      <div className="mx-auto max-w-[1284px] px-6">
{/* Heading */}
<div className="mb-6 flex flex-col items-center text-center">
  <h2
    className="font-bold text-[#1a1a1a]"
    style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(28px, 4.5vw, 56px)' }}
  >
    Fresh flowers , Zero effort , Pure joy !
  </h2>
  <div style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 0,
    background: '#f5f5f5',
    borderRadius: '9999px',
    overflow: 'hidden',
    marginTop: 'clamp(8px, 1vw, 16px)',
  }}>
    {/* Truck badge */}
    <div style={{
      background: '#f0f0f0',
      padding: 'clamp(6px, 0.8vw, 10px) clamp(8px, 1vw, 14px)',
      display: 'flex',
      alignItems: 'center',
      borderRadius: '9999px 0 0 9999px',
      borderRight: '1px solid #e0e0e0',
    }}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#555"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: 'clamp(14px, 1.5vw, 20px)', height: 'clamp(14px, 1.5vw, 20px)' }}
      >
        <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/>
        <rect x="9" y="11" width="14" height="10" rx="2"/>
        <circle cx="12" cy="21" r="1"/>
        <circle cx="20" cy="21" r="1"/>
      </svg>
    </div>
    {/* Tagline */}
    <span style={{
      padding: 'clamp(6px, 0.8vw, 10px) clamp(12px, 1.5vw, 20px) clamp(6px, 0.8vw, 10px) clamp(8px, 1vw, 14px)',
      fontSize: 'clamp(11px, 1.1vw, 14px)',
      fontWeight: 500,
      color: '#1a1a1a',
      whiteSpace: 'nowrap',
    }}>
      Because every morning deserves something beautiful.
    </span>
  </div>
</div>
<br />
<br />

{/* Tabs */}
<div className="mb-8 flex justify-center">
  <div style={{
    display: 'flex',
    background: '#f5f5f5',
    borderRadius: '9999px',
    padding: 'clamp(3px, 0.4vw, 4px)',
    gap: '2px',
  }}>
    {(['cut', 'pooja'] as const).map((t) => (
      <button
        key={t}
        onClick={() => setTab(t)}
        style={{
          borderRadius: '9999px',
          padding: 'clamp(6px, 0.8vw, 8px) clamp(12px, 2vw, 24px)',
          fontSize: 'clamp(14px, 1.8vw, 24px)',
          fontWeight: 600,
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.2s',
          background: tab === t ? '#C2185B' : 'transparent',
          color: tab === t ? 'white' : '#888',
          boxShadow: tab === t ? '0 2px 8px rgba(194,24,91,0.25)' : 'none',
        }}
      >
        {t === 'cut' ? '✂️ Cut Flowers' : '🪔 Pooja Flowers'}
      </button>
    ))}
  </div>
</div>
<br />

{/* Note */}
<p style={{ fontSize: 'clamp(11px, 1vw, 13px)' }} className="mt-5 italic text-[red]">
  {tab === 'cut'
    ? '🌿 Baby breath is complimentary with all orders · Orchid: minimum 5 stems per order'
    : '🪷 Pooja flowers sold in 100g portions · Lotus priced per stem'}
</p>

{/* ── 4-col card grid with proper gaps ── */}
<div
  style={{
    display: 'grid',
    gridTemplateColumns: isMobile ? 'repeat(1, 1fr)' : 'repeat(4, 1fr)',
    gap: 'clamp(12px, 1.5vw, 20px)',
  }}
>
  {products.map((p) => (
    <ProductCard
      key={p.id}
      product={p}
      qty={quantities[p.id] ?? 0}
      onAdd={() => setQty(p.id, 1)}
      onInc={() => setQty(p.id, 1)}
      onDec={() => setQty(p.id, -1)}
    />
  ))}
</div>

        {/* ── Delivery address + Order summary + WhatsApp ── */}
        <OrderFooter
          address={address}
          setAddress={setAddress}
          hasOrder={hasOrder}
          orderLines={orderLines}
          grandTotal={grandTotal}
          handleWhatsApp={handleWhatsApp}
        />

      </div>
    </section>
  )
}