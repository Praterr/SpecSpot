// backend/routes/wishlistRoutes.js
const router = require("express").Router();
const { auth } = require("../middleware/authMiddleware");  // your JWT auth middleware
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist
} = require("../controllers/wishlistController");

router.get("/", auth, getWishlist);
router.post("/add", auth, addToWishlist);
router.post("/remove", auth, removeFromWishlist);

module.exports = router;
