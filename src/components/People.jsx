import './People.css'

const people = [
 {image:import.meta.env.BASE_URL + "images/people-snack-moment.webp",alt:'A customer enjoying a snack at HS5',title:'TASTE OF SOMEWHERE ELSE',tag:'TRY SOMETHING NEW'},
 {image:import.meta.env.BASE_URL + "images/people-shopping.webp",alt:'A shopper exploring the HS5 shelves',title:'TAKE YOUR TIME',tag:'DISCOVER THE AISLES'},
 {image:import.meta.env.BASE_URL + "images/people-food-moment.webp",alt:'A customer enjoying an HS5 meal',title:'IT STARTS HERE',tag:'GOOD FOOD, GOOD MOOD'},
]
export default function People() {
 return <section className="people" id="people">
  <div className="people__intro"><p className="section-kicker">THE PEOPLE & THE PLACE</p><h2>More than a stop.<br/><em>A little experience.</em></h2><p>Come in for a quick find. Stay for a new favorite. HS5 is made for the everyday moments worth enjoying.</p></div>
  <div className="people__grid">{people.map((p,i)=><article className="people-card" key={p.title}><img src={p.image} alt={p.alt} loading="lazy"/><div className="people-card__shade"/><div className="people-card__copy"><span>{p.tag}</span><h3>{p.title}</h3></div><b>0{i+1}</b></article>)}</div>
 </section>
}
