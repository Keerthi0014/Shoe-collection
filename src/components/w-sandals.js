import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/w-sandals/)
import s1 from '../assets/w-sandals/s1.webp';
import s2 from '../assets/w-sandals/s2.webp';
import s3 from '../assets/w-sandals/s3.webp';
import s4 from '../assets/w-sandals/s4.webp';
import s5 from '../assets/w-sandals/s5.webp';
import s6 from '../assets/w-sandals/s6.webp';
import s7 from '../assets/w-sandals/s7.webp';
import s8 from '../assets/w-sandals/s8.webp';
import s9 from '../assets/w-sandals/s9.webp';
import s10 from '../assets/w-sandals/s10.webp';
import s11 from '../assets/w-sandals/s11.webp';
import s12 from '../assets/w-sandals/s12.webp';
import s13 from '../assets/w-sandals/s13.webp';
import s14 from '../assets/w-sandals/s14.webp';
import s15 from '../assets/w-sandals/s15.webp';
import s16 from '../assets/w-sandals/s16.webp';
import s17 from '../assets/w-sandals/s17.webp';
import s18 from '../assets/w-sandals/s18.webp';
import s19 from '../assets/w-sandals/s19.webp';
import s20 from '../assets/w-sandals/s20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.2'; // Incremented due to data changes

const initialWSandalsData = [

         { id: 1401, brand: 'Skechers', name: 'Relaxed Fit Sandal', gender: "Women's", price: 1799.00, image: s1, rating: 4.7, reviewCount: 5, description: 'Skechers Relaxed Fit sandal with memory foam for ultimate comfort.' },
         { id: 1402, brand: 'Max', name: 'Fashion Strappy Sandal', gender: "Women's", price: 2200.00, image: s2, rating: 4.4, reviewCount: 220, description: 'Max fashion strappy sandal for a stylish and trendy look.' },
         { id: 1403, brand: 'Yoho', name: 'Comfort Casual Sandal', gender: "Women's", price: 199.00, discount: '20% OFF', discountPrice: 799.20, image: s3, rating: 4.2, reviewCount: 130, description: 'Yoho comfort casual sandal perfect for everyday wear.' },
         { id: 1404, brand: 'Vendoz', name: 'Elegant Slip-On Sandal', gender: "Women's", price: 1799.95, image: s4, rating: 5.0, reviewCount: 380, description: 'Vendoz elegant slip-on sandal with a sophisticated design.' },
         { id: 1405, brand: 'WALKAROO', name: 'Vintage Buckle Sandal', gender: "Women's", price: 1750.95, image: s5, rating: 2.1, reviewCount: 385, description: 'WALKAROO vintage buckle sandal with a classic and cushioned feel.' },
         { id: 1406, brand: 'Bata', name: 'Durable Outdoor Sandal', gender: "Women's", price: 1400.00, image: s6, rating: 4.8, reviewCount: 520, description: 'Bata durable outdoor sandal designed for long-lasting comfort.' },
         { id: 1407, brand: 'Shoetopia', name: 'Lightweight Sport Sandal', gender: "Women's", price: 2050.00, image: s7, rating: 4.9, reviewCount: 630, description: 'Shoetopia lightweight sport sandal ideal for active lifestyles.' },
         { id: 1408, brand: 'Carlton London', name: 'Arch Fit Slide Sandal', gender: "Women's", price: 260.00, discount: '25% OFF', discountPrice: 945.00, image: s8, rating: 4.7, reviewCount: 440, description: 'Skechers Arch Fit slide sandal providing excellent support.' },
         { id: 1409, brand: 'Skechers', name: 'Stylish Platform Sandal', gender: "Women's", price: 900.00, image: s9, rating: 4.6, reviewCount: 415, description: 'Marc Loire stylish platform sandal for a fashionable lift.' },
         { id: 1410, brand: 'Shoetopia', name: 'Water-Friendly Sandal', gender: "Women's", price: 1000.00, image: s10, rating: 4.3, reviewCount: 295, description: 'Shoetopia water-friendly sandal perfect for beach or pool.' },
         { id: 1411, brand: 'IKAGI', name: 'Bohemian T-Strap Sandal', gender: "Women's", price: 700.00, discount: '30% OFF', discountPrice: 1490.00, image: s11, rating: 4.5, reviewCount: 205, description: 'IKAGI bohemian T-strap sandal with intricate detailing.' },
         { id: 1412, brand: 'Campus', name: 'Trendy Casual Flip-Flop', gender: "Women's", price: 1100.00, image: s12, rating: 3.4, reviewCount: 180, description: 'Campus trendy casual flip-flop for relaxed outings.' },
         { id: 1413, brand: 'Bata', name: 'Orthopedic Comfort Sandal', gender: "Women's", price: 1200.00, image: s13, rating: 4.2, reviewCount: 155, description: 'Bata orthopedic comfort sandal designed for foot support.' },
         { id: 1414, brand: 'Hush Puppies', name: 'Leather Adjustable Sandal', gender: "Women's", price: 2250.00, image: s14, rating: 4.7, reviewCount: 100, description: 'Hush Puppies leather adjustable sandal for a custom fit.' },
         { id: 1415, brand: 'Marc Loire', name: 'Wedge Heel Sandal', gender: "Women's", price: 950.00, image: s15, rating: 4.8, reviewCount: 295, description: 'Marc Loire wedge heel sandal for added height and style.' },
         { id: 1416, brand: 'addidas', name: 'Performance Slide', gender: "Women's", price: 600.00, image: s16, rating: 3.0, reviewCount: 350, description: 'Addidas performance slide for post-workout comfort.' },
         { id: 1417, brand: 'Carlton London Sports', name: 'Active Lifestyle Sandal', gender: "Women's", price: 1850.00, image: s17, rating: 5.0, reviewCount: 490, description: 'Carlton London Sports active lifestyle sandal for all your adventures.' },
         { id: 1418, brand: 'Padchin', name: 'Braided Strap Sandal', gender: "Women's", price: 1270.00, image: s18, rating: 4.8, reviewCount: 325, description: 'Padchin braided strap sandal with a unique and stylish design.' },
         { id: 1419, brand: 'Campus', name: 'Funky Graphic Sandal', gender: "Women's", price: 1700.00, image: s19, rating: 4.7, reviewCount: 235, description: 'Campus funky graphic sandal to express your personality.' },
         { id: 1420, brand: 'Shoetopia', name: 'Metallic Finish Sandal', gender: "Women's", price: 1500.00, image: s20, rating: 1.7, reviewCount: 185, description: 'Shoetopia metallic finish sandal for a glamorous touch.' }
];

const WSandalsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedWSandal, setSelectedWSandal] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [wSandals, setWSandals] = useState(() => {
    try {
      const savedWSandals = localStorage.getItem('wSandals');
      const savedVersion = localStorage.getItem('wSandalsVersion');
      console.log('WSandalsPage: Raw localStorage data:', savedWSandals);
      console.log('WSandalsPage: Saved version:', savedVersion);
      if (savedWSandals && savedVersion === INITIAL_DATA_VERSION) {
        const parsedWSandals = JSON.parse(savedWSandals);
        console.log('WSandalsPage: Parsed localStorage data:', parsedWSandals);
        if (!Array.isArray(parsedWSandals) || parsedWSandals.length === 0) {
          console.log('WSandalsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('wSandals');
          localStorage.removeItem('wSandalsVersion');
          return initialWSandalsData;
        }
        const validWSandals = parsedWSandals.filter(wSandal =>
          initialWSandalsData.some(initial => initial.id === wSandal.id)
        );
        console.log('WSandalsPage: Valid w-sandals after filtering:', validWSandals);
        if (validWSandals.length === 0) {
          console.log('WSandalsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('wSandals');
          localStorage.removeItem('wSandalsVersion');
          return initialWSandalsData;
        }
        console.log('WSandalsPage: Loaded from localStorage:', validWSandals);
        return validWSandals.map(wSandal => ({
          ...wSandal,
          discountPrice: wSandal.discount ? wSandal.price * (1 - parseFloat(wSandal.discount) / 100) : wSandal.discountPrice,
        }));
      }
      console.log('WSandalsPage: Using initial data or version mismatch:', initialWSandalsData);
      localStorage.setItem('wSandalsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialWSandalsData;
    } catch (error) {
      console.error('WSandalsPage: Error loading localStorage:', error);
      localStorage.removeItem('wSandals');
      localStorage.removeItem('wSandalsVersion');
      return initialWSandalsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save w-sandals to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('wSandals', JSON.stringify(wSandals));
      localStorage.setItem('wSandalsVersion', INITIAL_DATA_VERSION);
      console.log('WSandalsPage: Saved to localStorage:', wSandals);
    } catch (error) {
      console.error('WSandalsPage: Error saving to localStorage:', error);
    }
  }, [wSandals]);

  const handleCardClick = (wSandal) => {
    setSelectedWSandal(wSandal);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (wSandal) => {
    const price = wSandal.discountPrice || wSandal.price;
    addToCart({
      id: wSandal.id,
      name: `${wSandal.brand} - ${wSandal.name}`,
      price,
      image: wSandal.image,
      quantity: selectedWSandal ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedWSandal(null);
  };

  const handleStarClick = (wSandalId, rating) => {
    setTempRating((prev) => ({ ...prev, [wSandalId]: rating }));
  };

  const handleRateWSandal = (wSandalId) => {
    const rating = tempRating[wSandalId] || 0;
    if (rating === 0) return;

    setWSandals((prevWSandals) => {
      const updatedWSandals = prevWSandals.map((wSandal) => {
        if (wSandal.id === wSandalId) {
          const newReviewCount = (wSandal.reviewCount || 0) + 1;
          const currentRating = wSandal.rating || 0;
          const newRating = ((currentRating * (wSandal.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...wSandal,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return wSandal;
      });
      return updatedWSandals;
    });

    setHasRated((prev) => ({ ...prev, [wSandalId]: true }));
    setTempRating((prev) => ({ ...prev, [wSandalId]: 0 }));
  };

  const renderStars = (rating, onRate = null, wSandalId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(wSandalId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedWSandal) {
    const price = selectedWSandal.discountPrice || selectedWSandal.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedWSandal.image}
              alt={selectedWSandal.name}
              onError={(e) => {
                console.error('WSandalsPage: Image failed to load:', selectedWSandal.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedWSandal.brand}</h2>
            <h3>{selectedWSandal.name}</h3>
            <p className="gender">{selectedWSandal.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedWSandal.discountPrice && (
                <span className="original-price">
                  ₹{selectedWSandal.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedWSandal.rating ? (
                <>
                  {renderStars(selectedWSandal.rating)} ({selectedWSandal.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedWSandal.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedWSandal)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedWSandal.id] || 0, handleStarClick, selectedWSandal.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateWSandal(selectedWSandal.id)}
                  disabled={!tempRating[selectedWSandal.id]}
                >
                  Submit
                </button>
                {hasRated[selectedWSandal.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no w-sandals are available
  if (wSandals.length === 0) {
    return (
      <div className="pages-page">
        <h1>W-Sandals</h1>
        <p>No w-sandals available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Sandals</h1>
      <div className="pages-grid">
        {wSandals.map((wSandal) => {
          const price = wSandal.discountPrice || wSandal.price;
          return (
            <div className="pages-card" key={wSandal.id} onClick={() => handleCardClick(wSandal)}>
              <div className="image-container">
                <img
                  src={wSandal.image}
                  alt={wSandal.name}
                  onError={(e) => {
                    console.error('WSandalsPage: Image failed to load:', wSandal.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{wSandal.brand}</div>
                <div className="gender">{wSandal.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {wSandal.discountPrice && (
                    <span className="discount">₹{wSandal.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {wSandal.rating ? (
                    <span className="rating-numeric">
                      ★ {wSandal.rating}/5 ({wSandal.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(wSandal);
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

export default WSandalsPage;