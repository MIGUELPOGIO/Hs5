import { useState } from 'react'
import './MealBuilder.css'

const MEALS = [
  { base: 'Rice', name: 'Glow 2', main: 'Korean BBQ chicken', photo: 'balanced1.jpg' },
  { base: 'Rice', name: 'Rush 3', main: 'Spicy stir-fried pork', photo: 'balanced2.jpg' },
  { base: 'Rice', name: 'Slow 5', main: 'Samgyeopsal', photo: 'balanced3.jpg' },
  { base: 'Rice', name: 'After 7', main: 'Bulgogi', photo: 'balanced4.jpg' },
  { base: 'Japchae', name: 'Between 4', main: 'Mandu (dumplings)', photo: 'moment2.jpg' },
  { base: 'Japchae', name: 'Pause 6', main: 'Kimbap', photo: 'moment3.jpg' },
  { base: 'Japchae', name: 'Late 11', main: 'Pan-fried meat', photo: 'moment4.jpg' },
]

const SIDES = [
  { photo: 'side1.jpg', items: ['Kimchi', 'Cucumber kimchi', 'Tofu'] },
  { photo: 'side3.jpg', items: ['Egg roll', 'Corn', 'Bean sprouts'] },
  { photo: 'side2.jpg', items: ['Fish cake', 'Sausage egg', 'Sausage stir-fry'] },
  { photo: 'side4.jpg', items: ['Anchovies', 'Quail eggs', 'Sweet soy potatoes'] },
]

const SIDE_LIMIT = 2
const imageUrl = photo => `${import.meta.env.BASE_URL}images/${photo}`

export default function MealBuilder() {
  const [base, setBase] = useState('Rice')
  const [mealName, setMealName] = useState('')
  const [sides, setSides] = useState([])
  const meal = MEALS.find(option => option.name === mealName)

  function chooseBase(nextBase) {
    setBase(nextBase)
    setMealName('')
  }

  function toggleSide(side) {
    setSides(current => {
      if (current.includes(side)) return current.filter(item => item !== side)
      if (current.length < SIDE_LIMIT) return [...current, side]
      return current
    })
  }

  return (
    <section id="build-your-meal" className="meal-builder section" aria-labelledby="meal-builder-title">
      <h2 id="meal-builder-title">Build your <em>meal.</em></h2>
      <p>Pick a base and a meal set, then choose two sides.</p>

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
              <span><input type="radio" name="meal-main" checked={mealName === option.name} onChange={() => setMealName(option.name)} /> {option.name}</span>
              <small>{option.main}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Choose two sides</legend>
        <p aria-live="polite">{sides.length} of {SIDE_LIMIT} selected. {sides.length === SIDE_LIMIT && 'Uncheck a side to swap it.'}</p>
        <div className="meal-builder__grid">
          {SIDES.map(group => (
            <div className="meal-builder__card" key={group.photo}>
              <img src={imageUrl(group.photo)} alt="" loading="lazy" />
              {group.items.map(side => (
                <label className="meal-builder__side" key={side}>
                  <input type="checkbox" checked={sides.includes(side)} disabled={sides.length === SIDE_LIMIT && !sides.includes(side)} onChange={() => toggleSide(side)} />
                  {side}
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
        {meal && sides.length === SIDE_LIMIT && (
          <div><p>Show this selection in-store and confirm availability.</p><a className="btn btn--primary" href="#visit">Visit HS5 ↗</a></div>
        )}
      </div>
    </section>
  )
}
