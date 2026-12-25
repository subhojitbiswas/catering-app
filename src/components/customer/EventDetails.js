function EventDetails({ eventName, setEventName, venue, setVenue, eventDate, setEventDate, guests, setGuests, service, setService }) {
  return (
    <section className="event-strip">
      <label>Event name<input value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="e.g. Aarav's birthday" /></label>
      <label>Venue<input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="e.g. Community Hall" /></label>
      <label>Event date<input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} /></label>
      <label>Guest count<div className="stepper">
        <button type="button" onClick={() => setGuests(Math.max(10, Number(guests) - 10))}>−</button>
        <input type="number" value={guests} onChange={(e) => setGuests(e.target.value)} />
        <button type="button" onClick={() => setGuests(Number(guests || 0) + 10)}>+</button>
      </div></label>
      <label>Service<select value={service} onChange={(e) => setService(e.target.value)}><option>Full Service</option><option>Set-up only</option><option>Drop-off</option></select></label>
    </section>
  );
}

export default EventDetails;
