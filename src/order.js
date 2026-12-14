export const MEAL_SET_PRICE = 299
export const SIDE_TUB_PRICE = 60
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
