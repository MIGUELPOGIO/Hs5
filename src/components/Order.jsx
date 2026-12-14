import { useState } from 'react'
import { formatPrice, ORDER_EMAIL } from '../order.js'
import './Order.css'

export default function Order({ lines, total, onQuantityChange }) {
  const [fulfillment, setFulfillment] = useState('Pickup')
  const [customer, setCustomer] = useState(null)
  const [copyStatus, setCopyStatus] = useState('')

  const message = customer && [
    'Hi HS5! I would like to request this order.',
    '',
    ...lines.map(line => [
      line.quantity + ' × ' + line.name + ' — ' + (line.price === null ? 'Price to confirm' : formatPrice(line.price * line.quantity)),
      ...(line.detail ? ['  ' + line.detail] : []),
    ].join('\n')),
    '',
    'Total items: ' + total.count,
    'Food subtotal: ' + formatPrice(total.subtotal) + (total.pending ? ' plus items with prices to confirm' : ''),
    'Name: ' + customer.name,
    'Mobile: ' + customer.phone,
    'Fulfillment: ' + customer.fulfillment,
    ...(customer.address ? ['Delivery address: ' + customer.address] : []),
    '',
    'Please confirm availability, delivery if applicable, and the final total before payment.',
  ].join('\n')

  function reviewRequest(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setCustomer({
      name: fields.get('name').trim(),
      phone: fields.get('phone').trim(),
      fulfillment,
      address: fields.get('address')?.trim(),
    })
    setCopyStatus('')
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(message)
      setCopyStatus('Copied. You can paste the request into an email to ' + ORDER_EMAIL + '.')
    } catch {
      setCopyStatus('Select and copy the request below.')
    }
  }

  return (
    <section className="section hs-order" id="order" aria-labelledby="order-title">
      <h1 id="order-title">Your <em>order.</em></h1>
      {!lines.length ? (
        <div className="hs-order__panel">
          <p>Your order is empty.</p>
          <a className="btn btn--primary" href="#menu">Browse the menu</a>
        </div>
      ) : (
        <div className="hs-order__grid">
          <div className="hs-order__panel">
            <ul className="hs-order__items">
              {lines.map(line => (
                <li key={line.id}>
                  <div><h2>{line.name}</h2>{line.detail && <p>{line.detail}</p>}</div>
                  <div className="hs-order__quantity" role="group" aria-label={'Quantity for ' + line.name}>
                    <button type="button" aria-label={'Decrease quantity of ' + line.name} disabled={line.quantity === 1} onClick={() => onQuantityChange(line.id, line.quantity - 1)}>−</button>
                    <span>{line.quantity}</span>
                    <button type="button" aria-label={'Increase quantity of ' + line.name} onClick={() => onQuantityChange(line.id, line.quantity + 1)}>+</button>
                  </div>
                  <strong>{line.price === null ? 'Price to confirm' : formatPrice(line.price * line.quantity)}</strong>
                  <button type="button" className="hs-order__remove" aria-label={'Remove ' + line.name} onClick={() => onQuantityChange(line.id, 0)}>Remove</button>
                </li>
              ))}
            </ul>
            <dl className="hs-order__totals" aria-live="polite">
              <div><dt>Total items</dt><dd>{total.count}</dd></div>
              <div><dt>{total.pending ? 'Priced items subtotal' : 'Food subtotal'}</dt><dd>{formatPrice(total.subtotal)}</dd></div>
            </dl>
            <p className="hs-order__hint">HS5 confirms your final total and any delivery fee before payment.</p>
            <a className="btn btn--ghost" href="#menu">Add more items</a>
          </div>
          <div className="hs-order__panel">
            <h2>Request your order</h2>
            <form className="hs-order__form" onSubmit={reviewRequest} onChange={() => setCustomer(null)}>
              <label>Name<input name="name" autoComplete="name" required maxLength={80} /></label>
              <label>Mobile number<input name="phone" type="tel" autoComplete="tel" required maxLength={24} /></label>
              <label>Pickup or delivery
                <select value={fulfillment} onChange={event => setFulfillment(event.target.value)}>
                  <option>Pickup</option><option>Delivery</option>
                </select>
              </label>
              {fulfillment === 'Delivery' && <label>Delivery address<textarea name="address" autoComplete="street-address" required maxLength={240} rows={2} /></label>}
              <button className="btn btn--primary" type="submit">Preview order email</button>
            </form>
            {message && <div className="hs-order__request">
              <label>Order email preview<textarea value={message} readOnly rows={6} /></label>
              <div className="hs-order__actions">
                <a className="btn btn--primary" href={'mailto:' + ORDER_EMAIL + '?subject=HS5%20order%20request&body=' + encodeURIComponent(message)}>Open email draft</a>
                <button type="button" className="btn btn--ghost" onClick={copyRequest}>Copy request</button>
              </div>
              <p className="hs-order__hint">Send the draft from your email app to request your order. Wait for HS5 to confirm before paying.</p>
              {copyStatus && <p role="status">{copyStatus}</p>}
            </div>}
          </div>
        </div>
      )}
    </section>
  )
}
