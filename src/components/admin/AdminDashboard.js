import AdminStats from './AdminStats';
import OrdersTable from './OrdersTable';
import MenuManagement from './MenuManagement';

function AdminDashboard({ menu, orders, setOrders, openMenuEditor, deleteMenuItem }) {
  return (
    <main className="admin">
      <div className="admin-heading">
        <div><p className="eyebrow">OPERATIONS</p><h1>Admin dashboard</h1></div>
        <button className="primary" onClick={() => openMenuEditor()}>+ Add menu item</button>
      </div>
      <AdminStats menu={menu} orders={orders} />
      <OrdersTable orders={orders} setOrders={setOrders} />
      <MenuManagement menu={menu} openMenuEditor={openMenuEditor} deleteMenuItem={deleteMenuItem} />
    </main>
  );
}

export default AdminDashboard;
