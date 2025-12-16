import Costume from "../models/Costume.js";
import path from "path";

// CREATE + Upload Foto
export const createCostume = async (req, res) => {
  try {
    const { namaKarakter, event, bahan, deskripsi, kontakSeller } = req.body;
    const foto = req.file ? req.file.filename : null;

    if (!foto)
      return res.status(400).json({ message: "Foto wajib di-upload!" });

    const costume = await Costume.create({
      namaKarakter,
      event,
      bahan,
      deskripsi,
      kontakSeller,
      foto,
    });
    res.status(201).json(costume);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL + FILTER
export const getCostumes = async (req, res) => {
  try {
    const { event, namaKarakter } = req.query;

    let filter = {};
    if (event) filter.event = event;
    if (namaKarakter) filter.namaKarakter = new RegExp(namaKarakter, "i");

    const costumes = await Costume.find(filter);
    res.json(costumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ ONE
export const getCostumeById = async (req, res) => {
  try {
    const costume = await Costume.findById(req.params.id);
    res.json(costume);
  } catch (error) {
    res.status(404).json({ message: "Costume not found" });
  }
};

// UPDATE
export const updateCostume = async (req, res) => {
  try {
    const { namaKarakter, event, bahan, deskripsi, kontakSeller } = req.body;
    const costume = await Costume.findById(req.params.id);

    if (!costume) return res.status(404).json({ message: "Costume not found" });

    // Update field
    costume.namaKarakter = namaKarakter || costume.namaKarakter;
    costume.event = event || costume.event;
    costume.bahan = bahan || costume.bahan;
    costume.deskripsi = deskripsi || costume.deskripsi;
    costume.kontakSeller = kontakSeller || costume.kontakSeller;

    // Update foto jika ada file baru
    if (req.file) {
      costume.foto = req.file.filename;
    }

    await costume.save();
    res.json(costume);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// DELETE
export const deleteCostume = async (req, res) => {
  try {
    await Costume.findByIdAndDelete(req.params.id);
    res.json({ message: "Costume deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// TOGGLE WISHLIST
export const toggleWishlist = async (req, res) => {
  try {
    const costume = await Costume.findById(req.params.id);
    costume.isWishlist = !costume.isWishlist;
    await costume.save();
    res.json(costume);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
