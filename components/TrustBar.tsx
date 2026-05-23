const ITEMS = [
  { icon: '🌸', text: 'Farm-fresh flowers, every morning' },
  { icon: '🏠', text: 'Delivered to your doorstep' },
  { icon: '📱', text: 'Order in 30 seconds on WhatsApp' },
  { icon: '✅', text: 'No login. No fuss. No minimum.' },
]

export default function TrustBar() {
  return (
    <div className="border-b border-[#f0d6e0] bg-white px-4 py-5 sm:px-6">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-4 sm:grid-cols-4">
        {ITEMS.map(item => (
          <div key={item.text} className="flex items-center gap-3">
            <span className="shrink-0 text-xl">{item.icon}</span>
            <span className="text-[13px] leading-snug text-[#555]">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
