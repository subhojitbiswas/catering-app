import MenuCard from './MenuCard';

function MenuBrowser({ categories, category, setCategory, filteredMenu, selected, updateQuantity }) {
  return (
    <section className="menu-section">
      <div className="section-heading"><div><p className="eyebrow">THE MENU</p><h2>Choose your favourites</h2></div></div>
      <div className="category-tabs">
        {categories.map((cat) => <button key={cat} className={category === cat ? 'active' : ''} onClick={() => setCategory(cat)}>{cat}</button>)}
      </div>
      <div className="menu-grid">
        {filteredMenu.map((item) => <MenuCard key={item.id} item={item} quantity={selected[item.id]} updateQuantity={updateQuantity} />)}
      </div>
    </section>
  );
}

export default MenuBrowser;
