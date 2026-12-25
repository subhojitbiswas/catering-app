import formatCurrency from '../../utils/formatCurrency';

function MenuCard({ item, quantity, updateQuantity }) {
  return (
    <article className="menu-card">
      <div className="dish-image"><img src={item.image} alt="" /><span>{item.badge}</span></div>
      <div className="dish-body">
        <p className="dish-category">{item.category}</p><h3>{item.name}</h3><p>{item.description}</p>
        <div className="dish-footer">
          <b>{formatCurrency(item.price)} <small>/ plate</small></b>
          {quantity ? (
            <div className="quantity">
              <button onClick={() => updateQuantity(item.id, -1)}>−</button><span>{quantity}</span><button onClick={() => updateQuantity(item.id, 1)}>+</button>
            </div>
          ) : <button className="add" onClick={() => updateQuantity(item.id, 1)}>Add +</button>}
        </div>
      </div>
    </article>
  );
}

export default MenuCard;
