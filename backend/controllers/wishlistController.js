import User from "../models/User.js";

// TOGGLE WISHLIST
export const toggleWishlist = async (req, res) => {
  try {
    const { userId } = req.body;
    const costumeId = req.params.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const index = user.wishlist.indexOf(costumeId);

    if (index === -1) {
      user.wishlist.push(costumeId);
    } else {
      user.wishlist.splice(index, 1);
    }

    await user.save();
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET WISHLIST USER
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("wishlist");
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
