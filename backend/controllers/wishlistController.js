// backend/controllers/wishlistController.js
const Wishlist = require("../models/wishlist");

exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id })
      .populate("items");
    if (!wishlist) {
      return res.json({ items: [] });
    }
    res.json(wishlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.addToWishlist = async (req, res) => {
  try {
    const { laptopId } = req.body;
    let wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user.id, items: [laptopId] });
    } else {
      if (!wishlist.items.includes(laptopId)) {
        wishlist.items.push(laptopId);
      }
    }

    await wishlist.save();
    const populated = await wishlist.populate("items");
    res.json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    const { laptopId } = req.body;
    const wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) return res.status(400).json({ error: "Wishlist not found" });

    wishlist.items = wishlist.items.filter(
      id => id.toString() !== laptopId
    );
    await wishlist.save();
    const populated = await wishlist.populate("items");
    res.json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
