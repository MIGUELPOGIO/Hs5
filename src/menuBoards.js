const image = file => import.meta.env.BASE_URL + 'images/' + file

export const MENU_BOARDS = [
  { name: 'Moments', series: 'Rice and japchae', image: image('menu-moments.png'), categories: ['Meals'] },
  { name: 'More Moments', series: 'Bowls and tteokbokki', image: image('menu-more-moments.png'), categories: ['Bowls'] },
  { name: 'More Moments 2', series: 'Chicken and rolls', image: image('menu-more-moments-2.png'), categories: ['Chicken', 'Rolls'] },
  { name: 'On the Sides', series: 'Dosirak sides and à la carte', image: image('menu-on-the-sides.png'), categories: ['Sides'] },
]

const [moments, bowls, chicken] = MENU_BOARDS

function item(id, name, type, category, detail, price, board, crop, customizable = false) {
  return { id, name, type, category, detail, price, image: board.image, crop, customizable }
}

export const NEW_MENU_ITEMS = [
  ...[
    ['after7', 'After 7', 'Bulgogi', [176, 360, 90, 81]],
    ['rush3', 'Rush 3', 'Spicy stir-fried pork', [405, 360, 90, 81]],
    ['slow5', 'Slow 5', 'Samgyeopsal', [630, 354, 99, 87]],
    ['glow2', 'Glow 2', 'Korean BBQ chicken', [175, 609, 90, 79]],
  ].map(([id, name, main, crop]) => item(id + '-bowl', name + ' Bowl', 'Rice bowl', 'Bowls', main, 199, moments, crop)),
  item('build1-classic', 'Build 1 Classic', 'Rice bowl', 'Bowls', 'Classic Build 1 bowl.', 199, bowls, [280, 311, 168, 129]),
  item('build1-custom', 'Build 1 Custom', 'Rice bowl', 'Bowls', 'Choose five sides.', 299, bowls, [280, 311, 168, 129], true),
  item('late11-solo', 'Late 11 Solo', 'Japchae bowl', 'Bowls', 'Japchae in one bowl.', 150, bowls, [188, 531, 141, 141]),
  item('slow5-solo', 'Slow 5 Solo', 'À la carte', 'Bowls', 'Grilled samgyeopsal with fresh lettuce.', 299, bowls, [423, 531, 154, 144]),
  ...[
    ['original', 'Original', 95, 120, [196, 766, 187, 167]],
    ['cheese', 'Cheese', 115, 140, [422, 766, 188, 167]],
  ].flatMap(([id, flavor, small, medium, crop]) => [['Small', small], ['Medium', medium]].map(([size, price]) =>
    item('tteokbokki-' + id + '-' + size.toLowerCase(), flavor + ' Tteokbokki · ' + size, 'Tteokbokki', 'Bowls', 'Korean rice cakes in spicy sauce' + (id === 'cheese' ? ' with melted cheese.' : '.'), price, bowls, crop))),
  item('crunch1', 'Crunch 1 · Original', 'Fried chicken', 'Chicken', 'Original crispy fried chicken.', 149, chicken, [76, 326, 165, 119]),
  item('crunch2', 'Crunch 2 · BBQ', 'Fried chicken', 'Chicken', 'Crispy fried chicken with smoky BBQ sauce.', 179, chicken, [295, 326, 164, 119]),
  item('crunch3', 'Crunch 3 · Buldak Original', 'Fried chicken', 'Chicken', 'Crispy fried chicken with Original Buldak sauce.', 179, chicken, [526, 326, 166, 119]),
  item('crunch4', 'Crunch 4 · Buldak Carbonara', 'Fried chicken', 'Chicken', 'Crispy fried chicken with Buldak Carbonara sauce.', 179, chicken, [80, 535, 169, 123]),
]
