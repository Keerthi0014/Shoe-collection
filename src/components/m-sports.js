import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/msports/)
import s1 from '../assets/msports/s1.webp';
import s2 from '../assets/msports/s2.webp';
import s3 from '../assets/msports/s3.webp';
import s4 from '../assets/msports/s4.webp';
import s5 from '../assets/msports/s5.webp';
import s6 from '../assets/msports/s6.webp';
import s7 from '../assets/msports/s7.webp';
import s8 from '../assets/msports/s8.webp';
import s9 from '../assets/msports/s9.webp';
import s10 from '../assets/msports/s10.webp';
import s11 from '../assets/msports/s11.webp';
import s12 from '../assets/msports/s12.webp';
import s13 from '../assets/msports/s13.webp';
import s14 from '../assets/msports/s14.webp';
import s15 from '../assets/msports/s15.webp';
import s16 from '../assets/msports/s16.webp';
import s17 from '../assets/msports/s17.webp';
import s18 from '../assets/msports/s18.webp';
import s19 from '../assets/msports/s19.webp';
import s20 from '../assets/msports/s20.webp';
// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.5'; // Increment this version when initialMSportsData changes

const initialMSportsData = [
    { id: 1701, brand: 'Nike', name: 'Air Max Pulse', gender: "Men's", price: 4800.00, image: s1, rating: 4.7, reviewCount: 450, description: 'Nike Air Max Pulse combines iconic style with responsive cushioning for all-day comfort and performance.' },
    { id: 1702, brand: 'Reebok', name: 'Nano X3', gender: "Men's", price: 1500.00, image: s2, rating: 4.3, reviewCount: 320, description: 'Reebok Nano X3 offers versatile support for cross-training with enhanced stability and durability.' },
    { id: 1703, brand: 'Nike', name: 'React Infinity', gender: "Men's", price: 400.00, discount: '25% OFF', discountPrice: 4125.00, image: s3, rating: 4.5, reviewCount: 380, description: 'Nike React Infinity delivers a smooth, stable ride with responsive foam for runners.' },
    { id: 1704, brand: 'Puma', name: 'Velocity Nitro', gender: "Men's", price: 2600.00, image: s4, rating: 4.4, reviewCount: 290, description: 'Puma Velocity Nitro provides lightweight cushioning and energy return for dynamic runs.' },
    { id: 1705, brand: 'Sparx', name: 'Pulse Runner', gender: "Men's", price: 800.00, image: s5, rating: 3.8, reviewCount: 150, description: 'Sparx Pulse Runner offers affordable comfort and grip for casual runners and daily wear.' },
    { id: 1706, brand: 'AVANT', name: 'Zephyr Boot', gender: "Men's", price: 1600.00, image: s6, rating: 3.5, reviewCount: 80, description: 'AVANT Zephyr Boot blends style and functionality for urban adventures and light trails.' },
    { id: 1707, brand: 'adidas', name: 'Ultraboost Light', gender: "Men's", price: 2000.00, image: s7, rating: 4.8, reviewCount: 600, description: 'Adidas Ultraboost Light delivers superior energy return and a lightweight feel for runners.' },
    { id: 1708, brand: 'ASIAN', name: 'Cosmo Run', gender: "Men's", price: 700.00, discount: '30% OFF', discountPrice: 1790.00, image: s8, rating: 3.9, reviewCount: 200, description: 'ASIAN Cosmo Run offers budget-friendly cushioning and traction for everyday running.' },
    { id: 1709, brand: 'Bacca Bucci', name: 'Elite Kayano', gender: "Men's", price:1900.00, image: s9, rating: 3.7, reviewCount: 120, description: 'Bacca Bucci Elite Kayano provides stability and comfort for long-distance runners.' },
    { id: 1710, brand: 'Nike', name: 'Pegasus 40', gender: "Men's", price: 4700.00, image: s10, rating: 4.6, reviewCount: 500, description: 'Nike Pegasus 40 combines versatility and cushioning for a reliable running experience.' },
    { id: 1711, brand: 'Campus', name: 'Phantom Pro', gender: "Men's", price: 650.00, discount: '25% OFF', discountPrice: 1487.50, image: s11, rating: 3.6, reviewCount: 180, description: 'Campus Phantom Pro offers affordable performance for gym workouts and casual runs.' },
    { id: 1712, brand: 'Sparx', name: 'Speed Razor', gender: "Men's", price: 850.00, image: s12, rating: 3.5, reviewCount: 140, description: 'Sparx Speed Razor is lightweight and breathable, ideal for short sprints and casual wear.' },
    { id: 1713, brand: 'Puma', name: 'Deviate Nitro', gender: "Men's", price: 1400.00, image: s13, rating: 4.3, reviewCount: 270, description: 'Puma Deviate Nitro features carbon-fiber propulsion for explosive speed and efficiency.' },
    { id: 1714, brand: 'Boldfit', name: 'Trailblazer', gender: "Men's", price: 2000.00, image: s14, rating: 3.8, reviewCount: 90, description: 'Boldfit Trailblazer offers rugged grip and durability for trail running and hiking.' },
    { id: 1715, brand: 'adidas', name: 'Terrex Speed', gender: "Men's", price: 300.00, discount: '25% OFF', discountPrice: 1975.00, image: s15, rating: 4.5, reviewCount: 350, description: 'Adidas Terrex Speed provides aggressive traction and lightweight design for trail runners.' },
    { id: 1716, brand: 'ASIAN', name: 'Urban Trek', gender: "Men's", price: 550.00, image: s16, rating: 3.4, reviewCount: 160, description: 'ASIAN Urban Trek combines style and comfort for daily wear and light exercise.' },
    { id: 1717, brand: 'Reebok', name: 'Floatride Run', gender: "Men's", price: 1100.00, image: s17, rating: 4.2, reviewCount: 300, description: 'Reebok Floatride Run offers responsive cushioning for smooth, energetic runs.' },
    { id: 1718, brand: 'JQR', name: 'Speed Pulse', gender: "Men's", price: 800.00, image: s18, rating: 3.6, reviewCount: 100, description: 'JQR Speed Pulse delivers lightweight performance for casual runners and gym-goers.' },
    { id: 1719, brand: 'Skechers', name: 'Go Run Max', gender: "Men's", price: 2200.00, image: s19, rating: 4.1, reviewCount: 250, description: 'Skechers Go Run Max provides plush cushioning and a natural fit for comfortable runs.' },
    { id: 1720, brand: 'Bacca Bucci', name: 'Nitro Boost', gender: "Men's", price: 1950.00, image: s20, rating: 3.5, reviewCount: 110, description: 'Bacca Bucci Nitro Boost offers dynamic cushioning for versatile workouts and daily wear.' },
];

const MSportsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedMSport, setSelectedMSport] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [msports, setMSports] = useState(() => {
    try {
      const savedMSports = localStorage.getItem('msports');
      const savedVersion = localStorage.getItem('msportsVersion');
      console.log('MSportsPage: Raw localStorage data:', savedMSports);
      console.log('MSportsPage: Saved version:', savedVersion);
      if (savedMSports && savedVersion === INITIAL_DATA_VERSION) {
        const parsedMSports = JSON.parse(savedMSports);
        console.log('MSportsPage: Parsed localStorage data:', parsedMSports);
        if (!Array.isArray(parsedMSports) || parsedMSports.length === 0) {
          console.log('MSportsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('msports');
          localStorage.removeItem('msportsVersion');
          return initialMSportsData;
        }
        const validMSports = parsedMSports.filter(msport =>
          initialMSportsData.some(initial => initial.id === msport.id)
        );
        console.log('MSportsPage: Valid msports after filtering:', validMSports);
        if (validMSports.length === 0) {
          console.log('MSportsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('msports');
          localStorage.removeItem('msportsVersion');
          return initialMSportsData;
        }
        console.log('MSportsPage: Loaded from localStorage:', validMSports);
        return validMSports.map(msport => ({
          ...msport,
          discountPrice: msport.discount ? msport.price * (1 - parseFloat(msport.discount) / 100) : msport.discountPrice,
        }));
      }
      console.log('MSportsPage: Using initial data or version mismatch:', initialMSportsData);
      localStorage.setItem('msportsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialMSportsData;
    } catch (error) {
      console.error('MSportsPage: Error loading localStorage:', error);
      localStorage.removeItem('msports');
      localStorage.removeItem('msportsVersion');
      return initialMSportsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('msports', JSON.stringify(msports));
      localStorage.setItem('msportsVersion', INITIAL_DATA_VERSION);
      console.log('MSportsPage: Saved to localStorage:', msports);
    } catch (error) {
      console.error('MSportsPage: Error saving to localStorage:', error);
    }
  }, [msports]);

  const handleCardClick = (msport) => {
    setSelectedMSport(msport);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (msport) => {
    const price = msport.discountPrice || msport.price;
    addToCart({
      id: msport.id,
      name: `${msport.brand} - ${msport.name}`,
      price,
      image: msport.image,
      quantity: selectedMSport ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedMSport(null);
  };

  const handleStarClick = (msportId, rating) => {
    setTempRating((prev) => ({ ...prev, [msportId]: rating }));
  };

  const handleRateMSport = (msportId) => {
    const rating = tempRating[msportId] || 0;
    if (rating === 0) return;

    setMSports((prevMSports) => {
      const updatedMSports = prevMSports.map((msport) => {
        if (msport.id === msportId) {
          const newReviewCount = (msport.reviewCount || 0) + 1;
          const currentRating = msport.rating || 0;
          const newRating = ((currentRating * (msport.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating msport ID ${msportId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...msport,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return msport;
      });
      return updatedMSports;
    });

    setHasRated((prev) => ({ ...prev, [msportId]: true }));
    setTempRating((prev) => ({ ...prev, [msportId]: 0 }));
  };

  const renderStars = (rating, onRate = null, msportId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(msportId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedMSport) {
    const price = selectedMSport.discountPrice || selectedMSport.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedMSport.image}
              alt={selectedMSport.name}
              onError={(e) => {
                console.error('MSportsPage: Image failed to load:', selectedMSport.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedMSport.brand}</h2>
            <h3>{selectedMSport.name}</h3>
            <p className="gender">{selectedMSport.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedMSport.discountPrice && (
                <span className="original-price">
                  ₹{selectedMSport.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedMSport.rating ? (
                <>
                  {renderStars(selectedMSport.rating)} ({selectedMSport.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedMSport.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedMSport)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedMSport.id] || 0, handleStarClick, selectedMSport.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateMSport(selectedMSport.id)}
                  disabled={!tempRating[selectedMSport.id]}
                >
                  Submit
                </button>
                {hasRated[selectedMSport.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (msports.length === 0) {
    return (
      <div className="pages-page">
        <h1>MSports</h1>
        <p>No msports available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>men's</h1>
      <div className="pages-grid">
        {msports.map((msport) => {
          const price = msport.discountPrice || msport.price;
          return (
            <div className="pages-card" key={msport.id} onClick={() => handleCardClick(msport)}>
              <div className="image-container">
                <img
                  src={msport.image}
                  alt={msport.name}
                  onError={(e) => {
                    console.error('MSportsPage: Image failed to load:', msport.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{msport.brand}</div>
                <div className="gender">{msport.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {msport.discountPrice && (
                    <span className="discount">₹{msport.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {msport.rating ? (
                    <span className="rating-numeric">
                      ★ {msport.rating}/5 ({msport.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(msport);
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

export default MSportsPage;