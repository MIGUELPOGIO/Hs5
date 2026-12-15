import { MENU_BOARDS } from '../menuBoards.js'
import './MenuBoards.css'

export default function MenuBoards({ category = 'All', compact = false }) {
  const matching = MENU_BOARDS.filter(board => category === 'All' || board.categories.includes(category))
  if (!matching.length) return null

  const boards = <div className="menu-boards__grid">
    {matching.map(board => (
      <a key={board.name} href={board.image} target="_blank" rel="noreferrer" aria-label={board.name + ' menu sheet, opens in a new tab'}>
        <img src={board.image} alt="" loading="lazy" width="750" height="1061" />
        <span><strong>{board.name}</strong><small>{board.series}</small></span>
      </a>
    ))}
  </div>

  return compact
    ? <details key={category} className="menu-boards"><summary>View menu sheets</summary>{boards}</details>
    : <section className="menu-boards" aria-label="Official menu sheets"><h2>Menu sheets</h2>{boards}</section>
}
