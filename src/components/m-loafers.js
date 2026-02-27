import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/m-loafers/)
import lo1 from '../assets/loafers/lo1.webp';
import lo2 from '../assets/loafers/lo2.webp';
import lo3 from '../assets/loafers/lo3.webp';
import lo4 from '../assets/loafers/lo4.webp';
import lo5 from '../assets/loafers/lo5.webp';
import lo6 from '../assets/loafers/lo6.webp';
import lo7 from '../assets/loafers/lo7.webp';
import lo8 from '../assets/loafers/lo8.webp';
import lo9 from '../assets/loafers/lo9.webp';
import lo10 from '../assets/loafers/lo10.webp';
import lo11 from '../assets/loafers/lo11.webp';
import lo12 from '../assets/loafers/lo12.webp';
import lo13 from '../assets/loafers/lo13.webp';
import lo14 from '../assets/loafers/lo14.webp';
import lo15 from '../assets/loafers/lo15.webp';
import lo16 from '../assets/loafers/lo16.webp';
import lo17 from '../assets/loafers/lo17.webp';
import lo18 from '../assets/loafers/lo18.webp';
import lo19 from '../assets/loafers/lo19.webp';
import lo20 from '../assets/loafers/lo20.webp';




const INITIAL_DATA_VERSION = '1.2'; 

const initialMLoafersData = [
  { id: 101, brand: "Neemans", name: "Eco Flex Loafer", gender: "Men's", price: 1699.00, image: lo1, rating: 4.5, reviewCount: 153, description: "Neemans Eco Flex Loafer blends sustainability and comfort, crafted from recycled materials for eco-conscious style." },
  { id: 102, brand: "WUGATTI", name: "Urban Breeze Loafer", gender: "Men's", price: 999.00, image: lo2, rating: 4.0, reviewCount: 214, description: "WUGATTI Urban Breeze Loafer offers lightweight comfort and breathable design for daily city wear." },
  { id: 103, brand: "U.S. Polo Assn.", name: "Classic Heritage Loafer", gender: "Men's", price: 199.00, discount: "25% OFF", discountPrice: 1499.25, image: lo3, rating: 4.4, reviewCount: 127, description: "U.S. Polo Assn. Classic Heritage Loafer combines timeless elegance with cushioned comfort for everyday wear." },
  { id: 104, brand: "Prolific", name: "Luxury Ride Loafer", gender: "Men's", price: 1799.95, image: lo4, rating: 4.7, reviewCount: 374, description: "Prolific Luxury Ride Loafer features premium leather and a cushioned sole for superior comfort." },
  { id: 105, brand: "Neemans", name: "City Ease Loafer", gender: "Men's", price: 1599.95, image: lo5, rating: 4.3, reviewCount: 200, description: "Neemans City Ease Loafer offers flexible style and comfort for men navigating urban life." },
  { id: 106, brand: "Neemans", name: "Metro Moc Loafer", gender: "Men's", price: 1499.00, image: lo6, rating: 4.6, reviewCount: 512, description: "Neemans Metro Moc Loafer brings effortless style and all-day comfort to your wardrobe." },
  { id: 107, brand: "Santrissco", name: "Elite Lite Loafer", gender: "Men's", price: 1999.00, image: lo7, rating: 4.8, reviewCount: 620, description: "Santrissco Elite Lite Loafer combines sophisticated design with lightweight comfort for versatile wear." },
  { id: 108, brand: "AADI", name: "Pure Comfort Loafer", gender: "Men's", price: 799.00, discount: "30% OFF", discountPrice: 1559.30, image: lo8, rating: 3.9, reviewCount: 432, description: "AADI Pure Comfort Loafer offers affordable style with breathable fabric and cushioned insoles." },
  { id: 109, brand: "Bata", name: "Smart Classic Loafer", gender: "Men's", price: 1299.00, image: lo9, rating: 4.3, reviewCount: 410, description: "Bata Smart Classic Loafer delivers sleek design and reliable comfort for professional and casual settings." },
  { id: 110, brand: "Karaddi", name: "Crafted Ease Loafer", gender: "Men's", price: 899.00, image: lo10, rating: 4.0, reviewCount: 289, description: "Karaddi Crafted Ease Loafer brings premium craftsmanship and comfort to everyday wear." },
  { id: 111, brand: "Karaddi", name: "Daylight Casual Loafer", gender: "Men's", price: 699.00, discount: "25% OFF", discountPrice: 1524.25, image: lo11, rating: 4.1, reviewCount: 198, description: "Karaddi Daylight Casual Loafer offers lightweight versatility for home and outdoor lounging." },
  { id: 112, brand: "Ajanta", name: "Flex Motion Loafer", gender: "Men's", price: 799.00, image: lo12, rating: 3.8, reviewCount: 175, description: "Ajanta Flex Motion Loafer is designed for dynamic movement with flexible soles and a sleek look." },
  { id: 113, brand: "Woodland", name: "Trail Master Loafer", gender: "Men's", price: 2499.00, image: lo13, rating: 4.5, reviewCount: 150, description: "Woodland Trail Master Loafer is built for outdoor adventures with durable materials and comfort." },
  { id: 114, brand: "Centrino", name: "Urban Elite Loafer", gender: "Men's", price: 999.00, image: lo14, rating: 4.0, reviewCount: 98, description: "Centrino Urban Elite Loafer blends modern design with affordable comfort for city wear." },
  { id: 115, brand: "U.S. Polo Assn.", name: "Signature Loafer", gender: "Men's", price: 199.00, discount: "25% OFF", discountPrice: 1424.25, image: lo15, rating: 4.6, reviewCount: 289, description: "U.S. Polo Assn. Signature Loafer merges heritage style with modern comfort for versatile wear." },
  { id: 116, brand: "Lee Cooper", name: "City Stroll Loafer", gender: "Men's", price: 1199.00, image: lo16, rating: 4.0, reviewCount: 342, description: "Lee Cooper City Stroll Loafer is crafted for laid-back days with a comfortable, casual fit." },
  { id: 117, brand: "Liberty", name: "Plush Comfort Loafer", gender: "Men's", price: 1799.00, image: lo17, rating: 4.7, reviewCount: 487, description: "Liberty Plush Comfort Loafer offers luxurious comfort and style for all-day wear." },
  { id: 118, brand: "Ajanta", name: "Urban Pulse Loafer", gender: "Men's", price: 899.00, image: lo18, rating: 4.1, reviewCount: 321, description: "Ajanta Urban Pulse Loafer combines city-ready durability with a chic, comfortable design." },
  { id: 119, brand: "Fausto", name: "Bold Classic Loafer", gender: "Men's", price: 1399.00, image: lo19, rating: 4.3, reviewCount: 233, description: "Fausto Bold Classic Loafer makes a statement with stylish design and reliable comfort." },
  { id: 120, brand: "Mochi", name: "Street Elite Loafer", gender: "Men's", price: 1499.00, image: lo20, rating: 4.2, reviewCount: 179, description: "Mochi Street Elite Loafer blends urban style with cushioned comfort for everyday wear." }
];

const MLoafersPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedMLoafer, setSelectedMLoafer] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [mLoafers, setMLoafers] = useState(() => {
    try {
      const savedMLoafers = localStorage.getItem('mLoafers');
      const savedVersion = localStorage.getItem('mLoafersVersion');
      console.log('MLoafersPage: Raw localStorage data:', savedMLoafers);
      console.log('MLoafersPage: Saved version:', savedVersion);
      if (savedMLoafers && savedVersion === INITIAL_DATA_VERSION) {
        const parsedMLoafers = JSON.parse(savedMLoafers);
        console.log('MLoafersPage: Parsed localStorage data:', parsedMLoafers);
        if (!Array.isArray(parsedMLoafers) || parsedMLoafers.length === 0) {
          console.log('MLoafersPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('mLoafers');
          localStorage.removeItem('mLoafersVersion');
          return initialMLoafersData;
        }
        const validMLoafers = parsedMLoafers.filter(mLoafer =>
          initialMLoafersData.some(initial => initial.id === mLoafer.id)
        );
        console.log('MLoafersPage: Valid m-loafers after filtering:', validMLoafers);
        if (validMLoafers.length === 0) {
          console.log('MLoafersPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('mLoafers');
          localStorage.removeItem('mLoafersVersion');
          return initialMLoafersData;
        }
        console.log('MLoafersPage: Loaded from localStorage:', validMLoafers);
        return validMLoafers.map(mLoafer => ({
          ...mLoafer,
          discountPrice: mLoafer.discount ? mLoafer.price * (1 - parseFloat(mLoafer.discount) / 100) : mLoafer.discountPrice,
        }));
      }
      console.log('MLoafersPage: Using initial data or version mismatch:', initialMLoafersData);
      localStorage.setItem('mLoafersVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialMLoafersData;
    } catch (error) {
      console.error('MLoafersPage: Error loading localStorage:', error);
      localStorage.removeItem('mLoafers');
      localStorage.removeItem('mLoafersVersion');
      return initialMLoafersData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save m-loafers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mLoafers', JSON.stringify(mLoafers));
      localStorage.setItem('mLoafersVersion', INITIAL_DATA_VERSION);
      console.log('MLoafersPage: Saved to localStorage:', mLoafers);
    } catch (error) {
      console.error('MLoafersPage: Error saving to localStorage:', error);
    }
  }, [mLoafers]);

  const handleCardClick = (mLoafer) => {
    setSelectedMLoafer(mLoafer);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (mLoafer) => {
    const price = mLoafer.discountPrice || mLoafer.price;
    addToCart({
      id: mLoafer.id,
      name: `${mLoafer.brand} - ${mLoafer.name}`,
      price,
      image: mLoafer.image,
      quantity: selectedMLoafer ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedMLoafer(null);
  };

  const handleStarClick = (mLoaferId, rating) => {
    setTempRating((prev) => ({ ...prev, [mLoaferId]: rating }));
  };

  const handleRateMLoafer = (mLoaferId) => {
    const rating = tempRating[mLoaferId] || 0;
    if (rating === 0) return;

    setMLoafers((prevMLoafers) => {
      const updatedMLoafers = prevMLoafers.map((mLoafer) => {
        if (mLoafer.id === mLoaferId) {
          const newReviewCount = (mLoafer.reviewCount || 0) + 1;
          const currentRating = mLoafer.rating || 0;
          const newRating = ((currentRating * (mLoafer.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...mLoafer,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return mLoafer;
      });
      return updatedMLoafers;
    });

    setHasRated((prev) => ({ ...prev, [mLoaferId]: true }));
    setTempRating((prev) => ({ ...prev, [mLoaferId]: 0 }));
  };

  const renderStars = (rating, onRate = null, mLoaferId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(mLoaferId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedMLoafer) {
    const price = selectedMLoafer.discountPrice || selectedMLoafer.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedMLoafer.image}
              alt={selectedMLoafer.name}
              onError={(e) => {
                console.error('MLoafersPage: Image failed to load:', selectedMLoafer.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedMLoafer.brand}</h2>
            <h3>{selectedMLoafer.name}</h3>
            <p className="gender">{selectedMLoafer.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedMLoafer.discountPrice && (
                <span className="original-price">
                  ₹{selectedMLoafer.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedMLoafer.rating ? (
                <>
                  {renderStars(selectedMLoafer.rating)} ({selectedMLoafer.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedMLoafer.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedMLoafer)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedMLoafer.id] || 0, handleStarClick, selectedMLoafer.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateMLoafer(selectedMLoafer.id)}
                  disabled={!tempRating[selectedMLoafer.id]}
                >
                  Submit
                </button>
                {hasRated[selectedMLoafer.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no m-loafers are available
  if (mLoafers.length === 0) {
    return (
      <div className="pages-page">
        <h1>M-Loafers</h1>
        <p>No m-loafers available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Loafers</h1>
      <div className="pages-grid">
        {mLoafers.map((mLoafer) => {
          const price = mLoafer.discountPrice || mLoafer.price;
          return (
            <div className="pages-card" key={mLoafer.id} onClick={() => handleCardClick(mLoafer)}>
              <div className="image-container">
                <img
                  src={mLoafer.image}
                  alt={mLoafer.name}
                  onError={(e) => {
                    console.error('MLoafersPage: Image failed to load:', mLoafer.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{mLoafer.brand}</div>
                <div className="gender">{mLoafer.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {mLoafer.discountPrice && (
                    <span className="discount">₹{mLoafer.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {mLoafer.rating ? (
                    <span className="rating-numeric">
                      ★ {mLoafer.rating}/5 ({mLoafer.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(mLoafer);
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

export default MLoafersPage;