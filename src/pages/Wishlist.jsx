// src/pages/Wishlist.jsx
import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { getWishlist, removeFromWishlist } from '../utils/wishlistHelper';

const Wishlist = ({ navigate, darkMode }) => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch wishlist on mount
  const fetchWishlist = async () => {
    setLoading(true);
    const data = await getWishlist();
    if (data.success) {
      setWishlist(data.data);
    } else {
      console.error('Failed to fetch wishlist');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (laptopId) => {
    const confirmed = window.confirm('Remove this laptop from your wishlist?');
    if (!confirmed) return;

    const data = await removeFromWishlist(laptopId);
    if (data.success) {
      setWishlist(data.data);
    } else {
      alert('Failed to remove from wishlist');
    }
  };

  const handleAddLaptops = () => {
    navigate('browse');
  };

  if (loading) {
    return (
      <div className={`page-container ${darkMode ? 'dark-mode' : ''}`}>
        <p>Loading wishlist...</p>
      </div>
    );
  }

  return (
    <div className={`page-container ${darkMode ? 'dark-mode' : ''}`}>
      <h1 style={{ marginBottom: '20px' }}>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div>
          <p>Your wishlist is empty.</p>
          <button
            onClick={handleAddLaptops}
            style={{
              marginTop: '12px',
              padding: '8px 16px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#ffcc00',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Add Laptops
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((laptop) => (
            <div
              key={laptop.id}
              className={`wishlist-card ${darkMode ? 'dark-card' : ''}`}
            >
              <img
                src={laptop.image}
                alt={laptop.name}
                onClick={() => navigate('detail', laptop.id)}
                style={{ cursor: 'pointer' }}
              />
              <h3
                onClick={() => navigate('detail', laptop.id)}
                style={{ cursor: 'pointer' }}
              >
                {laptop.name}
              </h3>
              <p>Brand: {laptop.brand}</p>
              <p>Price: ₹{laptop.price.toLocaleString()}</p>
              <button
                className="remove-button"
                onClick={() => handleRemove(laptop.id)}
                title="Remove from Wishlist"
              >
                <Trash2 size={16} /> Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }
        .wishlist-card {
          border: 1px solid #ccc;
          border-radius: 8px;
          padding: 12px;
          text-align: center;
          background: #fff;
          transition: transform 0.2s;
        }
        .wishlist-card:hover {
          transform: translateY(-5px);
        }
        .dark-card {
          background: #1e293b;
          border-color: #334155;
          color: #f1f5f9;
        }
        .remove-button {
          margin-top: 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: #ef4444;
          color: #fff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
        }
        .remove-button:hover {
          background: #b91c1c;
        }
      `}</style>
    </div>
  );
};

export default Wishlist;
