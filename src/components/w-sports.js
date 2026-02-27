import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/wsports/)
import s1 from '../assets/wsports/s1.webp';
import s2 from '../assets/wsports/s2.webp';
import s3 from '../assets/wsports/s3.webp';
import s4 from '../assets/wsports/s4.webp';
import s5 from '../assets/wsports/s5.webp';
import s6 from '../assets/wsports/s6.webp';
import s7 from '../assets/wsports/s7.webp';
import s8 from '../assets/wsports/s8.webp';
import s9 from '../assets/wsports/s9.webp';
import s10 from '../assets/wsports/s10.webp';
import s11 from '../assets/wsports/s11.webp';
import s12 from '../assets/wsports/s12.webp';
import s13 from '../assets/wsports/s13.webp';
import s14 from '../assets/wsports/s14.webp';
import s15 from '../assets/wsports/s15.webp';
import s16 from '../assets/wsports/s16.webp';
import s17 from '../assets/wsports/s17.webp';
import s18 from '../assets/wsports/s18.webp';
import s19 from '../assets/wsports/s19.webp';
import s20 from '../assets/wsports/s20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.1'; // Increment this version when initialWSportsData changes

const initialWSportsData = [
    { id: 1801, brand: 'Nike', name: 'Air Max Pulse', gender: "Women's", price: 4800.00, image: s1, rating: 4.7, reviewCount: 450, description: 'Nike Air Max Pulse combines iconic style with responsive cushioning for all-day comfort and performance.' },
    { id: 1802, brand: 'Reebok', name: 'Nano X3', gender: "Women's", price: 1500.00, image: s2, rating: 4.3, reviewCount: 320, description: 'Reebok Nano X3 offers versatile support for cross-training with enhanced stability and durability.' },
    { id: 1803, brand: 'Nike', name: 'React Infinity', gender: "Women's", price: 500.00, discount: '25% OFF', discountPrice: 4125.00, image: s3, rating: 4.5, reviewCount: 380, description: 'Nike React Infinity delivers a smooth, stable ride with responsive foam for runners.' },
    { id: 1804, brand: 'Puma', name: 'Velocity Nitro', gender: "Women's", price: 2600.00, image: s4, rating: 4.4, reviewCount: 290, description: 'Puma Velocity Nitro provides lightweight cushioning and energy return for dynamic runs.' },
    { id: 1805, brand: 'Sparx', name: 'Pulse Runner', gender: "Women's", price: 800.00, image: s5, rating: 3.8, reviewCount: 150, description: 'Sparx Pulse Runner offers affordable comfort and grip for casual runners and daily wear.' },
    { id: 1806, brand: 'AVANT', name: 'Zephyr Boot', gender: "Women's", price: 1600.00, image: s6, rating: 3.5, reviewCount: 80, description: 'AVANT Zephyr Boot blends style and functionality for urban adventures and light trails.' },
    { id: 1807, brand: 'adidas', name: 'Ultraboost Light', gender: "Women's", price: 2000.00, image: s7, rating: 4.8, reviewCount: 600, description: 'Adidas Ultraboost Light delivers superior energy return and a lightweight feel for runners.' },
    { id: 1808, brand: 'ASIAN', name: 'Cosmo Run', gender: "Women's", price: 700.00, discount: '30% OFF', discountPrice: 1490.00, image: s8, rating: 3.9, reviewCount: 200, description: 'ASIAN Cosmo Run offers budget-friendly cushioning and traction for everyday running.' },
    { id: 1809, brand: 'Bacca Bucci', name: 'Elite Kayano', gender: "Women's", price: 1900.00, image: s9, rating: 3.7, reviewCount: 120, description: 'Bacca Bucci Elite Kayano provides stability and comfort for long-distance runners.' },
    { id: 1810, brand: 'Nike', name: 'Pegasus 40', gender: "Women's", price: 4700.00, image: s10, rating: 4.6, reviewCount: 500, description: 'Nike Pegasus 40 combines versatility and cushioning for a reliable running experience.' },
    { id: 1811, brand: 'Campus', name: 'Phantom Pro', gender: "Women's", price: 650.00, discount: '25% OFF', discountPrice: 1487.50, image: s11, rating: 3.6, reviewCount: 180, description: 'Campus Phantom Pro offers affordable performance for gym workouts and casual runs.' },
    { id: 1812, brand: 'Sparx', name: 'Speed Razor', gender: "Women's", price: 850.00, image: s12, rating: 3.5, reviewCount: 140, description: 'Sparx Speed Razor is lightweight and breathable, ideal for short sprints and casual wear.' },
    { id: 1813, brand: 'Puma', name: 'Deviate Nitro', gender: "Women's", price: 1400.00, image: s13, rating: 4.3, reviewCount: 270, description: 'Puma Deviate Nitro features carbon-fiber propulsion for explosive speed and efficiency.' },
    { id: 1814, brand: 'Boldfit', name: 'Trailblazer', gender: "Women's", price: 2000.00, image: s14, rating: 3.8, reviewCount: 90, description: 'Boldfit Trailblazer offers rugged grip and durability for trail running and hiking.' },
    { id: 1815, brand: 'adidas', name: 'Terrex Speed', gender: "Women's", price: 300.00, discount: '25% OFF', discountPrice: 1975.00, image: s15, rating: 4.5, reviewCount: 350, description: 'Adidas Terrex Speed provides aggressive traction and lightweight design for trail runners.' },
    { id: 1816, brand: 'ASIAN', name: 'Urban Trek', gender: "Women's", price: 550.00, image: s16, rating: 3.4, reviewCount: 160, description: 'ASIAN Urban Trek combines style and comfort for daily wear and light exercise.' },
    { id: 1817, brand: 'Reebok', name: 'Floatride Run', gender: "Women's", price: 1100.00, image: s17, rating: 4.2, reviewCount: 300, description: 'Reebok Floatride Run offers responsive cushioning for smooth, energetic runs.' },
    { id: 1818, brand: 'JQR', name: 'Speed Pulse', gender: "Women's", price: 1800.00, image: s18, rating: 3.6, reviewCount: 100, description: 'JQR Speed Pulse delivers lightweight performance for casual runners and gym-goers.' },
    { id: 1819, brand: 'Skechers', name: 'Go Run Max', gender: "Women's", price: 2200.00, image: s19, rating: 4.1, reviewCount: 250, description: 'Skechers Go Run Max provides plush cushioning and a natural fit for comfortable runs.' },
    { id: 1820, brand: 'Bacca Bucci', name: 'Nitro Boost', gender: "Women's", price: 1950.00, image: s20, rating: 3.5, reviewCount: 110, description: 'Bacca Bucci Nitro Boost offers dynamic cushioning for versatile workouts and daily wear.' },
];

const WSportsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedWSport, setSelectedWSport] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [wsports, setWSports] = useState(() => {
    try {
      const savedWSports = localStorage.getItem('wsports');
      const savedVersion = localStorage.getItem('wsportsVersion');
      console.log('WSportsPage: Raw localStorage data:', savedWSports);
      console.log('WSportsPage: Saved version:', savedVersion);
      if (savedWSports && savedVersion === INITIAL_DATA_VERSION) {
        const parsedWSports = JSON.parse(savedWSports);
        console.log('WSportsPage: Parsed localStorage data:', parsedWSports);
        if (!Array.isArray(parsedWSports) || parsedWSports.length === 0) {
          console.log('WSportsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('wsports');
          localStorage.removeItem('wsportsVersion');
          return initialWSportsData;
        }
        const validWSports = parsedWSports.filter(wsport =>
          initialWSportsData.some(initial => initial.id === wsport.id)
        );
        console.log('WSportsPage: Valid wsports after filtering:', validWSports);
        if (validWSports.length === 0) {
          console.log('WSportsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('wsports');
          localStorage.removeItem('wsportsVersion');
          return initialWSportsData;
        }
        console.log('WSportsPage: Loaded from localStorage:', validWSports);
        return validWSports.map(wsport => ({
          ...wsport,
          discountPrice: wsport.discount ? wsport.price * (1 - parseFloat(wsport.discount) / 100) : wsport.discountPrice,
        }));
      }
      console.log('WSportsPage: Using initial data or version mismatch:', initialWSportsData);
      localStorage.setItem('wsportsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialWSportsData;
    } catch (error) {
      console.error('WSportsPage: Error loading localStorage:', error);
      localStorage.removeItem('wsports');
      localStorage.removeItem('wsportsVersion');
      return initialWSportsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('wsports', JSON.stringify(wsports));
      localStorage.setItem('wsportsVersion', INITIAL_DATA_VERSION);
      console.log('WSportsPage: Saved to localStorage:', wsports);
    } catch (error) {
      console.error('WSportsPage: Error saving to localStorage:', error);
    }
  }, [wsports]);

  const handleCardClick = (wsport) => {
    setSelectedWSport(wsport);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (wsport) => {
    const price = wsport.discountPrice || wsport.price;
    addToCart({
      id: wsport.id,
      name: `${wsport.brand} - ${wsport.name}`,
      price,
      image: wsport.image,
      quantity: selectedWSport ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedWSport(null);
  };

  const handleStarClick = (wsportId, rating) => {
    setTempRating((prev) => ({ ...prev, [wsportId]: rating }));
  };

  const handleRateWSport = (wsportId) => {
    const rating = tempRating[wsportId] || 0;
    if (rating === 0) return;

    setWSports((prevWSports) => {
      const updatedWSports = prevWSports.map((wsport) => {
        if (wsport.id === wsportId) {
          const newReviewCount = (wsport.reviewCount || 0) + 1;
          const currentRating = wsport.rating || 0;
          const newRating = ((currentRating * (wsport.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating wsport ID ${wsportId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...wsport,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return wsport;
      });
      return updatedWSports;
    });

    setHasRated((prev) => ({ ...prev, [wsportId]: true }));
    setTempRating((prev) => ({ ...prev, [wsportId]: 0 }));
  };

  const renderStars = (rating, onRate = null, wsportId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(wsportId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedWSport) {
    const price = selectedWSport.discountPrice || selectedWSport.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedWSport.image}
              alt={selectedWSport.name}
              onError={(e) => {
                console.error('WSportsPage: Image failed to load:', selectedWSport.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedWSport.brand}</h2>
            <h3>{selectedWSport.name}</h3>
            <p className="gender">{selectedWSport.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedWSport.discountPrice && (
                <span className="original-price">
                  ₹{selectedWSport.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedWSport.rating ? (
                <>
                  {renderStars(selectedWSport.rating)} ({selectedWSport.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedWSport.description}</p>
            <div className="size-selection">
              <label>Size</label>
              {[5, 6, 7, 8, 9, 10, 11].map((size) => (
                <button
                  key={size}
                  className={`size-button ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <div className="quantity-add">
              <label>Quantity</label>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedWSport)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedWSport.id] || 0, handleStarClick, selectedWSport.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateWSport(selectedWSport.id)}
                  disabled={!tempRating[selectedWSport.id]}
                >
                  Submit
                </button>
                {hasRated[selectedWSport.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (wsports.length === 0) {
    return (
      <div className="pages-page">
        <h1>WSports</h1>
        <p>No wsports available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Women's</h1>
      <div className="pages-grid">
        {wsports.map((wsport) => {
          const price = wsport.discountPrice || wsport.price;
          return (
            <div className="pages-card" key={wsport.id} onClick={() => handleCardClick(wsport)}>
              <div className="image-container">
                <img
                  src={wsport.image}
                  alt={wsport.name}
                  onError={(e) => {
                    console.error('WSportsPage: Image failed to load:', wsport.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{wsport.brand}</div>
                <div className="gender">{wsport.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {wsport.discountPrice && (
                    <span className="discount">₹{wsport.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {wsport.rating ? (
                    <span className="rating-numeric">
                      ★ {wsport.rating}/5 ({wsport.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(wsport);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WSportsPage;