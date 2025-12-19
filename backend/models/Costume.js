import mongoose from "mongoose";

const costumeSchema = new mongoose.Schema(
  {
    namaKarakter: {
      type: String,
      required: true,
    },
    event: {
      type: String,
      required: true,
      enum: ["Anime", "Game", "Film", "Event Lain"],
    },
    bahan: {
      type: String,
      required: true,
    },
    deskripsi: {
      type: String,
      required: true,
    },
    foto: {
      type: String, // nama file atau path lokal
      required: true,
    },
     kontakSeller: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          // Validasi sederhana untuk nomor telepon
          return /^[0-9+\-\s]+$/.test(v);
        },
        message: props => `${props.value} bukan nomor telepon yang valid!`
      }
    }
  },
  { timestamps: true }
);

const Costume = mongoose.model("Costume", costumeSchema);

export default Costume;
