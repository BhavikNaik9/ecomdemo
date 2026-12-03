export const products = [
  {
    id: 1,
    name: 'Ceramic Pour-Over Set',
    price: 48,
    category: 'Kitchen',
    description: 'Matte stoneware dripper with matching carafe for a calm morning brew.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Linen Throw Blanket',
    price: 72,
    category: 'Home',
    description: 'Soft washed linen in fog grey—light enough for couches, warm enough for nights.',
    image:
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Walnut Desk Tray',
    price: 36,
    category: 'Desk',
    description: 'A single solid walnut tray that keeps pens, keys, and cards in one place.',
    image:
      'https://images.unsplash.com/photo-1593062096033-9a2c725c1509?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Stone Diffuser',
    price: 54,
    category: 'Home',
    description: 'Quiet ultrasonic diffuser carved from cool river stone with a soft glow.',
    image:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Everyday Tote',
    price: 68,
    category: 'Bags',
    description: 'Heavyweight canvas tote with leather handles—built for markets and weekends.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a67478a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Brass Desk Lamp',
    price: 96,
    category: 'Desk',
    description: 'Adjustable arm lamp with a warm brass finish and linen shade.',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Handthrown Mug Pair',
    price: 42,
    category: 'Kitchen',
    description: 'Two speckled stoneware mugs, each slightly unique from the wheel.',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Wool Cap',
    price: 38,
    category: 'Wear',
    description: 'Merino knit beanie with a clean rib and just-enough stretch.',
    image:
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    name: 'Glass Water Carafe',
    price: 34,
    category: 'Kitchen',
    description: 'Clear borosilicate carafe with a cork stopper for the table or nightstand.',
    image:
      'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 10,
    name: 'Cedar Soap Dish',
    price: 22,
    category: 'Bath',
    description: 'Slatted cedar dish that keeps soap dry and the counter clear.',
    image:
      'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 11,
    name: 'Canvas Weekend Pack',
    price: 118,
    category: 'Bags',
    description: 'Compact weekender with a padded laptop sleeve and quiet hardware.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 12,
    name: 'Olive Branch Candle',
    price: 28,
    category: 'Home',
    description: 'Soy wax candle with a soft olive and cedar scent in frosted glass.',
    image:
      'https://images.unsplash.com/photo-1602607049381-aaabd413b9f9?auto=format&fit=crop&w=800&q=80',
  },
]

export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}
