// src/pages/Browse.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, X, Star, ChevronDown, Plus, Check, Heart, HeartBroken } from 'lucide-react';
import { laptopsData, categories, brands } from '../data/laptops';
import { addToWishlist, removeFromWishlist, isInWishlist } from '../utils/wishlistHelper';

const Browse = ({ navigate, addToCompare, compareList, darkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [minRam, setMinRam] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('score');
  const [wishlist, setWishlist] = useState({}); // store laptopId: true/false

  // Load wishlist state
  useEffect(() => {
    const loadWishlist = async () => {
      const newState = {};
      for (let laptop of laptopsData) {
        newState[laptop.id] = await isInWishlist(laptop.id);
      }
      setWishlist(newState);
    };
    loadWishlist();
  }, []);

  const toggleWishlist = async (laptop) => {
    if (wishlist[laptop.id]) {
      const data = await removeFromWishlist(laptop.id);
      if (data.success) {
        setWishlist(prev => ({ ...prev, [laptop.id]: false }));
      }
    } else {
      const data = await addToWishlist(laptop);
      if (data.success) {
        setWishlist(prev => ({ ...prev, [laptop.id]: true }));
      }
    }
  };

  const filteredLaptops = useMemo(() => {
    let filtered = laptopsData.filter(laptop => {
      const matchesSearch = laptop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           laptop.processor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || laptop.category === selectedCategory;
      const matchesBrand = selectedBrand === 'All' || laptop.brand === selectedBrand;
      const matchesPrice = laptop.price >= priceRange[0] && laptop.price <= priceRange[1];
      const matchesRam = laptop.ram >= minRam;

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice && matchesRam;
    });

    // Sort
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'score': return b.score - a.score;
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, selectedBrand, priceRange, minRam, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setPriceRange([0, 300000]);
    setMinRam(0);
  };

  const isInCompareList = (laptopId) => compareList.some(l => l.id === laptopId);

  const currentStyles = darkMode ? darkStyles : styles;

  return (
    <div style={currentStyles.container}>
      <div style={currentStyles.header}>
        <h1 style={currentStyles.title}>Browse Laptops</h1>
        <p style={currentStyles.subtitle}>Explore our comprehensive database of {laptopsData.length} laptops</p>
      </div>

      {/* Search and Controls */}
      <div style={currentStyles.controls}>
        <div style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search by name, processor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <button
          style={styles.filterButton}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filters
          {(selectedCategory !== 'All' || selectedBrand !== 'All' || minRam > 0) && (
            <span style={styles.filterBadge}>•</span>
          )}
        </button>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={styles.sortSelect}>
          <option value="score">Highest Score</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div style={styles.filterPanel}>
          <div style={styles.filterHeader}>
            <h3 style={styles.filterTitle}>Filters</h3>
            <button style={styles.resetButton} onClick={resetFilters}>
              Reset All
            </button>
          </div>

          <div style={styles.filterGrid}>
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={styles.filterSelect}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                style={styles.filterSelect}
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}</label>
              <div style={styles.rangeContainer}>
                <input
                  type="range"
                  min="0"
                  max="300000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  style={styles.rangeInput}
                />
              </div>
            </div>

            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Minimum RAM: {minRam}GB</label>
              <div style={styles.ramOptions}>
                {[0, 8, 16, 32].map(ram => (
                  <button
                    key={ram}
                    onClick={() => setMinRam(ram)}
                    style={{
                      ...styles.ramButton,
                      ...(minRam === ram ? styles.ramButtonActive : {})
                    }}
                  >
                    {ram === 0 ? 'Any' : `${ram}GB`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div style={styles.results}>
        <p style={styles.resultCount}>
          Showing {filteredLaptops.length} {filteredLaptops.length === 1 ? 'laptop' : 'laptops'}
        </p>

        <div style={styles.grid}>
          {filteredLaptops.map(laptop => (
            <div key={laptop.id} style={styles.card}>
              <div style={styles.imageContainer} onClick={() => navigate('detail', laptop.id)}>
                <img src={laptop.image} alt={laptop.name} style={styles.image} />
                <div style={styles.scoreBadge}>
                  <Star size={14} fill="#fbbf24" color="#fbbf24" />
                  {laptop.score}
                </div>
              </div>

              <div style={styles.content}>
                <div onClick={() => navigate('detail', laptop.id)} style={{cursor: 'pointer'}}>
                  <h3 style={styles.laptopName}>{laptop.name}</h3>
                  <p style={styles.brand}>{laptop.brand}</p>
                </div>

                <div style={styles.specs}>
                  <span style={styles.spec}>{laptop.processor}</span>
                  <span style={styles.spec}>{laptop.ram}GB RAM</span>
                  <span style={styles.spec}>{laptop.storage}GB SSD</span>
                </div>

                <div style={styles.footer}>
                  <span style={styles.price}>₹{laptop.price.toLocaleString()}</span>
                  
                  {/* Compare Button */}
                  <button
                    onClick={() => addToCompare(laptop)}
                    disabled={compareList.length >= 2 || isInCompareList(laptop.id)}
                    style={{
                      ...styles.compareButton,
                      ...(isInCompareList(laptop.id) ? styles.compareButtonActive : {}),
                      ...(compareList.length >= 2 && !isInCompareList(laptop.id) ? styles.compareButtonDisabled : {})
                    }}
                  >
                    {isInCompareList(laptop.id) ? (
                      <>
                        <Check size={16} />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus size={16} />
                        Compare
                      </>
                    )}
                  </button>

                  {/* Wishlist Heart */}
                  <button
                    onClick={() => toggleWishlist(laptop)}
                    style={{
                      ...styles.compareButton,
                      backgroundColor: wishlist[laptop.id] ? '#dcfce7' : '#fff',
                      color: wishlist[laptop.id] ? '#16a34a' : '#2563eb'
                    }}
                  >
                    {wishlist[laptop.id] ? <Heart size={16} fill="#16a34a" /> : <Heart size={16} />}
                    {wishlist[laptop.id] ? 'Wishlisted' : 'Add'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLaptops.length === 0 && (
          <div style={styles.noResults}>
            <p style={styles.noResultsText}>No laptops match your criteria</p>
            <button style={styles.resetFiltersButton} onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '40px 20px'
  },
  header: {
    marginBottom: '40px'
  },
  title: {
    fontSize: '36px',
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#6b7280'
  },
  controls: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    flexWrap: 'wrap'
  },
  searchContainer: {
    flex: '1',
    minWidth: '250px',
    position: 'relative'
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)'
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 48px',
    border: '1px solid #d1d5db',
    borderRadius: '10px',
    fontSize: '15px',
    fontFamily: 'inherit',
    outline: 'none'
  },
  filterButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    background: '#fff',
    border: '1px solid #d1d5db',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    fontFamily: 'inherit',
    position: 'relative'
  },
  filterBadge: {
    color: '#ef4444',
    fontSize: '20px',
    lineHeight: '1'
  },
  sortSelect: {
    padding: '12px 16px',
    border: '1px solid #d1d5db',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    fontFamily: 'inherit',
    background: '#fff'
  },
  filterPanel: {
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '32px'
  },
  filterHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  filterTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#1f2937'
  },
  resetButton: {
    padding: '8px 16px',
    background: 'transparent',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    fontFamily: 'inherit',
    color: '#6b7280'
  },
  filterGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px'
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  filterLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151'
  },
  filterSelect: {
    padding: '10px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    background: '#fff'
  },
  rangeContainer: {
    paddingTop: '8px'
  },
  rangeInput: {
    width: '100%',
    cursor: 'pointer'
  },
  ramOptions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  ramButton: {
    padding: '8px 16px',
    background: '#fff',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s'
  },
  ramButtonActive: {
    background: '#2563eb',
    color: '#fff',
    borderColor: '#2563eb'
  },
  results: {
    marginTop: '32px'
  },
  resultCount: {
    fontSize: '15px',
    color: '#6b7280',
    marginBottom: '20px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px'
  },
  card: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  imageContainer: {
    position: 'relative',
    paddingTop: '60%',
    background: '#f3f4f6',
    cursor: 'pointer',
    overflow: 'hidden'
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  scoreBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '14px',
    fontWeight: '700',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  content: {
    padding: '20px'
  },
  laptopName: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '4px'
  },
  brand: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '12px'
  },
  specs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '16px'
  },
  spec: {
    fontSize: '13px',
    color: '#4b5563',
    background: '#f3f4f6',
    padding: '4px 10px',
    borderRadius: '6px',
    display: 'inline-block'
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '16px',
    borderTop: '1px solid #e5e7eb'
  },
  price: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#2563eb'
  },
  compareButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    background: '#eff6ff',
    color: '#2563eb',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s'
  },
  compareButtonActive: {
    background: '#dcfce7',
    color: '#16a34a'
  },
  compareButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed'
  },
  noResults: {
    textAlign: 'center',
    padding: '60px 20px'
  },
  noResultsText: {
    fontSize: '18px',
    color: '#6b7280',
    marginBottom: '20px'
  },
  resetFiltersButton: {
    padding: '12px 24px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit'
  }
};

const darkStyles = {
  ...styles,
  title: {
    ...styles.title,
    color: '#e5e7eb'
  },
  subtitle: {
    ...styles.subtitle,
    color: '#9ca3af'
  }
};

export default Browse;