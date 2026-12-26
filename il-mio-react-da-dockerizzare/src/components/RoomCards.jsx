export default function RoomCards({ rooms, bookings, selectedRoomId, onSelectFilter }) {
  const now = new Date();

  const isRoomBusyNow = (roomId) => {
    return bookings.some((b) => {
      if (b.room?.id !== roomId) return false;
      const start = new Date(b.startTime);
      const end = new Date(b.endTime);
      return now >= start && now <= end;
    });
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
        <h2 style={{ margin: 0 }}>Sale Riunioni</h2>
        {selectedRoomId && (
          <button
            onClick={() => onSelectFilter(null)}
            style={{ background: '#e2e8f0', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            ✕ Mostra tutte le sale
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        {rooms.map((room) => {
          const busy = isRoomBusyNow(room.id);
          const isSelected = selectedRoomId === room.id;

          return (
            <div
              key={room.id}
              onClick={() => onSelectFilter(isSelected ? null : room.id)}
              style={{
                padding: '1.2rem',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: isSelected ? '2px solid #2563eb' : '1px solid #e2e8f0',
                background: isSelected ? '#eff6ff' : '#ffffff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <strong style={{ fontSize: '1.1rem' }}>{room.name}</strong>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '999px',
                    background: busy ? '#fee2e2' : '#dcfce7',
                    color: busy ? '#991b1b' : '#166534'
                  }}
                >
                  {busy ? '🔴 Occupata ora' : '🟢 Libera ora'}
                </span>
              </div>

              <div style={{ fontSize: '0.9rem', color: '#475569' }}>
                👥 Capienza: <strong>{room.capacity} posti</strong> <br />
                📽️ Proiettore: <strong>{room.hasProjector ? 'Sì' : 'No'}</strong>
              </div>

              <div style={{ marginTop: '0.8rem', fontSize: '0.8rem', color: '#2563eb', fontWeight: '500' }}>
                {isSelected ? '✓ Filtro attivo (clicca per togliere)' : 'Clicca per filtrare prenotazioni →'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
