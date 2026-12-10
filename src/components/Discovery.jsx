import { useMemo, useState } from 'react'
import './Discovery.css'

const ITEMS = [
  { id:'glow2', name:'GLOW 2', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced1.jpg", detail:'Featured HS5 meal set.' },
  { id:'rush3', name:'RUSH 3', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced2.jpg", detail:'Featured HS5 meal set.' },
  { id:'slow5', name:'SLOW 5', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced3.jpg", detail:'Samgyeopsal meal set, shown with rice and two sides.' },
  { id:'heat8', name:'HEAT 8', type:'RICE BOWL', category:'Meals', image:import.meta.env.BASE_URL + "images/heat8.webp", detail:'A kimchi rice bowl topped with egg.' },
  { id:'late11', name:'LATE 11', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/moment4.jpg", detail:'Japchae and Korean-style sides.' },
  { id:'between4', name:'BETWEEN 4', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/moment2.jpg", detail:'Japchae and mandu with a choice of sides.' },
  { id:'after7', name:'AFTER 7', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/balanced4.jpg", detail:'Soy / Warm. Promotional material lists this meal at ₱299.' , price:'₱299'},
  { id:'pause6', name:'PAUSE 6', type:'MEAL SET', category:'Meals', image:import.meta.env.BASE_URL + "images/moment3.jpg", detail:'Japchae and kimbap with your choice of two sides.', price:'₱299' },
  { id:'fire9', name:'FIRE 9', type:'DAK-GALBI BOWL', category:'Meals', image:import.meta.env.BASE_URL + "images/fire9.jpg", detail:'Dak-galbi in a bowl.', price:'₱279' },
  { id:'chill12', name:'CHILL 12', type:'COLD NOODLES', category:'Meals', image:import.meta.env.BASE_URL + "images/chill1.jpg", detail:'Cold noodles in an iced Korean broth.', price:'₱249' },
  { id:'roll1', name:'HAM KIMBAP', type:'ROLL 1 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll1.jpg", detail:'Clean', price:'₱130' },
  { id:'roll2', name:'TUNA KIMBAP', type:'ROLL 2 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll2.jpg", detail:'Ocean', price:'₱130' },
  { id:'roll3', name:'KIMCHI CHEESE KIMBAP', type:'ROLL 3 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll3.jpg", detail:'Melt', price:'₱130' },
  { id:'roll4', name:'BULGOGI KIMBAP', type:'ROLL 4 · GIMBAP', category:'Rolls', image:import.meta.env.BASE_URL + "images/roll4.jpg", detail:'Rich', price:'₱130' },
  { id:'coffee', name:'DIY COFFEE CUP', type:'MAKE YOUR MOMENT', category:'Drinks', image:import.meta.env.BASE_URL + "images/coffee-cup.webp", detail:'DIY coffee cup. Promotional material lists ₱15.00 each.' , price:'₱15'},
  { id:'ice', name:'HS5 ICE CUPS', type:'ICE CUP', category:'Drinks', image:import.meta.env.BASE_URL + "images/ice.jpg", detail:'A cup of ice for your drink.', price:'₱25 each' },
  { id:'side1', name:'KOREAN SIDE DISHES', type:'BANCHAN', category:'Sides', image:import.meta.env.BASE_URL + "images/allsides.jpg", detail:'A selection of Korean side dishes.' },
  { id:'side2', name:'ON THE SIDE', type:'BANCHAN', category:'Sides', image:import.meta.env.BASE_URL + "images/side1.jpg", detail:'Explore the HS5 side-dish selection.' },
  { id:'side3', name:'FOLD · BUTTER · FRESH', type:'BANCHAN', category:'Sides', image:import.meta.env.BASE_URL + "images/side3.jpg", detail:'Side-dish selections shown in the HS5 menu.' },
  { id:'side4', name:'OCEAN FIRE · GOLD · SWEET SOY', type:'BANCHAN', category:'Sides', image:import.meta.env.BASE_URL + "images/side4.jpg", detail:'Anchovies, quail eggs, and sweet soy potatoes.' },
  { id:'side5', name:'UMAMI · BITE · SIZZLE', type:'BANCHAN', category:'Sides', image:import.meta.env.BASE_URL + "images/side2.jpg", detail:'Side-dish selections shown in the HS5 menu.' },
]
const CATEGORIES = ['All','Meals','Rolls','Sides','Drinks']

export default function Discovery() {
  const [search,setSearch] = useState('')
  const [category,setCategory] = useState('All')
  const [selected,setSelected] = useState(null)
  const filtered = useMemo(() => ITEMS.filter(item =>
    (category === 'All' || item.category === category) &&
    `${item.name} ${item.type} ${item.category}`.toLowerCase().includes(search.trim().toLowerCase())
  ),[search,category])

  return (
    <section className="discovery section" id="discover">
      <div className="discovery__topline">
        <p className="section-kicker">A LITTLE SOMETHING TO DISCOVER</p>
        <span className="discovery__edition">HS5 / THE MENU EDIT</span>
      </div>
      <div className="discovery__heading">
        <h2>Find your next<br/><em>little favorite.</em></h2>
        <p>From comforting Korean meals to sides and little treats, take a look around the HS5 menu. Availability may vary in-store.</p>
      </div>
      <div className="discovery__toolbar">
        <label className="discovery__search"><span aria-hidden="true">⌕</span>
          <input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search meals, rolls, sides..." aria-label="Search HS5 products"/>
          {search && <button type="button" onClick={()=>setSearch('')} aria-label="Clear search">×</button>}
        </label>
        <span className="discovery__count">{filtered.length} FINDS</span>
      </div>
      <div className="discovery__filters" aria-label="Filter menu">
        {CATEGORIES.map(item=><button key={item} className={category===item?'is-active':''} onClick={()=>setCategory(item)}>{item}</button>)}
      </div>
      {filtered.length ? <div className="discovery__grid">
        {filtered.map((item,index)=><article className="find-card" key={item.id} style={{'--card-index':index}}>
          <button className="find-card__image" type="button" onClick={()=>setSelected(item)} aria-label={`View ${item.name}`}>
            <img src={item.image} alt={item.name} loading="lazy"/>
            <span className="find-card__number">{item.type}</span><span className="find-card__open">TAKE A LOOK ↗</span>
          </button>
          <div className="find-card__details"><div><p>{item.category.toUpperCase()}</p><h3>{item.name}</h3></div><span className="find-card__price">{item.price || 'EXPLORE'}</span></div>
        </article>)}
      </div> : <div className="discovery__empty"><h3>No finds match that search.</h3><p>Try another name or browse all categories.</p><button className="btn btn--primary" onClick={()=>{setSearch('');setCategory('All')}}>Show everything</button></div>}
      <div className="discovery__bottom"><span>GOOD THINGS ARE WORTH EXPLORING.</span><a href="#moments">Explore the HS5 edit ↓</a></div>
      {selected && <div className="find-modal" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}>
        <div className="find-modal__panel" role="dialog" aria-modal="true" aria-labelledby="find-modal-title">
          <button className="find-modal__close" onClick={()=>setSelected(null)} aria-label="Close details">×</button>
          <img src={selected.image} alt={selected.name}/>
          <div className="find-modal__copy"><p className="section-kicker">{selected.category} / {selected.type}</p><h3 id="find-modal-title">{selected.name}</h3><p>{selected.detail}</p>{selected.price && <strong>{selected.price}</strong>}<p className="find-modal__note">Please confirm current pricing and availability with HS5 before visiting.</p><a className="btn btn--primary" href="#visit" onClick={()=>setSelected(null)}>Visit HS5 ↗</a></div>
        </div>
      </div>}
    </section>
  )
}
