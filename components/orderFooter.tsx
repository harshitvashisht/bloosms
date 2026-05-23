'use client'

import { useState } from 'react'

interface OrderFooterProps {
  address: string
  setAddress: (v: string) => void
  hasOrder: boolean
  orderLines: { id: string; emoji: string; name: string; qty: number; subtotal: number }[]
  grandTotal: number
  handleWhatsApp: () => void
}

const UPI_ID = 'viveke@axisbank'
const UPI_NAME = 'FreshPhool'
const WHATSAPP_NUMBER = '918147613636'

export default function OrderFooter({
  address,
  setAddress,
  hasOrder,
  orderLines,
  grandTotal,
}: OrderFooterProps) {
  const [locating, setLocating] = useState(false)
  const [locError, setLocError] = useState('')
  const [upiStep, setUpiStep] = useState<'idle' | 'confirming'>('idle')
  const [txnId, setTxnId] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [flatNo, setFlatNo] = useState('')
  const [street, setStreet] = useState('')
  const [pincode, setPincode] = useState('')
  const [extraInstruction, setExtraInstruction] = useState('')

  const detectLocation = () => {
    if (!navigator.geolocation) { setLocError('Geolocation not supported by your browser'); return }
    setLocating(true); setLocError('')
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
          const data = await res.json()
          const a = data.address
          const parts = [a.house_number, a.road || a.pedestrian || a.footway, a.neighbourhood || a.suburb, a.city_district || a.district, a.city || a.town || a.village, a.state, a.postcode].filter(Boolean)
          setAddress(parts.join(', '))
        } catch { setLocError('Could not fetch address. Please type manually.') }
        finally { setLocating(false) }
      },
      (err) => {
        setLocating(false)
        setLocError(err.code === err.PERMISSION_DENIED ? 'Location permission denied. Please type your address.' : 'Could not get location. Please type manually.')
      },
      { timeout: 10000 }
    )
  }

  const fullAddress = [flatNo, street, address, pincode].filter(Boolean).join(', ')

  const handleUPIPay = () => {
    if (!hasOrder) return
    const upiDeepLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${grandTotal}&cu=INR&tn=${encodeURIComponent('FreshPhool Order')}`
    window.location.href = upiDeepLink
    setTimeout(() => setUpiStep('confirming'), 1500)
  }

  const handlePaymentSuccess = () => {
    const cartLines = orderLines.map((l) => `  ${l.emoji} ${l.name}  ×${l.qty}  —  ₹${l.subtotal}`).join('\n')
    const div = '━━━━━━━━━━━━━━━━━━━━'

    const msg =
      `✅ *PAID — FreshPhool Order*\n` +
      `${div}\n\n` +
      `👤 *Customer Details*\n` +
      `  Name: ${name || '_(not provided)_'}\n` +
      `  Phone: ${phone || '_(not provided)_'}\n\n` +
      `🛒 *Cart*\n` +
      `${cartLines}\n\n` +
      `${div}\n` +
      `💰 *Total Paid:  ₹${grandTotal}*\n` +
      (txnId ? `🔖 *Txn ID:* ${txnId}\n` : '') +
      `${div}\n\n` +
      `📍 *Delivery Address*\n` +
      `${fullAddress || '_(not provided)_'}\n\n` +
      `_Payment confirmed. Please process my order. Thank you! 🙏_`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank')
    setUpiStep('idle')
    setTxnId('')
  }

  const handlePaymentFailed = () => {
    setUpiStep('idle')
    setTxnId('')
  }

  const handleSendOrder = () => {
    if (!hasOrder) return
    const upiPayLink = `https://upilink.in/pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${grandTotal}&cu=INR&tn=${encodeURIComponent('FreshPhool Order')}`
    const cartLines = orderLines.map((l) => `  ${l.emoji} ${l.name}  ×${l.qty}  —  ₹${l.subtotal}`).join('\n')
    const div = '━━━━━━━━━━━━━━━━━━━━'

    const msg =
      `🌸 *FreshPhool — Order Receipt*\n` +
      `${div}\n\n` +
      `👤 *Customer Details*\n` +
      `  Name: ${name || '_(not provided)_'}\n` +
      `  Phone: ${phone || '_(not provided)_'}\n\n` +
      `🛒 *Your Cart*\n` +
      `${cartLines}\n\n` +
      `${div}\n` +
      `💰 *Total Payable:  ₹${grandTotal}*\n` +
      `${div}\n\n` +
      `📍 *Delivery Address*\n` +
      `${fullAddress || '_(not provided)_'}\n\n` +
      `${div}\n\n` +
      `💳 *Pay here →*\n` +
      `${upiPayLink}\n\n` +
      `_Tap the link to pay via any UPI app or scan the QR._\n` +
      `_Reply after payment with your Transaction ID to confirm. 🙏_`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const inputStyle = {
    width: '100%',
    border: 'none',
    borderBottom: '1.5px solid #f0e0e8',
    background: 'transparent',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#1a1a1a',
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box' as const,
  }

  return (
    <div style={{ marginTop: '40px', marginBottom: '16px', display: 'flex', gap: '24px', height: '460px' }}>

      {/* ── LEFT: Two-part delivery box ── */}
      <div style={{ flex: '0 0 55%', display: 'flex', flexDirection: 'column', gap: '12px' }}>

        {/* Part 1 — Name & Phone */}
        <div style={{
          borderRadius: '16px',
          border: '2px solid #e0e0e0',
          background: '#ffffff',
          overflow: 'hidden',
          transition: 'border-color 0.15s',
        }}
          onFocusCapture={(e) => (e.currentTarget.style.borderColor = '#C2185B')}
          onBlurCapture={(e) => (e.currentTarget.style.borderColor = '#e0e0e0')}
        >
          {/* Name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              style={inputStyle}
            />
          </div>
          {/* Phone */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2" strokeLinecap="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.54a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              style={{ ...inputStyle, borderBottom: 'none' }}
            />
          </div>
        </div>

        {/* Part 2 — Location */}
        <div style={{
          flex: 1,
          position: 'relative',
          borderRadius: '16px',
          border: '2px solid #e0e0e0',
          background: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'border-color 0.15s',
        }}
          onFocusCapture={(e) => (e.currentTarget.style.borderColor = '#C2185B')}
          onBlurCapture={(e) => (e.currentTarget.style.borderColor = '#e0e0e0')}
        >
          {/* Use my location button */}
          <button
            onClick={detectLocation}
            disabled={locating}
            style={{ position: 'absolute', top: '10px', right: '12px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 500, color: locating ? '#aaa' : '#C2185B', background: '#fff5f7', border: '1px solid #f0c0cc', borderRadius: '9999px', padding: '4px 10px', cursor: locating ? 'not-allowed' : 'pointer', zIndex: 1 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={locating ? '#aaa' : '#C2185B'} strokeWidth="2.2">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
            {locating ? 'Detecting…' : 'Use my location'}
          </button>

          {/* Flat No */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', borderBottom: '1.5px solid #f0e0e8' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2" strokeLinecap="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <input
              type="text"
              value={flatNo}
              onChange={(e) => setFlatNo(e.target.value)}
              placeholder="Flat / House no."
              style={inputStyle}
            />
          </div>

          {/* Street / Building */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', borderBottom: '1.5px solid #f0e0e8' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="Street / Building name"
              style={inputStyle}
            />
          </div>

          {/* Area — auto-filled by geolocation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', borderBottom: '1.5px solid #f0e0e8' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2.2">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Area / Locality (auto-filled)"
              style={inputStyle}
            />
          </div>

          {/* Pincode */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px', borderBottom : '1.5px solid #f0e0e8'}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2" strokeLinecap="round">
              <path d="M4 4h16v16H4z"/><path d="M4 9h16"/>
            </svg>
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="Pincode"
              maxLength={6}
              style={{ ...inputStyle, borderBottom: 'none' }}
            />
          </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 12px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C2185B" strokeWidth="2" strokeLinecap="round">
              <path d="M4 4h16v16H4z"/><path d="M4 9h16"/>
            </svg>
            <input
              type="text"
              value={extraInstruction}
              onChange={(e) => setExtraInstruction(e.target.value)}
              placeholder="Add Extra Instructions (if any)"
              maxLength={6}
              style={{ ...inputStyle, borderBottom: 'none' }}
            />
          </div>
        </div>

        {locError && <p style={{ margin: '0', fontSize: '12px', color: '#e53935' }}>{locError}</p>}
      </div>

      {/* ── RIGHT: Order summary + buttons ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>

        {/* Order card */}
        <div style={{ flex: 1, borderRadius: '16px', border: '2px solid #F0D6E0', background: '#ffffff', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, padding: '18px 20px 14px', overflowY: 'auto' }}>
            <h3 style={{ margin: '0 0 12px', fontSize: '17px', fontWeight: 700, color: '#1a1a1a' }}>Your Order</h3>
            {hasOrder ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {orderLines.map((l) => (
                  <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#444' }}>
                    <span>{l.emoji} {l.name} × {l.qty}</span>
                    <span style={{ fontWeight: 500 }}>₹{l.subtotal}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '13px', color: '#bbb', margin: 0 }}>No items added yet</p>
            )}
          </div>
          <div style={{ borderTop: '2px solid #F0D6E0', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: '16px', fontWeight: 700, color: '#1a1a1a' }}>Total</span>
            <span style={{ fontSize: '22px', fontWeight: 700, color: '#C2185B' }}>₹{grandTotal}</span>
          </div>
        </div>

        {/* ── UPI button OR confirm step ── */}
        {upiStep === 'idle' ? (
          <button
            onClick={handleUPIPay}
            disabled={!hasOrder}
            style={{ flexShrink: 0, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', borderRadius: '14px', padding: '13px', fontSize: '15px', fontWeight: 700, color: 'white', border: 'none', background: hasOrder ? '#5B2D8E' : '#E0E0E0', cursor: hasOrder ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="3"/>
              <path d="M2 10h20"/><path d="M7 15h2M12 15h5"/>
            </svg>
            {hasOrder ? `Pay ₹${grandTotal} via UPI` : 'Add items to order'}
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <p style={{ margin: 0, fontSize: '13px', color: '#555', textAlign: 'center', fontWeight: 500 }}>
              Did your UPI payment go through?
            </p>
            <input
              type="text"
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              placeholder="Txn ID / UTR (required)"
              style={{ borderRadius: '10px', border: '1.5px solid #e0e0e0', padding: '9px 14px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handlePaymentFailed}
                style={{ flex: 1, borderRadius: '12px', padding: '11px', fontSize: '14px', fontWeight: 700, color: '#e53935', border: '2px solid #e53935', background: 'white', cursor: 'pointer' }}
              >
                ✗ Payment Failed
              </button>
              <button
                onClick={handlePaymentSuccess}
                disabled={!txnId.trim()}
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', borderRadius: '12px', padding: '11px', fontSize: '14px', fontWeight: 700, color: 'white', border: 'none', background: txnId.trim() ? '#25D366' : '#E0E0E0', cursor: txnId.trim() ? 'pointer' : 'not-allowed' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.554 4.103 1.523 5.824L.057 23.428a.5.5 0 0 0 .609.61l5.7-1.492A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.9 9.9 0 0 1-5.031-1.374l-.361-.214-3.735.979.995-3.641-.235-.374A9.865 9.865 0 0 1 2.1 12C2.1 6.533 6.533 2.1 12 2.1c5.466 0 9.9 4.433 9.9 9.9 0 5.466-4.434 9.9-9.9 9.9z"/>
                </svg>
                ✓ Paid — Send Order
              </button>
            </div>
          </div>
        )}

        {/* ── WhatsApp only button ── */}
        <button
          onClick={handleSendOrder}
          disabled={!hasOrder}
          style={{ flexShrink: 0, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', borderRadius: '14px', padding: '13px', fontSize: '15px', fontWeight: 700, color: 'white', border: 'none', background: hasOrder ? '#25D366' : '#E0E0E0', cursor: hasOrder ? 'pointer' : 'not-allowed', boxSizing: 'border-box' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.554 4.103 1.523 5.824L.057 23.428a.5.5 0 0 0 .609.61l5.7-1.492A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.9a9.9 9.9 0 0 1-5.031-1.374l-.361-.214-3.735.979.995-3.641-.235-.374A9.865 9.865 0 0 1 2.1 12C2.1 6.533 6.533 2.1 12 2.1c5.466 0 9.9 4.433 9.9 9.9 0 5.466-4.434 9.9-9.9 9.9z"/>
          </svg>
          {hasOrder ? 'Send Order via WhatsApp' : 'Add items to order'}
        </button>

      </div>
    </div>
  )
}