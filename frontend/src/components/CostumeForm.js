import { useState } from "react";
import { createCostume } from "../services/api";

export default function CostumeForm({ onAdd }) {
  const [form, setForm] = useState({
    namaKarakter: "",
    event: "",
    bahan: "",
    deskripsi: "",
    kontakSeller: "",
    foto: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createCostume(form);
      alert("Costume added!");
      setForm({ namaKarakter: "", event: "", bahan: "", deskripsi: "", kontakSeller: "", foto: null });
      if (onAdd) onAdd(res.data);
    } catch (error) {
      console.log(error);
      alert("Error adding costume");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input name="namaKarakter" placeholder="Nama Karakter" value={form.namaKarakter} onChange={handleChange} required />
      <select name="event" value={form.event} onChange={handleChange} required>
        <option value="">Pilih Event</option>
        <option value="Anime">Anime</option>
        <option value="Game">Game</option>
        <option value="Film">Film</option>
        <option value="Event Lain">Event Lain</option>
      </select>
      <input name="bahan" placeholder="Bahan" value={form.bahan} onChange={handleChange} required />
      <input name="deskripsi" placeholder="Deskripsi" value={form.deskripsi} onChange={handleChange} required />
      <input name="kontakSeller" placeholder="Kontak Seller" value={form.kontakSeller} onChange={handleChange} required />
      <input type="file" name="foto" onChange={handleChange} required />
      <button type="submit">Add Costume</button>
    </form>
  );
}
