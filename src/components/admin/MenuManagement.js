import formatCurrency from '../../utils/formatCurrency';

function MenuManagement({ menu, openMenuEditor, deleteMenuItem }) {
  return (
    <section className="admin-panel">
      <div className="panel-heading"><h2>Menu management</h2></div>
      <div className="admin-menu">
        {menu.map((item) => (
          <article key={item.id}>
            <img src={item.image} alt="" />
            <div><p>{item.category}</p><h3>{item.name}</h3><b>{formatCurrency(item.price)} / plate</b></div>
            <div className="row-actions"><button onClick={() => openMenuEditor(item)}>Edit</button><button className="danger" onClick={() => deleteMenuItem(item.id)}>Delete</button></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MenuManagement;
