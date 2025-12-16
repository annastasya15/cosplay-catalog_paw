export default function FilterBar({ filters, setFilters, onSearch }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        name="namaKarakter"
        placeholder="Filter by Character"
        value={filters.namaKarakter}
        onChange={handleChange}
        style={{ marginRight: 10 }}
      />
      <select name="event" value={filters.event} onChange={handleChange} style={{ marginRight: 10 }}>
        <option value="">All Events</option>
        <option value="Anime">Anime</option>
        <option value="Game">Game</option>
        <option value="Film">Film</option>
        <option value="Event Lain">Event Lain</option>
      </select>
      <button onClick={onSearch}>Cari</button>
    </div>
  );
}
