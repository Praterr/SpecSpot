// src/App.jsx - WITH BUDGET FEATURE AND DARK MODE
import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Compare from './pages/Compare';
import LaptopDetail from './pages/LaptopDetail';
import Rankings from './pages/Rankings';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BudgetModal from './components/BudgetModal';
import Wishlist from './pages/Wishlist';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLaptopId, setSelectedLaptopId] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [userBudget, setUserBudget] = useState(0); // 0 means no budget set
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Dark mode state

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const navigate = (page, laptopId = null) => {
    setCurrentPage(page);
    if (laptopId) setSelectedLaptopId(laptopId);
    window.scrollTo(0, 0);
  };

  const addToCompare = (laptop) => {
    if (compareList.length < 2 && !compareList.find(l => l.id === laptop.id)) {
      setCompareList([...compareList, laptop]);
    }
  };

  const removeFromCompare = (laptopId) => {
    setCompareList(compareList.filter(l => l.id !== laptopId));
  };

  const handleSetBudget = (budget) => {
    setUserBudget(budget);
    setShowBudgetModal(false);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home 
          navigate={navigate} 
          userBudget={userBudget}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />;
      case 'browse':
        return <Browse 
          navigate={navigate} 
          addToCompare={addToCompare} 
          compareList={compareList} 
          userBudget={userBudget}
          darkMode={darkMode}
        />;
      case 'compare':
        return <Compare 
          compareList={compareList} 
          removeFromCompare={removeFromCompare} 
          navigate={navigate}
          userBudget={userBudget}
          darkMode={darkMode}
        />;
      case 'detail':
        return <LaptopDetail 
          laptopId={selectedLaptopId} 
          navigate={navigate}
          userBudget={userBudget}
          darkMode={darkMode}
        />;
      case 'rankings':
        return <Rankings 
          navigate={navigate}
          userBudget={userBudget}
          darkMode={darkMode}
        />;
      case 'wishlist':
        return <Wishlist
          navigate={navigate} 
          userBudget={userBudget} 
          darkMode={darkMode} />;
  
      default:
        return <Home 
          navigate={navigate} 
          userBudget={userBudget}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />;
    }
  };

  return (
    <div className="App">
      <Navbar 
        navigate={navigate} 
        currentPage={currentPage} 
        compareCount={compareList.length}
        userBudget={userBudget}
        onSetBudget={() => setShowBudgetModal(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      {renderPage()}
      <Footer darkMode={darkMode} />
      
      {showBudgetModal && (
        <BudgetModal
          currentBudget={userBudget}
          onSetBudget={handleSetBudget}
          onClose={() => setShowBudgetModal(false)}
        />
      )}
    </div>
  );
}

export default App;