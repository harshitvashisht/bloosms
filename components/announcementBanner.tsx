
'use client'

export default function AnnouncementBanner() {
  return (
    <div
      className="w-full  h-full overflow-hidden"
      style={{ background: '#5a6e2c', height: '64px', position: 'relative' }}
    >
      {/* Subtle blob shapes for background texture */}
      <div style={{
        position: 'absolute', left: '-40px', top: '-20px',
        width: '180px', height: '100px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
      }} />
      <div style={{
        position: 'absolute', right: '10%', top: '-30px',
        width: '220px', height: '110px',
        borderRadius: '50%',
        background: 'rgba(0,0,0,0.08)',
      }} />
      <div style={{
        position: 'absolute', right: '-30px', bottom: '-20px',
        width: '150px', height: '80px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
      }} />

      {/* Scrolling marquee */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          animation: 'deliveryMarquee 18s linear infinite',
          whiteSpace: 'nowrap',
          gap: '0',
        }}>
          {/* Repeated twice for seamless loop */}
          {[0, 1 , 2].map((i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0' }}>

              {/* Scooter illustration */}
              <span style={{ fontSize: '36px', marginRight: '12px', marginLeft: '48px' }}>🛵</span>

              {/* Badge */}
              <div style={{
                background: '#8a9e3a',
                border: '2px solid #c8d96e',
                borderRadius: '6px',
                padding: '3px 10px',
                marginRight: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                lineHeight: 1.2,
              }}>
                <span style={{ color: '#ffffff', fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px' }}>FREE</span>
                <span style={{ color: '#ffffff', fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px' }}>DELIVERY</span>
              </div>

              {/* Text */}
              <span style={{
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: 400,
                marginRight: '60px',
              }}>
                <strong style={{ fontWeight: 700 }}>FREE DELIVERY!!!</strong>
                {' '}Enjoy ₹0 shipping with our free delivery time slots
              </span>

            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes deliveryMarquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}