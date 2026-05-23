'use client'

type Tab = 'cut' | 'pooja'

const CATEGORIES = [
  {
    key: 'cut' as Tab,
    label: 'Cut Flowers',
    image: 'https://plus.unsplash.com/premium_photo-1678116084010-1c4f3502c49d?q=80&w=2940&auto=format&fit=crop',
    bg: '#f8f3ef',
  },
  {
    key: 'pooja' as Tab,
    label: 'Pooja Flowers',
    image: 'https://images.unsplash.com/photo-1721786838536-8e336f77bdd9?q=80&w=1974&auto=format&fit=crop',
    bg: '#fff6ea',
  },
]

interface Props {
  active: Tab
  onChange: (tab: Tab) => void
}

export default function Category({ active, onChange }: Props) {
  return (
    <div className="mb-12 flex items-center justify-center gap-10">
      {CATEGORIES.map((item) => (
        <button
          key={item.key}
          role="tab"
          aria-selected={active === item.key}
          onClick={() => onChange(item.key)}
          className="group flex flex-col items-center gap-4"
        >
          {/* Image card */}
          <div
            className={`relative h-[160px] w-[160px] overflow-hidden rounded-[28px] transition-all duration-300 ${
              active === item.key
                ? 'scale-[1.04] ring-[3px] ring-[#C2185B] ring-offset-2'
                : 'hover:scale-[1.03] hover:shadow-md'
            }`}
            style={{ background: item.bg }}
          >
            <img
              src={item.image}
              alt={item.label}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Label */}
          <span
            className={`text-[20px] font-semibold tracking-[-0.3px] transition-colors duration-200 ${
              active === item.key ? 'text-[#C2185B]' : 'text-[#222] group-hover:text-[#C2185B]'
            }`}
          >
            {item.label}
          </span>
        </button>
      ))}
    </div>
  )
}