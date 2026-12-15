import { useEffect, useLayoutEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Discovery from './components/Discovery.jsx'
import Moments from './components/Moments.jsx'
import MealBuilder from './components/MealBuilder.jsx'
import MeetHS5 from './components/MeetHS5.jsx'
import About from './components/About.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'
import Order from './components/Order.jsx'
import { dosirakPrice, sideTubId, SIDE_TUB_PRICES, summarizeOrder } from './order.js'

const CART_KEY = 'hs5-order-v1'
const currentTubPrices = new Map(Object.entries(SIDE_TUB_PRICES).map(([name, price]) => [sideTubId(name), price]))

function refreshCartPrice(line) {
  if (line.id === 'heat8') return { ...line, price: 179 }
  if (line.id.startsWith('meal|') && !line.id.startsWith('meal|Build 1')) {
    return { ...line, price: dosirakPrice(line.id.split('|').slice(2)) }
  }
  const price = currentTubPrices.get(line.id)
  if (price === undefined) return line
  return line.id === 'tub-kimchi'
    ? { ...line, name: 'Kimchi · 250 ml', price }
    : { ...line, price }
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY))
    return Array.isArray(saved) ? saved.filter(line => line && typeof line.id === 'string' &&
      typeof line.name === 'string' && Number.isInteger(line.quantity) && line.quantity > 0 &&
      (line.price === null || Number.isFinite(line.price) && line.price >= 0)).map(refreshCartPrice) : []
  } catch {
    return []
  }
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [route, query] = hash.split('?')
  const view = ['#menu', '#build-your-meal', '#moments', '#order'].includes(route) ? route : '#top'
  const chosenMeal = new URLSearchParams(query).get('meal')
  const [cart, setCart] = useState(readCart)
  const [cartNotice, setCartNotice] = useState('')
  const orderTotal = summarizeOrder(cart)

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)) } catch { /* Cart still works for this visit. */ }
  }, [cart])

  function addItem(item) {
    setCart(current => current.some(line => line.id === item.id)
      ? current.map(line => line.id === item.id ? { ...item, quantity: line.quantity + 1 } : line)
      : [...current, { ...item, quantity: 1 }])
    setCartNotice(item.name + ' added to your order.')
  }

  function setQuantity(id, quantity) {
    setCart(current => quantity > 0
      ? current.map(line => line.id === id ? { ...line, quantity } : line)
      : current.filter(line => line.id !== id))
  }

  useEffect(() => {
    function updateHash() { setHash(window.location.hash) }
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useLayoutEffect(() => {
    const target = document.getElementById(route.slice(1) || 'top')
    target?.scrollIntoView({ behavior: 'instant' })
  }, [route, chosenMeal])

  return (
    <div>
      <Header view={view} orderCount={orderTotal.count} />
      <span className="order-announcement" role="status">{cartNotice} {orderTotal.count} items in your order.</span>
      <main>
        {view === '#menu' && <Discovery onAddItem={addItem} />}
        {view === '#moments' && <Moments />}
        {view === '#build-your-meal' && <MealBuilder key={chosenMeal} initialMealName={chosenMeal} onAddItem={addItem} />}
        {view === '#order' && <Order lines={cart} total={orderTotal} onQuantityChange={setQuantity} />}
        {view === '#top' && <>
          <Hero />
          <Discovery preview onAddItem={addItem} />
          <MeetHS5 />
          <About />
          <Location />
        </>}
      </main>
      <Footer />
    </div>
  )
}
