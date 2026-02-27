import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/w-sandals/)
import s1 from '../assets/m-sandals/s1.webp';
import s2 from '../assets/m-sandals/s2.webp';
import s3 from '../assets/m-sandals/s3.webp';
import s4 from '../assets/m-sandals/s4.webp';
import s5 from '../assets/m-sandals/s5.webp';
import s6 from '../assets/m-sandals/s6.webp';
import s7 from '../assets/m-sandals/s7.webp';
import s8 from '../assets/m-sandals/s8.webp';
import s9 from '../assets/m-sandals/s9.webp';
import s10 from '../assets/m-sandals/s10.webp';
import s11 from '../assets/m-sandals/s11.webp';
import s12 from '../assets/m-sandals/s12.webp';
import s13 from '../assets/m-sandals/s13.webp';
import s14 from '../assets/m-sandals/s14.webp';
import s15 from '../assets/m-sandals/s15.webp';
import s16 from '../assets/m-sandals/s16.webp';
import s17 from '../assets/m-sandals/s17.webp';
import s18 from '../assets/m-sandals/s18.webp';
import s19 from '../assets/m-sandals/s19.webp';
import s20 from '../assets/m-sandals/s20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.3'; // Incremented due to data changes

const initialMSandalsData = [
     { id: 1501, brand: 'Sparx', name: 'Comfort Slide', gender: "Men's", price: 799.00, image: s1, rating: 4.5, reviewCount: 15, description: 'Sparx comfort slide with a cushioned footbed for everyday relaxation.' },
     { id: 1502, brand: 'Spark', name: 'Casual Thong Sandal', gender: "Men's", price: 599.00, image: s2, rating: 4.1, reviewCount: 85, description: 'Spark casual thong sandal with durable straps for daily use.' },
     { id: 1503, brand: 'Woodland', name: 'Leather Outdoor Sandal', gender: "Men's", price: 199.00, discount: '15% OFF', discountPrice: 1614.15, image: s3, rating: 4.7, reviewCount: 112, description: 'Woodland rugged leather outdoor sandal designed for adventure.' },
     { id: 1504, brand: 'MARDI GRAS', name: 'Stylish Flip-Flop', gender: "Men's", price: 499.95, image: s4, rating: 4.2, reviewCount: 25, description: 'MARDI GRAS stylish flip-flop with a trendy design for casual outings.' },
     { id: 1505, brand: 'Campus', name: 'Sporty Strap Sandal', gender: "Men's", price: 649.95, image: s5, rating: 3.9, reviewCount: 178, description: 'Campus sporty strap sandal with adjustable closures for a secure fit.' },
     { id: 1506, brand: 'Bata', name: 'Classic Fisherman Sandal', gender: "Men's", price: 1199.00, image: s6, rating: 4.4, reviewCount: 210, description: 'Bata classic fisherman sandal offering comfort and durability.' },
     { id: 1507, brand: 'LANCER', name: 'Active Walking Sandal', gender: "Men's", price: 949.00, image: s7, rating: 4.6, reviewCount: 95, description: 'LANCER active walking sandal engineered for comfortable strides.' },
     { id: 1508, brand: 'Lee Cooper', name: 'Suede Casual Sandal', gender: "Men's", price: 199.00, discount: '10% OFF', discountPrice: 1349.10, image: s8, rating: 4.3, reviewCount: 165, description: 'Lee Cooper suede casual sandal with a refined and comfortable feel.' },
     { id: 1509, brand: 'FUEL', name: 'Modern Design Sandal', gender: "Men's", price: 749.00, image: s9, rating: 4.0, reviewCount: 55, description: 'FUEL modern design sandal with a contemporary and lightweight construction.' },
     { id: 1510, brand: 'Liberty', name: 'Easy Slip-On', gender: "Men's", price: 899.00, image: s10, rating: 4.1, reviewCount: 120, description: 'Liberty easy slip-on sandal perfect for quick and comfortable wear.' },
     { id: 1511, brand: 'Woodland', name: 'Trekking Sandal', gender: "Men's", price: 199.00, discount: '20% OFF', discountPrice: 1599.20, image: s11, rating: 4.8, reviewCount: 188, description: 'Woodland durable trekking sandal with excellent grip and support.' },
     { id: 1512, brand: 'Power', name: 'Performance Flip-Flop', gender: "Men's", price: 699.00, image: s12, rating: 3.7, reviewCount: 70, description: 'Power performance flip-flop designed for comfort during athletic activities.' },
     { id: 1513, brand: 'Hush Puppies', name: 'Leather Comfort Slide', gender: "Men's", price: 1699.00, image: s13, rating: 4.5, reviewCount: 135, description: 'Hush Puppies leather comfort slide with soft lining for all-day wear.' },
     { id: 1514, brand: 'Centrino', name: 'Elegant Leather Sandal', gender: "Men's", price: 2499.00, image: s14, rating: 4.6, reviewCount: 68, description: 'Centrino elegant leather sandal with a sophisticated and durable design.' },
     { id: 1515, brand: 'Woodland', name: 'Casual Buckle Sandal', gender: "Men's", price: 1799.00, image: s15, rating: 4.4, reviewCount: 102, description: 'Woodland casual buckle sandal with a stylish and adjustable fit.' },
     { id: 1516, brand: 'Yoho', name: 'Lightweight Slide', gender: "Men's", price: 449.00, image: s16, rating: 3.9, reviewCount: 220, description: 'Yoho lightweight slide perfect for quick errands and relaxation.' },
     { id: 1517, brand: 'Adidas', name: 'Adilette Comfort', gender: "Men's", price: 1299.00, image: s17, rating: 4.9, reviewCount: 315, description: 'Adidas Adilette comfort slide, a classic for poolside and casual wear.' },
     { id: 1518, brand: 'DOCTOR HEALTH ', name: 'Orthopedic Sandal', gender: "Men's", price: 1599.00, image: s18, rating: 4.7, reviewCount: 190, description: 'DOCTOR HEALTH orthopedic sandal designed for maximum foot support and comfort.' },
     { id: 1519, brand: 'Liberty', name: 'Graphic Print Flip-Flop', gender: "Men's", price: 549.00, image: s19, rating: 4.2, reviewCount: 88, description: 'Liberty graphic print flip-flop adding a fun element to your casual look.' },
     { id: 1520, brand: 'FUEL', name: 'Sporty Casual Sandal', gender: "Men's", price: 999.00, image: s20, rating: 4.1, reviewCount: 142, description: 'FUEL sporty casual sandal offering a blend of style and comfort for everyday activities.' }
];

const MSandalsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedMSandal, setSelectedMSandal] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [mSandals, setMSandals] = useState(() => {
    try {
      const savedMSandals = localStorage.getItem('mSandals');
      const savedVersion = localStorage.getItem('mSandalsVersion');
      console.log('MSandalsPage: Raw localStorage data:', savedMSandals);
      console.log('MSandalsPage: Saved version:', savedVersion);
      if (savedMSandals && savedVersion === INITIAL_DATA_VERSION) {
        const parsedMSandals = JSON.parse(savedMSandals);
        console.log('MSandalsPage: Parsed localStorage data:', parsedMSandals);
        if (!Array.isArray(parsedMSandals) || parsedMSandals.length === 0) {
          console.log('MSandalsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('mSandals');
          localStorage.removeItem('mSandalsVersion');
          return initialMSandalsData;
        }
        const validMSandals = parsedMSandals.filter(mSandal =>
          initialMSandalsData.some(initial => initial.id === mSandal.id)
        );
        console.log('MSandalsPage: Valid m-sandals after filtering:', validMSandals);
        if (validMSandals.length === 0) {
          console.log('MSandalsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('mSandals');
          localStorage.removeItem('mSandalsVersion');
          return initialMSandalsData;
        }
        console.log('MSandalsPage: Loaded from localStorage:', validMSandals);
        return validMSandals.map(mSandal => ({
          ...mSandal,
          discountPrice: mSandal.discount ? mSandal.price * (1 - parseFloat(mSandal.discount) / 100) : mSandal.discountPrice,
        }));
      }
      console.log('MSandalsPage: Using initial data or version mismatch:', initialMSandalsData);
      localStorage.setItem('mSandalsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialMSandalsData;
    } catch (error) {
      console.error('MSandalsPage: Error loading localStorage:', error);
      localStorage.removeItem('mSandals');
      localStorage.removeItem('mSandalsVersion');
      return initialMSandalsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save m-sandals to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mSandals', JSON.stringify(mSandals));
      localStorage.setItem('mSandalsVersion', INITIAL_DATA_VERSION);
      console.log('MSandalsPage: Saved to localStorage:', mSandals);
    } catch (error) {
      console.error('MSandalsPage: Error saving to localStorage:', error);
    }
  }, [mSandals]);

  const handleCardClick = (mSandal) => {
    setSelectedMSandal(mSandal);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (mSandal) => {
    const price = mSandal.discountPrice || mSandal.price;
    addToCart({
      id: mSandal.id,
      name: `${mSandal.brand} - ${mSandal.name}`,
      price,
      image: mSandal.image,
      quantity: selectedMSandal ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedMSandal(null);
  };

  const handleStarClick = (mSandalId, rating) => {
    setTempRating((prev) => ({ ...prev, [mSandalId]: rating }));
  };

  const handleRateMSandal = (mSandalId) => {
    const rating = tempRating[mSandalId] || 0;
    if (rating === 0) return;

    setMSandals((prevMSandals) => {
      const updatedMSandals = prevMSandals.map((mSandal) => {
        if (mSandal.id === mSandalId) {
          const newReviewCount = (mSandal.reviewCount || 0) + 1;
          const currentRating = mSandal.rating || 0;
          const newRating = ((currentRating * (mSandal.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...mSandal,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return mSandal;
      });
      return updatedMSandals;
    });

    setHasRated((prev) => ({ ...prev, [mSandalId]: true }));
    setTempRating((prev) => ({ ...prev, [mSandalId]: 0 }));
  };

  const renderStars = (rating, onRate = null, mSandalId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(mSandalId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedMSandal) {
    const price = selectedMSandal.discountPrice || selectedMSandal.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedMSandal.image}
              alt={selectedMSandal.name}
              onError={(e) => {
                console.error('MSandalsPage: Image failed to load:', selectedMSandal.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedMSandal.brand}</h2>
            <h3>{selectedMSandal.name}</h3>
            <p className="gender">{selectedMSandal.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedMSandal.discountPrice && (
                <span className="original-price">
                  ₹{selectedMSandal.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedMSandal.rating ? (
                <>
                  {renderStars(selectedMSandal.rating)} ({selectedMSandal.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedMSandal.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedMSandal)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedMSandal.id] || 0, handleStarClick, selectedMSandal.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateMSandal(selectedMSandal.id)}
                  disabled={!tempRating[selectedMSandal.id]}
                >
                  Submit
                </button>
                {hasRated[selectedMSandal.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no m-sandals are available
  if (mSandals.length === 0) {
    return (
      <div className="pages-page">
        <h1>M-Sandals</h1>
        <p>No m-sandals available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Sandals</h1>
      <div className="pages-grid">
        {mSandals.map((mSandal) => {
          const price = mSandal.discountPrice || mSandal.price;
          return (
            <div className="pages-card" key={mSandal.id} onClick={() => handleCardClick(mSandal)}>
              <div className="image-container">
                <img
                  src={mSandal.image}
                  alt={mSandal.name}
                  onError={(e) => {
                    console.error('MSandalsPage: Image failed to load:', mSandal.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{mSandal.brand}</div>
                <div className="gender">{mSandal.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {mSandal.discountPrice && (
                    <span className="discount">₹{mSandal.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {mSandal.rating ? (
                    <span className="rating-numeric">
                      ★ {mSandal.rating}/5 ({mSandal.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(mSandal);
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

export default MSandalsPage;