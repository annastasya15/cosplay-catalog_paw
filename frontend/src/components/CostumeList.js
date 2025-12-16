import { useEffect, useState } from "react";
import { getCostumes, deleteCostume, toggleWishlist } from "../services/api";
import FilterBar from "./FilterBar";

export default function CostumeList() {
  const [costumes, setCostumes] = useState([]);
  const [filters, setFilters] = useState({ namaKarakter: "", event: "" });

  const fetchData = async () => {
    const res = await getCostumes(filters);
    setCostumes(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await deleteCostume(id);
    fetchData();
  };

  const handleToggleWishlist = async (id) => {
    await toggleWishlist(id);
    fetchData();
  };

  return (
    <div>
      <FilterBar filters={filters} setFilters={setFilters} onSearch={fetchData} />

      {costumes.map((c) => (
        <div key={c._id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <h3>{c.namaKarakter}</h3>
          <p><b>Event:</b> {c.event}</p>
          <p><b>Bahan:</b> {c.bahan}</p>
          <p>{c.deskripsi}</p>
          <img src={`http://localhost:5000/assets/${c.foto}`} alt={c.namaKarakter} style={{ width: 150, height: 150, objectFit: "cover" }} />
          <p><b>Seller:</b> {c.kontakSeller}</p>
          <button onClick={() => handleToggleWishlist(c._id)}>
            {c.isWishlist ? "❤️ Wishlist" : "🤍 Add to Wishlist"}
          </button>
          <button onClick={() => handleDelete(c._id)} style={{ marginLeft: 10 }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
