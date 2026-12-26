import { useState, useEffect } from 'react';
import RoomCards from './components/RoomCards';

const API_URL = 'http://localhost:8080/api';

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomFilter, setSelectedRoomFilter] = useState(null);

  const [roomId, setRoomId] = useState('');
  const [title, setTitle] = useState('');
  const [organizerName, setOrganizerName] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchData = async () => {
    try {
      const [roomsRes, bookingsRes] = await Promise.all([
        fetch(`${API_URL}/rooms`),
        fetch(`${API_URL}/bookings`)
      ]);
      const roomsData = await roomsRes.json();
      const bookingsData = await bookingsRes.json();
      setRooms(roomsData);
      setBookings(bookingsData);
      if (roomsData.length > 0 && !roomId) {
        setRoomId(roomsData[0].id);
      }
    } catch (err) {
      setError('Impossibile contattare il backend Spring Boot.');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Stato derivato: filtra le prenotazioni in base alla card selezionata
  const filteredBookings = selectedRoomFilter
    ? bookings.filter((b) => b.room?.id === selectedRoomFilter)
    : bookings;

  // Quando clicchi su una card sala, pre-seleziona anche quella sala nel form!
  const handleSelectFilter = (id) => {
    setSelectedRoomFilter(id);
    if (id) setRoomId(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: Number(roomId),
          title,
          organizerName,
          startTime,
          endTime
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Errore ${response.status}: Sala non disponibile o dati non validi.`);
      }

      setSuccess('Prenotazione confermata!');
      setTitle('');
      setOrganizerName('');
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/bookings/${id}`, { method: 'DELETE' });
    fetchData();
  };

  return (
    <div style={{ maxWidth: '960px', margin: '2rem auto', fontFamily: 'system-ui, sans-serif', padding: '0 1rem' }}>
      <h1>🏢 Prenotazione Sale Riunioni</h1>

      {error && (
        <div style={{ background: '#fee2e2', color: '#991b1b', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          ⚠️ {error}
        </div>
      )}
      {success && (
        <div style={{ background: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          ✅ {success}
        </div>
      )}

      {/* Nuovo componente Card delle Sale */}
      <RoomCards
        rooms={rooms}
        bookings={bookings}
        selectedRoomId={selectedRoomFilter}
        onSelectFilter={handleSelectFilter}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', background: '#f8fafc', padding: '1.5rem', borderRadius: '10px' }}>
          <h2 style={{ marginTop: 0 }}>Nuova Prenotazione</h2>

          <label>Sala Riunioni</label>
          <select value={roomId} onChange={(e) => setRoomId(e.target.value)} required style={{ padding: '0.5rem' }}>
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} (Max {r.capacity} posti {r.hasProjector ? '• Proiettore' : ''})
              </option>
            ))}
          </select>

          <label>Titolo Riunione</label>
          <input type="text" placeholder="Es. Sprint Planning" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ padding: '0.5rem' }} />

          <label>Organizzatore</label>
          <input type="text" placeholder="Il tuo nome" value={organizerName} onChange={(e) => setOrganizerName(e.target.value)} required style={{ padding: '0.5rem' }} />

          <label>Inizio</label>
          <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} required style={{ padding: '0.5rem' }} />

          <label>Fine</label>
          <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} required style={{ padding: '0.5rem' }} />

          <button type="submit" style={{ marginTop: '0.5rem', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            Prenota Sala
          </button>
        </form>

        <div>
          <h2 style={{ marginTop: 0 }}>
            Prenotazioni {selectedRoomFilter ? 'Filtrate' : 'Attive'} ({filteredBookings.length})
          </h2>
          {filteredBookings.length === 0 ? (
            <p style={{ color: '#64748b' }}>Nessuna prenotazione trovata per questa selezione.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {filteredBookings.map((b) => (
                <div key={b.id} style={{ border: '1px solid #e2e8f0', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
                  <div>
                    <strong>{b.title}</strong> — <span style={{ color: '#2563eb' }}>{b.room?.name}</span>
                    <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '0.25rem' }}>
                      👤 {b.organizerName} <br />
                      🕒 {new Date(b.startTime).toLocaleString('it-IT')} → {new Date(b.endTime).toLocaleString('it-IT')}
                    </div>
                  </div>
                  <button onClick={() => handleDelete(b.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.4rem 0.7rem', borderRadius: '6px', cursor: 'pointer' }}>
                    Elimina
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
