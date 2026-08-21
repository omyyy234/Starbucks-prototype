import { useState } from 'react'

const drinks = [
  { id: 1, name: 'Pumpkin Spice Latte', cat: 'Hot', price: 4.95, desc: 'Espresso, steamed milk, pumpkin spice flavor and whipped cream on top.', emoji: '🎃' },
  { id: 2, name: 'Caramel Macchiato', cat: 'Hot', price: 4.65, desc: 'Freshly steamed milk with vanilla, marked with espresso and caramel drizzle.', emoji: '☕' },
  { id: 3, name: 'Iced Brown Sugar Shaken Espresso', cat: 'Cold', price: 4.45, desc: 'Espresso shaken with brown sugar and oatmilk, poured over ice.', emoji: '🧊' },
  { id: 4, name: 'Mango Dragonfruit Refresher', cat: 'Cold', price: 4.25, desc: 'Sweet mango and dragonfruit flavors combined with real fruit pieces.', emoji: '🐉' },
  { id: 5, name: 'Matcha Green Tea Latte', cat: 'Hot', price: 4.75, desc: 'Smooth and creamy matcha sweetened just right, served with milk.', emoji: '🍵' },
  { id: 6, name: 'Vanilla Bean Frappuccino', cat: 'Frappuccino', price: 4.95, desc: 'A blended mix of vanilla bean and ice, topped with whipped cream.', emoji: '🥤' },
  { id: 7, name: 'Cold Brew', cat: 'Cold', price: 3.65, desc: 'Slow steeped for 20 hours, smooth and naturally sweet, never bitter.', emoji: '🧋' },
  { id: 8, name: 'Caffe Mocha', cat: 'Hot', price: 4.55, desc: 'Rich mocha sauce, espresso and steamed milk, finished with whip.', emoji: '🍫' },
  { id: 9, name: 'Java Chip Frappuccino', cat: 'Frappuccino', price: 5.05, desc: 'Mocha sauce and java chips blended with coffee and ice.', emoji: '🍪' },
]

const categories = ['All', 'Hot', 'Cold', 'Frappuccino']

function Menu() {
  const [activeCat, setActiveCat] = useState('All')

  const filtered = activeCat === 'All' ? drinks : drinks.filter(d => d.cat === activeCat)

  return (
    <section id="menu" className="menu-section">
      <div className="section-heading">
        <h2>What are you craving?</h2>
        <p>From bold espresso to icy refreshers, there's a drink for every mood.</p>
      </div>

      <div className="cat-filters">
        {categories.map((c) => (
          <button
            key={c}
            className={c === activeCat ? 'cat-btn active' : 'cat-btn'}
            onClick={() => setActiveCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filtered.map(drink => (
          <div className="menu-card" key={drink.id}>
            <div className="menu-card-top">{drink.emoji}</div>
            <h3>{drink.name}</h3>
            <p className="menu-desc">{drink.desc}</p>
            <div className="menu-bottom">
              <span className="price">${drink.price.toFixed(2)}</span>
              <button className="btn btn-small">Add</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Menu
