import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Simple health route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "SpecSpot backend running without MongoDB" });
});

// Wishlist mock storage (in memory – resets on restart)
let wishlist = [];

// Wishlist routes
app.get("/api/wishlist", (req, res) => {
  res.json(wishlist);
});

app.post("/api/wishlist", (req, res) => {
  const item = req.body;
  wishlist.push(item);
  res.json({ message: "Added to wishlist", wishlist });
});

app.delete("/api/wishlist/:id", (req, res) => {
  const id = req.params.id;
  wishlist = wishlist.filter((x) => x.id !== id);
  res.json({ message: "Removed", wishlist });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("🚀 Server running on port", PORT);
});
