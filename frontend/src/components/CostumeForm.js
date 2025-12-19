import { createCostume, updateCostume } from "../services/api";
import { useState, useEffect } from "react";

export default function CostumeForm({ editCostume, onFinish }) {
  const [form, setForm] = useState({
    namaKarakter: "",
    event: "",
    bahan: "",
    deskripsi: "",
    kontakSeller: "",
    foto: null,
  });
  useEffect(() => {
    if (editCostume) {
      setForm({
        namaKarakter: editCostume.namaKarakter,
        event: editCostume.event,
        bahan: editCostume.bahan,
        deskripsi: editCostume.deskripsi,
        kontakSeller: editCostume.kontakSeller,
        foto: null, // foto tidak wajib diganti
      });
    }
  }, [editCostume]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("namaKarakter", form.namaKarakter);
    formData.append("event", form.event);
    formData.append("bahan", form.bahan);
    formData.append("deskripsi", form.deskripsi);
    formData.append("kontakSeller", form.kontakSeller);
    if (form.foto) formData.append("foto", form.foto);

    try {
      if (editCostume) {
        await updateCostume(editCostume._id, formData);
        alert("Costume berhasil diupdate");
      } else {
        await createCostume(formData);
        alert("Costume berhasil ditambahkan");
      }

      setForm({
        namaKarakter: "",
        event: "",
        bahan: "",
        deskripsi: "",
        kontakSeller: "",
        foto: null,
      });

      if (onFinish) onFinish();
    } catch (error) {
      console.log(error);
      alert("Gagal menyimpan costume");
    }
  };

  return (
    
    <form onSubmit={handleSubmit}>
      <input
        className="form-control mb-2"
        name="namaKarakter"
        placeholder="Nama Karakter"
        value={form.namaKarakter}
        onChange={handleChange}
        required
      />

      <select
        className="form-control mb-2"
        name="event"
        value={form.event}
        onChange={handleChange}
        required
      >
        <option value="">Pilih Event</option>
        <option value="Anime">Anime</option>
        <option value="Game">Game</option>
        <option value="Film">Film</option>
        <option value="Event Lain">Event Lain</option>
      </select>
      <input
        className="form-control mb-2"
        name="bahan"
        placeholder="Bahan"
        value={form.bahan}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="deskripsi"
        placeholder="Deskripsi"
        value={form.deskripsi}
        onChange={handleChange}
        required
      />
      <input
        className="form-control mb-2"
        name="kontakSeller"
        placeholder="Kontak Seller"
        onChange={handleChange}
        value={form.kontakSeller}
        required
      />
      <input
        className="form-control mb-2"
        type="file"
        name="foto"
        onChange={handleChange}
      />
      <button className="btn btn-primary">
        {editCostume ? "Update Costume" : "Simpan"}
      </button>
    </form>
  );
}
