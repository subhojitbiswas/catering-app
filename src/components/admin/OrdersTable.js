import formatCurrency from '../../utils/formatCurrency';

function OrdersTable({ orders, setOrders }) {
  const updateStatus = (id, status) => setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
  return (
    <section className="admin-panel">
      <div className="panel-heading"><h2>Orders</h2></div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Order</th><th>Client</th><th>Event</th><th>Guests</th><th>Estimate</th><th>Status</th></tr></thead>
          <tbody>{orders.length ? orders.map((order) => (
            <tr key={order.id}>
              <td><b>{order.id}</b></td><td>{order.customer.name}<small>{order.customer.phone}</small></td><td>{order.eventName}<small>{order.eventDate}</small><small>{order.venue || 'Venue not specified'}</small></td><td>{order.guests}</td><td>{formatCurrency(order.total)}</td>
              <td><select value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}><option>New</option><option>Quoted</option><option>Confirmed</option><option>Completed</option></select></td>
            </tr>
          )) : <tr><td colSpan="6" className="no-data">No requests yet. Customer submissions will appear here.</td></tr>}</tbody>
        </table>
      </div>
    </section>
  );
}

export default OrdersTable;
