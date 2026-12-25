function Header({ view, setView }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={() => setView('customer')} aria-label="Ahare Bahare Caterers home">
        <img
          className="brand-logo"
          src={`${process.env.PUBLIC_URL}/Ahare Bahare Catering Elegance.png`}
          alt="Ahare Bahare Caterers"
        />
        <span className="brand-description">
          <b>খেয়ে বলবেন, আহারে!</b>
          <small>Curated menus · Warm hospitality · Memorable events</small>
        </span>
      </button>
      <nav>
        <button className={view === 'customer' ? 'active' : ''} onClick={() => setView('customer')}>Plan an Event</button>
        <button className={view === 'admin' ? 'active' : ''} onClick={() => setView('admin')}>Admin</button>
      </nav>
    </header>
  );
}

export default Header;
