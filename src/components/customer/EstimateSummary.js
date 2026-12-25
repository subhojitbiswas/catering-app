import formatCurrency from '../../utils/formatCurrency';

function EstimateSummary({ guests, service, selectedItems, menuTotal, serviceCharge, estimatedTotal }) {
  return (
    <aside className="estimate">
      <p className="eyebrow">YOUR ESTIMATE</p><h2>Event summary</h2>
      <div className="summary-line"><span>Guests</span><b>{guests || 0}</b></div>
      <div className="summary-line"><span>Service</span><b>{service}</b></div>
      <div className="selected-list">
        {selectedItems.length ? selectedItems.map(({ item, qty }) => (
          <div key={item.id}><span>{item.name}<small>{qty} serving preference(s)</small></span><b>{formatCurrency(item.price * qty * Number(guests || 0))}</b></div>
        )) : <p className="empty">Your selected dishes will appear here.</p>}
      </div>
      <div className="totals">
        <div><span>Menu subtotal</span><b>{formatCurrency(menuTotal)}</b></div>
        <div><span>Service estimate</span><b>{formatCurrency(serviceCharge)}</b></div>
        <div className="grand"><span>Estimated total</span><b>{formatCurrency(estimatedTotal)}</b></div>
      </div>
      <p className="disclaimer">Indicative estimate only. Final quotation may vary based on availability and requirements.</p>
      <button className="primary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} disabled={!selectedItems.length}>Request a quotation</button>
    </aside>
  );
}

export default EstimateSummary;
