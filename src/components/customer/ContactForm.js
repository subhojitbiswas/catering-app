function ContactForm({ customer, setCustomer, eventDate, setEventDate, guests, setGuests, submitOrder }) {
  return (
    <section className="contact" id="contact">
      <div><p className="eyebrow">LAST STEP</p><h2>Tell us about you</h2><p>Submit your request and we’ll prepare a detailed quotation for offline discussion.</p></div>
      <form onSubmit={submitOrder}>
        <label>Your name<input required value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} /></label>
        <label>Phone number<input required value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} /></label>
        <label>Email address<input type="email" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} /></label>
        <label>Event date<input required type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} /></label>
        <label>Number of guests<input required type="number" min="1" value={guests} onChange={(e) => setGuests(e.target.value)} /></label>
        <label>Event venue / address<textarea value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} /></label>
        <button className="primary wide" type="submit">Submit catering request</button>
      </form>
    </section>
  );
}

export default ContactForm;
