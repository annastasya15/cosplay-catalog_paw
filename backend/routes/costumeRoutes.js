import express from "express";
import multer from "multer";
import path from "path";
import {
  createCostume,
  getCostumes,
  getCostumeById,
  updateCostume,
  deleteCostume,
  toggleWishlist,
} from "../controllers/costumeControllers.js";

const router = express.Router();

// Setup folder assets
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "assets/"); // folder assets
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});

const upload = multer({ storage });

// CRUD
router.post("/", upload.single("foto"), createCostume); // upload foto
router.get("/", getCostumes);
router.get("/:id", getCostumeById);
router.put("/:id", upload.single("foto"), updateCostume);
router.delete("/:id", deleteCostume);
router.patch("/:id/wishlist", toggleWishlist);

export default router;
