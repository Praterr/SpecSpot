// frontend/src/components/WishlistButton.jsx
import React, { useState, useEffect } from "react";
import { addToWishlist, removeFromWishlist, getWishlist } from "../services/api";

export default function WishlistButton({ laptop }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    getWishlist().then((data) => {
      setAdded(data.some((item) => item.id === laptop.id));
    });
  }, [laptop.id]);

  const handleClick = async () => {
    if (added) {
      await removeFromWishlist(laptop.id);
      setAdded(false);
    } else {
      await addToWishlist(laptop);
      setAdded(true);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "24px",
        color: added ? "red" : "gray",
      }}
    >
      {added ? "❤️" : "🤍"}
    </button>
  );
}
