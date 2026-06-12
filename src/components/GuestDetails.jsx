import { useState, useEffect } from "react";
import { getSingleGuest } from "../api/guests";
import "./GuestDetails.css";

export default function GuestDetails({ selectedGuestId, setSelectedGuestId }) {
  const [guest, setGuest] = useState(null);

  function handleBack() {
    return setSelectedGuestId(null);
  }

  useEffect(() => {
    async function loadGuest() {
      const guestData = await getSingleGuest(selectedGuestId);
      setGuest(guestData);
    }

    loadGuest();
  }, [selectedGuestId]);

  if (!guest) {
    return <p>Loading Guest...</p>;
  }

  return (
    <section className="guest-details">
      <article>
        <h2>{guest.name}</h2>
        <p>{guest.email}</p>
        <p>{guest.phone}</p>
        <p>{guest.job}</p>
        <p>{guest.bio}</p>
      </article>
      <div>
        <button type="button" onClick={handleBack}>
          Back to List
        </button>
      </div>
    </section>
  );
}
