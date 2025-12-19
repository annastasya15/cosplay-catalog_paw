import express from "express";
import { toggleWishlist, getWishlist } from "../controllers/wishlistController.js";

const router = express.Router();

router.post("/:id", toggleWishlist); // toggle
router.get("/:userId", getWishlist); // ambil wishlist user

export default router;
