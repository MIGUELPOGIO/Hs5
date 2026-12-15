import { useMemo, useState } from 'react'
import { formatPrice, KIMCHI_LARGE_PRICE, MEAL_SET_PRICE, sideTubId, SIDE_TUB_PRICES, SIDES } from '../order.js'
import { NEW_MENU_ITEMS } from '../menuBoards.js'
import MenuBoards from './MenuBoards.jsx'
import './Discovery.css'

const ITEMS = [
  { id:'glow2', name:'GLOW 2', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced1.jpg", detail:'Korean BBQ chicken with rice and two sides.', price:MEAL_SET_PRICE, customizable:true },
  { id:'rush3', name:'RUSH 3', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced2.jpg", detail:'Featured HS5 meal set.', price:MEAL_SET_PRICE, customizable:true },
  { id:'slow5', name:'SLOW 5', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced3.jpg", detail:'Samgyeopsal with rice and two sides.', price:MEAL_SET_PRICE, customizable:true },
  { id:'heat8', name:'HEAT 8', type:'RICE BOWL', category:'Bowls', image:import.meta.env.BASE_URL + "images/heat8.webp", detail:'Kimchi fried rice in one bowl.', price:179 },
  { id:'late11', name:'LATE 11', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/moment4.jpg", detail:'Japchae and Korean-style sides.', price:MEAL_SET_PRICE, customizable:true },
  { id:'between4', name:'BETWEEN 4', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/moment2.jpg", detail:'Japchae and mandu with a choice of sides.', price:MEAL_SET_PRICE, customizable:true },
  { id:'after7', name:'AFTER 7', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced4.jpg", detail:'Bulgogi with rice and two sides.', price:MEAL_SET_PRICE, customizable:true },
  { id:'pause6', name:'PAUSE 6', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/moment3.jpg", detail:'Japchae and kimbap with your choice of two sides.', price:MEAL_SET_PRICE, customizable:true },
  { id:'fire9', name:'FIRE 9', type:'DAK-GALBI BOWL', category:'Bowls', image:import.meta.env.BASE_URL + "images/fire9.jpg", detail:'Dak-galbi in a bowl.', price:279 },
  { id:'chill12', name:'CHILL 12', type:'COLD NOODLES', category:'Bowls', image:import.meta.env.BASE_URL + "images/chill1.jpg", detail:'Cold noodles in an iced Korean broth.', price:249 },
  ...NEW_MENU_ITEMS,
  { id:'roll1', name:'HAM KIMBAP', type:'ROLL 1 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll1.jpg", detail:'Clean', price:130 },
  { id:'roll2', name:'TUNA KIMBAP', type:'ROLL 2 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll2.jpg", detail:'Ocean', price:130 },
  { id:'roll3', name:'KIMCHI CHEESE KIMBAP', type:'ROLL 3 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll3.jpg", detail:'Melt', price:130 },
  { id:'roll4', name:'BULGOGI KIMBAP', type:'ROLL 4 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll4.jpg", detail:'Rich', price:130 },
  { id:'coffee', name:'DIY COFFEE CUP', type:'MAKE YOUR MOMENT', category:'Drinks', image:import.meta.env.BASE_URL + "images/coffee-cup.webp", detail:'DIY coffee cup. Promotional material lists ₱15.00 each.' , price:15},
  { id:'ice', name:'HS5 ICE CUPS', type:'ICE CUP', category:'Drinks', image:import.meta.env.BASE_URL + "images/ice.jpg", detail:'A cup of ice for your drink.', price:25 },
  ...SIDES.flatMap(group => group.items.map(name => ({
    id: sideTubId(name),
    name: name === 'Kimchi' ? 'Kimchi · 250 ml' : name, type: 'SIDE TUB', category: 'Sides',
    image: import.meta.env.BASE_URL + 'images/' + group.photo,
    detail: 'One tub of ' + name.toLowerCase() + '.',
    price: SIDE_TUB_PRICES[name],
  }))),
  { id:'tub-kimchi-500', name:'Kimchi · 500 ml', type:'SIDE TUB', category:'Sides', image:import.meta.env.BASE_URL + 'images/side1.jpg', detail:'One 500 ml tub of kimchi.', price:KIMCHI_LARGE_PRICE },
]
const NEW_COLLECTION = 'New at HS5'
const NEW_ITEM_IDS = new Set(NEW_MENU_ITEMS.map(item => item.id))
const CATEGORIES = ['All', NEW_COLLECTION, 'Meals','Bowls','Chicken','Rolls','Sides','Drinks']
const PREVIEW_GROUPS = [
  { label: 'Bestsellers', items: ['after7', 'slow5', 'glow2'] },
  { label: NEW_COLLECTION, items: ['crunch2', 'build1-classic', 'tteokbokki-cheese-small'] },
  { label: 'Top sides', items: ['tub-kimchi', 'tub-fishcake', 'tub-marbled-potatoes'] },
  { label: 'Meal combos', items: ['rush3', 'slow5', 'pause6'] },
  { label: 'Rolls', items: ['roll1', 'roll2', 'roll3', 'roll4'] },
  { label: 'Beverages', items: ['coffee', 'ice'] },
]
const PAGE_SIZE = 6

function MenuItemPhoto({ item, inDialog = false }) {
  if (item.crop) {
    const [x, y, width, height] = item.crop
    return <div aria-hidden="true" className="find-card__image find-card__crop" style={{
      backgroundImage: `url("${item.image}")`,
      backgroundSize: `${750 / width * 100}% ${1061 / height * 100}%`,
      backgroundPosition: `${x / (750 - width) * 100}% ${y / (1061 - height) * 100}%`,
    }} />
  }
  const photo = <img src={item.image} alt="" loading="lazy" />
  return inDialog ? photo : <div className="find-card__image">{photo}</div>
}

export default function Discovery({ preview = false, onAddItem }) {
  const [search,setSearch] = useState('')
  const [category,setCategory] = useState(() =>
    !preview && new URLSearchParams(window.location.hash.split('?')[1]).get('collection') === 'new'
      ? NEW_COLLECTION
      : 'All'
  )
  const [selected,setSelected] = useState(null)
  const [page, setPage] = useState(0)
  const [previewGroup, setPreviewGroup] = useState(0)
  const filtered = useMemo(() => ITEMS.filter(item =>
    (category === 'All' || (category === NEW_COLLECTION ? NEW_ITEM_IDS.has(item.id) : item.category === category)) &&
    `${item.name} ${item.type} ${item.category} ${item.detail}`.toLowerCase().includes(search.trim().toLowerCase())
  ),[search,category])
  const visible = preview ? PREVIEW_GROUPS[previewGroup].items.map(id => ITEMS.find(item => item.id === id)) : filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE)

  function updateSearch(value) {
    setSearch(value)
    setPage(0)
  }

  function updateCategory(value) {
    setCategory(value)
    setPage(0)
  }

  function turnPage(direction) {
    setPage(current => current + direction)
    document.getElementById('menu-filters')?.scrollIntoView({ block: 'start' })
  }

  function addSelected() {
    onAddItem({
      id: selected.id,
      name: selected.name,
      price: selected.price ?? null,
      detail: selected.category === 'Sides' ? 'Side tub' : '',
    })
    setSelected(null)
    window.location.hash = 'order'
  }

  return (
    <section className={`discovery section${preview ? ' discovery--preview' : ''}`} id={preview ? 'discover' : 'menu'}>
      <div className="discovery__heading">
        {preview ? <h2>From the <em>menu</em></h2> : <h1>HS5 <em>menu</em></h1>}
        {preview && (PREVIEW_GROUPS[previewGroup].label === NEW_COLLECTION
          ? <a className="btn btn--primary" href="#menu?collection=new">See all new items</a>
          : <a className="btn btn--primary" href="#menu">View full menu</a>)}
      </div>
      {preview && <div className="discovery__filters" role="group" aria-label="Browse featured menu categories">
        {PREVIEW_GROUPS.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={previewGroup === index} onClick={() => setPreviewGroup(index)}>{label}</button>
        ))}
      </div>}
      {!preview && <>
      <div className="discovery__toolbar">
        <label className="discovery__search">
          <input type="search" value={search} onChange={e=>updateSearch(e.target.value)} placeholder="Search the menu" aria-label="Search HS5 products"/>
          {search && <button type="button" onClick={()=>updateSearch('')} aria-label="Clear search">×</button>}
        </label>
        <span className="discovery__count" aria-live="polite">{filtered.length} items</span>
      </div>
      <div className="discovery__filters" id="menu-filters" role="group" aria-label="Filter menu">
        {CATEGORIES.map(item=><button key={item} aria-pressed={category===item} onClick={()=>updateCategory(item)}>{item}</button>)}
      </div>
      <MenuBoards category={category} compact />
      </>}
      {visible.length ? <div className="discovery__grid" key={preview ? previewGroup : 'menu'}>
        {visible.map(item=><article className="find-card" key={item.id}>
          <MenuItemPhoto item={item} />
          <div className="find-card__details">
            <div className="find-card__meta">
              <p>{item.category}</p>
              {NEW_ITEM_IDS.has(item.id) && <span className="menu-new-label">New</span>}
            </div>
            <h3>{item.name}</h3>
            <span className="find-card__price">{item.price == null ? 'Price to confirm' : formatPrice(item.price)}{item.category === 'Sides' && ' / tub'}</span>
            <button className="find-card__open" type="button" onClick={()=>setSelected(item)} aria-label={`View details for ${item.name}`}>View details</button>
          </div>
        </article>)}
      </div> : <div className="discovery__empty"><h3>No menu items match that search.</h3><button className="btn btn--primary" onClick={()=>{updateSearch('');updateCategory('All')}}>Show everything</button></div>}
      {!preview && pageCount > 1 && <nav className="discovery__pagination" aria-label="Menu pages">
        <button type="button" disabled={page === 0} onClick={()=>turnPage(-1)}>Previous</button>
        <span aria-live="polite">{page + 1} of {pageCount}</span>
        <button type="button" disabled={page === pageCount - 1} onClick={()=>turnPage(1)}>Next</button>
      </nav>}
      {selected && <div className="find-modal" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}>
        <div className="find-modal__panel" role="dialog" aria-modal="true" aria-labelledby="find-modal-title">
          <button className="find-modal__close" onClick={()=>setSelected(null)} aria-label="Close details">×</button>
          <MenuItemPhoto item={selected} inDialog />
          <div className="find-modal__copy">
            <div className="find-modal__description">
              <p className="section-kicker">{selected.category} / {selected.type}</p>
              <h3 id="find-modal-title">{selected.name}</h3>
              <p>{selected.detail}</p>
            </div>
            <div className="find-modal__actions">
              <strong>{selected.price == null ? 'Price to confirm with HS5' : formatPrice(selected.price)}</strong>
              {selected.customizable
                ? <a className="btn btn--primary" href={'#build-your-meal?meal=' + encodeURIComponent(selected.name)} onClick={()=>setSelected(null)}>Choose sides</a>
                : <button type="button" className="btn btn--primary" onClick={addSelected}>Add to order</button>}
            </div>
          </div>
        </div>
      </div>}
    </section>
  )
}
