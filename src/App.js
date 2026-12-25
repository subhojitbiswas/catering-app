import { useEffect, useMemo, useState } from 'react';
import './App.css';
import defaultMenu from './data/defaultMenu';
import formatCurrency from './utils/formatCurrency';
import Header from './components/Header';
import CustomerPage from './components/customer/CustomerPage';
import AdminDashboard from './components/admin/AdminDashboard';
import MenuEditor from './components/admin/MenuEditor';

function App() {
  const [view, setView] = useState('customer');
  const [menu, setMenu] = useState(() => {
    const savedMenu = JSON.parse(localStorage.getItem('catering-menu'));
    if (!savedMenu) return defaultMenu;
    const defaultIds = new Set(defaultMenu.map((item) => item.id));
    const savedById = new Map(savedMenu.map((item) => [item.id, item]));
    const mergedDefaults = defaultMenu.map((item) => savedById.get(item.id) || item);
    const customItems = savedMenu.filter((item) => !defaultIds.has(item.id));
    return [...mergedDefaults, ...customItems];
  });
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('catering-orders')) || []);
  const [selected, setSelected] = useState({});
  const [category, setCategory] = useState('All');
  const [guests, setGuests] = useState(50);
  const [eventName, setEventName] = useState('');
  const [venue, setVenue] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [service, setService] = useState('Full Service');
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', address: '' });
  const [toast, setToast] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => localStorage.setItem('catering-menu', JSON.stringify(menu)), [menu]);
  useEffect(() => localStorage.setItem('catering-orders', JSON.stringify(orders)), [orders]);

  const selectedItems = useMemo(() => Object.entries(selected)
    .filter(([, quantity]) => quantity > 0)
    .map(([id, qty]) => ({ item: menu.find((menuItem) => menuItem.id === Number(id)), qty }))
    .filter(({ item }) => item), [selected, menu]);
  const menuTotal = selectedItems.reduce((sum, { item, qty }) => sum + item.price * qty * Number(guests || 0), 0);
  const serviceCharge = service === 'Full Service' ? menuTotal * 0.12 : service === 'Set-up only' ? menuTotal * 0.05 : 0;
  const estimatedTotal = menuTotal + serviceCharge;
  const categories = ['All', ...new Set(menu.map((item) => item.category))];
  const filteredMenu = category === 'All' ? menu : menu.filter((item) => item.category === category);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3200);
  };
  const updateQuantity = (id, delta) => setSelected((current) => ({ ...current, [id]: Math.max(0, (current[id] || 0) + delta) }));

  const submitOrder = (event) => {
    event.preventDefault();
    if (!selectedItems.length) return notify('Please select at least one menu item.');
    if (!customer.name || !customer.phone || !eventDate) return notify('Please complete name, phone and event date.');
    const order = {
      id: `CAT-${Date.now().toString().slice(-6)}`, createdAt: new Date().toISOString(), status: 'New',
      customer, eventName: eventName || 'Catering event', venue: venue || 'Not specified', eventDate, guests: Number(guests), service,
      items: selectedItems.map(({ item, qty }) => ({ name: item.name, price: item.price, qty })),
      total: estimatedTotal,
    };
    setOrders((current) => [order, ...current]);
    const body = [
      'New catering request', '', `Order: ${order.id}`, `Client: ${customer.name}`, `Phone: ${customer.phone}`,
      `Email: ${customer.email}`, `Event: ${order.eventName}`, `Venue: ${order.venue}`, `Date: ${eventDate}`, `Guests: ${guests}`,
      `Service: ${service}`, `Address: ${customer.address}`, '',
      ...selectedItems.map(({ item, qty }) => `${item.name} — quantity ${qty} (per guest)`), '',
      `Estimated total: ${formatCurrency(estimatedTotal)}`,
    ].join('\n');
    notify('Order saved. Opening your email app...');
    window.location.href = `mailto:orders@aharebahare.example?subject=${encodeURIComponent(`Ahare Bahare catering request ${order.id}`)}&body=${encodeURIComponent(body)}`;
  };

  const openMenuEditor = (item = null) => setEditingItem(item
    ? { ...item }
    : { id: Date.now(), name: '', category: 'Starters', price: '', description: '', badge: 'New', image: '' });

  const saveEditor = (event) => {
    event.preventDefault();
    if (!editingItem.name || !editingItem.price) return;
    const item = { ...editingItem, price: Number(editingItem.price), image: editingItem.image || 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80' };
    setMenu((current) => current.some((entry) => entry.id === item.id)
      ? current.map((entry) => entry.id === item.id ? item : entry)
      : [...current, item]);
    setEditingItem(null);
  };
  const deleteMenuItem = (id) => setMenu((current) => current.filter((item) => item.id !== id));

  return (
    <div className="app">
      <Header view={view} setView={setView} />
      {view === 'customer' ? (
        <CustomerPage
          eventDetails={{ eventName, setEventName, venue, setVenue, eventDate, setEventDate, guests, setGuests, service, setService }}
          menuBrowser={{ categories, category, setCategory, filteredMenu, selected, updateQuantity }}
          estimate={{ guests, service, selectedItems, menuTotal, serviceCharge, estimatedTotal }}
          contact={{ customer, setCustomer, eventDate, setEventDate, guests, setGuests, submitOrder }}
        />
      ) : (
        <AdminDashboard menu={menu} orders={orders} setOrders={setOrders} openMenuEditor={openMenuEditor} deleteMenuItem={deleteMenuItem} />
      )}
      <MenuEditor editingItem={editingItem} setEditingItem={setEditingItem} saveEditor={saveEditor} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
