import { useState } from 'react'
import { dosirakPrice, formatPrice, MEAL_SET_PRICE, PREMIUM_SIDES, SIDES, SIDE_SURCHARGE } from '../order.js'
import './MealBuilder.css'

const MEALS = [
  { base: 'Rice', name: 'Glow 2', main: 'Korean BBQ chicken', photo: 'balanced1.jpg' },
  { base: 'Rice', name: 'Rush 3', main: 'Spicy stir-fried pork', photo: 'balanced2.jpg' },
  { base: 'Rice', name: 'Slow 5', main: 'Samgyeopsal', photo: 'balanced3.jpg' },
  { base: 'Rice', name: 'After 7', main: 'Bulgogi', photo: 'balanced4.jpg' },
  { base: 'Rice', name: 'Build 1 Custom', main: 'Custom bowl', photo: 'allchill.jpg', sideLimit: 5 },
  { base: 'Japchae', name: 'Between 4', main: 'Mandu (dumplings)', photo: 'moment2.jpg' },
  { base: 'Japchae', name: 'Pause 6', main: 'Kimbap', photo: 'moment3.jpg' },
  { base: 'Japchae', name: 'Late 11', main: 'Pan-fried meat', photo: 'moment4.jpg' },
]

const imageUrl = photo => `${import.meta.env.BASE_URL}images/${photo}`

export default function MealBuilder({ onAddItem, initialMealName }) {
  const initialMeal = MEALS.find(option => option.name.toUpperCase() === initialMealName?.toUpperCase())
  const [base, setBase] = useState(initialMeal?.base ?? 'Rice')
  const [mealName, setMealName] = useState(initialMeal?.name ?? '')
  const [sides, setSides] = useState([])
  const meal = MEALS.find(option => option.name === mealName)
  const sideLimit = meal?.sideLimit ?? 2
  const price = meal?.sideLimit ? MEAL_SET_PRICE : dosirakPrice(sides)

  function addMeal() {
    const chosenSides = [...sides].sort()
    onAddItem({
      id: ['meal', meal.name, ...chosenSides].join('|'),
      name: meal.name + ' · ' + meal.main,
      detail: meal.base + ' with ' + chosenSides.join(' and '),
      price,
    })
    window.location.hash = 'order'
  }

  function chooseBase(nextBase) {
    setBase(nextBase)
    setMealName('')
    setSides([])
  }

  function toggleSide(side) {
    setSides(current => {
      if (current.includes(side)) return current.filter(item => item !== side)
      if (current.length < sideLimit) return [...current, side]
      return current
    })
  }

  return (
    <section id="build-your-meal" className="meal-builder section" aria-labelledby="meal-builder-title">
      <h2 id="meal-builder-title">Build your <em>meal.</em></h2>
      <p>Choose two sides with a dosirak or five with a Build 1 Custom bowl. Sets start at {formatPrice(MEAL_SET_PRICE)}.</p>
      <a className="meal-builder__new-link" href="#menu?collection=new">Browse new items on the full menu</a>

      <fieldset className="meal-builder__base">
        <legend>Choose a base</legend>
        {['Rice', 'Japchae'].map(option => (
          <label key={option}>
            <input type="radio" name="meal-base" checked={base === option} onChange={() => chooseBase(option)} />
            {option}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Choose your main</legend>
        <div className="meal-builder__grid">
          {MEALS.filter(option => option.base === base).map(option => (
            <label className="meal-builder__card meal-builder__main" key={option.name}>
              <img src={imageUrl(option.photo)} alt="" loading="lazy" />
              <span><input type="radio" name="meal-main" checked={mealName === option.name} onChange={() => {
                setMealName(option.name)
                setSides(current => current.slice(0, option.sideLimit ?? 2))
              }} /> {option.name}</span>
              <small>{option.main} {option.sideLimit === 5 && <b className="menu-new-label">New</b>}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Choose {sideLimit} sides</legend>
        <p aria-live="polite">{sides.length} of {sideLimit} selected. {sides.length === sideLimit && 'Uncheck a side to swap it.'}</p>
        <div className="meal-builder__grid">
          {SIDES.map(group => (
            <div className="meal-builder__card" key={group.photo}>
              <img src={imageUrl(group.photo)} alt="" loading="lazy" />
              {group.items.map(side => (
                <label className="meal-builder__side" key={side}>
                  <input type="checkbox" checked={sides.includes(side)} disabled={sides.length === sideLimit && !sides.includes(side)} onChange={() => toggleSide(side)} />
                  {side}{!meal?.sideLimit && PREMIUM_SIDES.includes(side) && ` (+${formatPrice(SIDE_SURCHARGE)})`}
                </label>
              ))}
            </div>
          ))}
        </div>
      </fieldset>

      <div className="meal-builder__summary">
        <div aria-live="polite">
          <h3>Your meal</h3>
          <p>{meal ? `${meal.name} · ${meal.base} + ${meal.main}` : 'Choose a main to start your meal.'}</p>
          {sides.length > 0 && <p>Sides · {sides.join(' and ')}</p>}
        </div>
        {meal && sides.length === sideLimit && (
          <button type="button" className="btn btn--primary" onClick={addMeal}>Add meal · {formatPrice(price)}</button>
        )}
      </div>
    </section>
  )
}
