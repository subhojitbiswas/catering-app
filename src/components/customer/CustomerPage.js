import Hero from './Hero';
import EventDetails from './EventDetails';
import MenuBrowser from './MenuBrowser';
import EstimateSummary from './EstimateSummary';
import ContactForm from './ContactForm';

function CustomerPage(props) {
  return (
    <main>
      <Hero />
      <EventDetails {...props.eventDetails} />
      <div className="content-grid">
        <MenuBrowser {...props.menuBrowser} />
        <EstimateSummary {...props.estimate} />
      </div>
      <ContactForm {...props.contact} />
    </main>
  );
}

export default CustomerPage;
