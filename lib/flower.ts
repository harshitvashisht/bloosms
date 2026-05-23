export interface Flower {
  id: string
  name: string
  localName?: string
  emoji: string
  image: string
  price: number
  unit: string
  colors?: string
  note?: string
  stepQty?: number
}

export const CUT_FLOWERS: Flower[] = [
  { id: 'gerbera',   name: 'Gerbera',   emoji: '🌸', price: 20, unit: 'stem', colors: '6 colours',   note: 'Popular daily flower', image: 'https://plus.unsplash.com/premium_photo-1723708803755-b5f72631ab48?w=900&h=1100&fit=crop&crop=center&auto=format&q=80'},
  { id: 'rose',      name: 'Rose',       emoji: '🌹', price: 10, unit: 'stem', colors: '6 colours',   note: 'Best seller',          image: 'https://plus.unsplash.com/premium_photo-1703689520237-3667a9b43453?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'daisy',     name: 'Daisy',      emoji: '🌼', price: 15, unit: 'stem', colors: 'Pink & Blue',                               image: 'https://images.unsplash.com/photo-1695897706183-5295269554b9?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'sunflower', name: 'Sunflower',  emoji: '🌻', price: 70, unit: 'stem', colors: 'Yellow',      note: 'Statement flower',     image: 'https://plus.unsplash.com/premium_photo-1676068244482-bb25b532e920?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'gladioli',  name: 'Gladioli',   emoji: '💐', price: 30, unit: 'stem', colors: '4 colours',                                 image: 'https://images.unsplash.com/photo-1773919506916-b69d9dffb010?w=1200&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'lilium',    name: 'Lilium',     emoji: '🌷', price: 40, unit: 'stem', colors: '4 colours',   note: '2 buds per stem',      image: 'https://plus.unsplash.com/premium_photo-1676068243733-df1880c2aef8?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'orchid',    name: 'Orchid',     emoji: '🪷', price: 40, unit: 'stem', colors: 'Blue & Pink', note: 'Min. 5 stems', stepQty: 5, image: 'https://images.unsplash.com/photo-1562133558-4a3906179c67?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'carnation', name: 'Carnation',  emoji: '🌺', price: 20, unit: 'stem', colors: 'Pink & Red',                                image: 'https://images.unsplash.com/photo-1588785256845-8bc7505ecb88?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'tuberose',  name: 'Tuberose',   emoji: '🤍', price: 30, unit: 'stem', colors: 'White',       note: 'Fragrant',             image: 'https://images.unsplash.com/photo-1728046726861-b3b11e8f423b?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'heliconia', name: 'Heliconia',  emoji: '🌴', price: 80, unit: 'stem', colors: 'Red/Orange',  note: 'Tropical variety',     image: 'https://images.unsplash.com/photo-1615280825886-fa817c0a06cc?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
]

export const POOJA_FLOWERS: Flower[] = [
  { id: 'red-flowers',    name: 'Red Flowers',    localName: 'Crossandra / Kanakambara', emoji: '🔴', price: 20, unit: '100g', image: 'https://images.unsplash.com/photo-1508609449016-35a35cea5173?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'yellow-flowers', name: 'Yellow Flowers', localName: 'Chrysanthemum',            emoji: '🟡', price: 20, unit: '100g', image: 'https://images.unsplash.com/photo-1554727434-e842126abc82?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'purple-mix',     name: 'Purple Mix',     localName: 'Ageratum',                 emoji: '💜', price: 25, unit: '100g', image: 'https://images.unsplash.com/photo-1672555824760-c27b6316d291?w=800&h=1000&fit=crop&crop=center&auto=format&q=80'},
  { id: 'white-petals',   name: 'White Petals',   localName: 'Jasmine',                  emoji: '⚪', price: 25, unit: '100g', image: 'https://images.unsplash.com/photo-1612380635121-411eda9ecbb9?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'white-blooms',   name: 'White Blooms',   localName: 'Tuberose buds',            emoji: '🌾', price: 25, unit: '100g', image: 'https://images.unsplash.com/photo-1630168185910-60bcbf5cc8c3?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'lotus',          name: 'Lotus',          localName: 'Kamal',                    emoji: '🪷', price: 20, unit: 'stem', note: 'Priced per stem', image: 'https://images.unsplash.com/photo-1648892792244-f28b71c47a62?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'jasmine-buds',   name: 'Jasmine Buds',   localName: 'Mallige',                  emoji: '🌿', price: 20, unit: '100g', note: 'Premium fragrance', image: 'https://images.unsplash.com/photo-1618510355097-77b432ca8436?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
  { id: 'marigold',       name: 'Marigold',       localName: 'Genda phool',              emoji: '🌼', price: 25, unit: '100g', image: 'https://plus.unsplash.com/premium_photo-1671245156908-61e26926cef9?w=800&h=1000&fit=crop&crop=center&auto=format&q=80' },
]

export const ALL_FLOWERS = [...CUT_FLOWERS, ...POOJA_FLOWERS]

export type Cart = Record<string, number>

export function cartTotal(cart: Cart): number {
  return ALL_FLOWERS.reduce((sum, f) => sum + f.price * (cart[f.id] ?? 0), 0)
}

export function buildWhatsAppUrl(cart: Cart, address: string): string {
  const lines: string[] = ['🌸 *New order — Blossoms*', '']
  ALL_FLOWERS.forEach(f => {
    const qty = cart[f.id] ?? 0
    if (qty > 0) lines.push(`• ${f.name} × ${qty}  →  ₹${f.price * qty}`)
  })
  lines.push('', `*Total: ₹${cartTotal(cart)}*`, '', '📍 *Delivery address:*', address, '', '_Sent via Blossoms order page_')
  return `https://wa.me/919686574820?text=${encodeURIComponent(lines.join('\n'))}`
}