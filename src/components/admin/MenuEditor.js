function MenuEditor({ editingItem, setEditingItem, saveEditor }) {
  if (!editingItem) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setEditingItem(null)}>
      <form className="modal" onSubmit={saveEditor}>
        <div className="modal-heading"><h2>{editingItem.name ? 'Edit menu item' : 'Add menu item'}</h2><button type="button" onClick={() => setEditingItem(null)}>×</button></div>
        <label>Name<input required value={editingItem.name} onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })} /></label>
        <label>Category<select value={editingItem.category} onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}><option>Starters</option><option>Main Course</option><option>Snacks</option><option>Beverages</option><option>Sides</option><option>Desserts</option></select></label>
        <label>Price per plate<input required type="number" value={editingItem.price} onChange={(e) => setEditingItem({ ...editingItem, price: e.target.value })} /></label>
        <label>Description<textarea value={editingItem.description} onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })} /></label>
        <label>Image URL<input value={editingItem.image} onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })} /></label>
        <button className="primary" type="submit">Save item</button>
      </form>
    </div>
  );
}

export default MenuEditor;
