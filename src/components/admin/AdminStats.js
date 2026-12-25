import formatCurrency from '../../utils/formatCurrency';

function AdminStats({ menu, orders }) {
  const stats = [
    ['Requests', orders.length, 'All time'],
    ['New enquiries', orders.filter((order) => order.status === 'New').length, 'Needs review'],
    ['Menu items', menu.length, 'Active catalogue'],
    ['Estimated pipeline', formatCurrency(orders.reduce((sum, order) => sum + order.total, 0)), 'Indicative'],
  ];
  return <div className="stats">{stats.map(([label, value, note]) => <article key={label}><span>{label}</span><b>{value}</b><small>{note}</small></article>)}</div>;
}

export default AdminStats;
