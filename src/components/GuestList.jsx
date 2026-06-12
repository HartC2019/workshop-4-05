import "./GuestList.css";

export default function GuestList({ guests, setSelectedGuestId }) {
  return (
    <section>
      {guests.map((guest) => {
        return (
          <article
            key={guest.id}
            onClick={() => setSelectedGuestId(guest.id)}
            className="guest-card"
          >
            <p>{guest.name}</p>
            <p>{guest.email}</p>
            <p>{guest.phone}</p>
          </article>
        );
      })}
    </section>
  );
}
