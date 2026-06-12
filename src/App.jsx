import { useState, useEffect } from "react";
import GuestList from "./components/GuestList";
import GuestDetails from "./components/GuestDetails";
import { getGuests } from "./api/guests";
import "./App.css";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuestId, setSelectedGuestId] = useState(null);

  useEffect(() => {
    async function loadGuests() {
      const guestData = await getGuests();
      setGuests(guestData);
    }

    loadGuests();
  }, []);

  return (
    <main>
      <h1>Guest List</h1>
      {selectedGuestId ? (
        <GuestDetails
          selectedGuestId={selectedGuestId}
          setSelectedGuestId={setSelectedGuestId}
        />
      ) : (
        <GuestList guests={guests} setSelectedGuestId={setSelectedGuestId} />
      )}
    </main>
  );
}
