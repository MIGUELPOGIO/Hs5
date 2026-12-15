export const MEAL_SET_PRICE = 299
export const SIDE_TUB_PRICES = {
  Kimchi: 70, 'Cucumber kimchi': 85, Tofu: 70, 'Egg roll': 130, Corn: 100, 'Bean sprouts': 80,
  Fishcake: 120, 'Sausage egg': 120, 'Sausage stir-fry': 150, Anchovies: 130, 'Quail eggs': 120, 'Marbled potatoes': 85,
}
export const KIMCHI_LARGE_PRICE = 140
export const PREMIUM_SIDES = ['Egg roll', 'Sausage stir-fry', 'Quail eggs']
export const SIDE_SURCHARGE = 20
export const sideTubId = name => 'tub-' + name.toLowerCase().replaceAll(' ', '-')
export const dosirakPrice = sides => MEAL_SET_PRICE + sides.filter(side => PREMIUM_SIDES.includes(side)).length * SIDE_SURCHARGE
export const ORDER_EMAIL = 'hs5koreanstore@gmail.com'
export const SIDES = [
  { photo: 'side1.jpg', items: ['Kimchi', 'Cucumber kimchi', 'Tofu'] },
  { photo: 'side3.jpg', items: ['Egg roll', 'Corn', 'Bean sprouts'] },
  { photo: 'side2.jpg', items: ['Fishcake', 'Sausage egg', 'Sausage stir-fry'] },
  { photo: 'side4.jpg', items: ['Anchovies', 'Quail eggs', 'Marbled potatoes'] },
]

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 })
export const formatPrice = amount => peso.format(amount)

export function summarizeOrder(lines) {
  return lines.reduce((total, line) => ({
    count: total.count + line.quantity,
    subtotal: total.subtotal + (line.price ?? 0) * line.quantity,
    pending: total.pending || line.price === null,
  }), { count: 0, subtotal: 0, pending: false })
}
