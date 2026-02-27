import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/w-booties/)
import h1 from '../assets/w-heels/h1.webp';
import h2 from '../assets/w-heels/h2.webp';
import h3 from '../assets/w-heels/h3.webp';
import h4 from '../assets/w-heels/h4.webp';
import h5 from '../assets/w-heels/h5.webp';
import h6 from '../assets/w-heels/h6.webp';
import h7 from '../assets/w-heels/h7.webp';
import h8 from '../assets/w-heels/h8.webp';
import h9 from '../assets/w-heels/h9.webp';
import h10 from '../assets/w-heels/h10.webp';
import h11 from '../assets/w-heels/h11.webp';
import h12 from '../assets/w-heels/h12.webp';
import h13 from '../assets/w-heels/h13.webp';
import h14 from '../assets/w-heels/h14.webp';
import h15 from '../assets/w-heels/h15.webp';
import h16 from '../assets/w-heels/h16.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '2.3'; // Increment this version when initialHeelsData changes

const initialHeelsData = [
    { id: 1101, brand: 'XE Looks', name: 'Lunar Petal Heel', gender: "Women's", price: 1399.00, image: h1, rating: 4.7, reviewCount: 150, description: 'XE Looks Lunar Petal Heel offers a delicate design with cushioned comfort for women’s elegant wear.' },
    { id: 1102, brand: 'Van Heusen', name: 'Blissful Stiletto', gender: "Women's", price: 1650.00, image: h2, rating: 4.5, reviewCount: 130, description: 'Van Heusen Blissful Stiletto combines sleek style and supportive cushioning for women’s evening style.' },
    { id: 1103, brand: 'AFUZI', name: 'Stardust Pump', gender: "Women's", price: 199.00, discount: '25% OFF', discountPrice: 799.75, image: h3, rating: 4.2, reviewCount: 100, description: 'AFUZI Stardust Pump adds a touch of sparkle with lightweight comfort for women’s casual elegance.' },
    { id: 1104, brand: 'Shoetopia', name: 'Moonlit Grace Heel', gender: "Women's", price: 1499.95, image: h4, rating: 4.9, reviewCount: 400, description: 'Shoetopia Moonlit Grace Heel offers plush cushioning and a stylish silhouette for women’s formal occasions.' },
    { id: 1105, brand: 'Mochi', name: 'Floral Whisper Heel', gender: "Women's", price: 1690.95, image: h5, rating: 3.8, reviewCount: 250, description: 'Mochi Floral Whisper Heel provides a soft, floral-inspired design with all-day comfort for women.' },
    { id: 1106, brand: 'Shoetopia', name: 'Elegant Zipper Heel', gender: "Women's", price: 1100.00, image: h6, rating: 4.6, reviewCount: 450, description: 'Shoetopia Elegant Zipper Heel offers a chic look with responsive cushioning for women’s daily elegance.' },
    { id: 1107, brand: 'Bata', name: 'Radiant Stiletto', gender: "Women's", price: 1900.00, image: h7, rating: 4.8, reviewCount: 500, description: 'Bata Radiant Stiletto delivers vibrant energy and comfort for women’s sophisticated style.' },
    { id: 1108, brand: 'ELLE', name: 'SoftGlow Pump', gender: "Women's", price: 160.00, discount: '30% OFF', discountPrice: 1348.00, image: h8, rating: 4.4, reviewCount: 350, description: 'ELLE SoftGlow Akron Pump provides luxurious comfort with a feminine touch for women’s evening wear.' },
    { id: 1109, brand: 'ALDO', name: 'Crystal Kayano Heel', gender: "Women's", price: 750.00, image: h9, rating: 4.3, reviewCount: 300, description: 'ALDO Crystal Kayano Heel offers stability and a sparkling design for women’s formal events.' },
    { id: 1110, brand: 'SilverArrow', name: 'Velvet Bliss Pump', gender: "Women's", price: 850.00, image: h10, rating: 4.1, reviewCount: 200, description: 'SilverArrow Velvet Bliss Pump features a plush, elegant fit for women’s evening outings.' },
    { id: 1111, brand: 'BE_FOUND', name: 'Ethereal Phantom Heel', gender: "Women's", price: 550.00, discount: '25% OFF', discountPrice: 1537.50, image: h11, rating: 4.0, reviewCount: 170, description: 'BE_FOUND Ethereal Phantom Heel offers a lightweight, dreamy feel for women’s stylish days.' },
    { id: 1112, brand: 'XE Looks', name: 'Swift Charm Heel', gender: "Women's", price: 950.00, image: h12, rating: 3.7, reviewCount: 140, description: 'XE Looks Swift Charm Heel provides lightweight elegance with a charming design for women.' },
    { id: 1113, brand: 'SilverArrow', name: 'Petal Energy Heel', gender: "Women's", price: 1050.00, image: h13, rating: 4.2, reviewCount: 160, description: 'SilverArrow Petal Energy Heel offers responsive cushioning with a floral flair for women’s formal wear.' },
    { id: 1114, brand: 'Marc Loire', name: 'Trail Blossom Heel', gender: "Women's", price: 2100.00, image: h14, rating: 4.5, reviewCount: 80, description: 'Marc Loire Trail Blossom Heel ensures stylish traction with a feminine touch for women’s elegant occasions.' },
    { id: 1115, brand: 'MOSAC', name: 'StarCross Pump', gender: "Women's", price: 750.00, discount: '25% OFF', discountPrice: 1787.50, image: h15, rating: 4.6, reviewCount: 290, description: 'MOSAC StarCross Pump features bold style and a chic design for women’s evening elegance.' },
    { id: 1116, brand: 'Van Heusen', name: 'Dawn Glow Heel', gender: "Women's", price: 450.00, image: h16, rating: 3.5, reviewCount: 310, description: 'Van Heusen Dawn Glow Heel offers a lightweight, glowing design for women’s sophisticated look.' },
];

const HeelsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedHeel, setSelectedHeel] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [heels, setHeels] = useState(() => {
    try {
      const savedHeels = localStorage.getItem('heels');
      const savedVersion = localStorage.getItem('heelsVersion');
      console.log('HeelsPage: Raw localStorage data:', savedHeels);
      console.log('HeelsPage: Saved version:', savedVersion);
      if (savedHeels && savedVersion === INITIAL_DATA_VERSION) {
        const parsedHeels = JSON.parse(savedHeels);
        console.log('HeelsPage: Parsed localStorage data:', parsedHeels);
        if (!Array.isArray(parsedHeels) || parsedHeels.length === 0) {
          console.log('HeelsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('heels');
          localStorage.removeItem('heelsVersion');
          return initialHeelsData;
        }
        const validHeels = parsedHeels.filter(heel =>
          initialHeelsData.some(initial => initial.id === heel.id)
        );
        console.log('HeelsPage: Valid heels after filtering:', validHeels);
        if (validHeels.length === 0) {
          console.log('HeelsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('heels');
          localStorage.removeItem('heelsVersion');
          return initialHeelsData;
        }
        console.log('HeelsPage: Loaded from localStorage:', validHeels);
        return validHeels.map(heel => ({
          ...heel,
          discountPrice: heel.discount ? heel.price * (1 - parseFloat(heel.discount) / 100) : heel.discountPrice,
        }));
      }
      console.log('HeelsPage: Using initial data or version mismatch:', initialHeelsData);
      localStorage.setItem('heelsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialHeelsData;
    } catch (error) {
      console.error('HeelsPage: Error loading localStorage:', error);
      localStorage.removeItem('heels');
      localStorage.removeItem('heelsVersion');
      return initialHeelsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('heels', JSON.stringify(heels));
      localStorage.setItem('heelsVersion', INITIAL_DATA_VERSION);
      console.log('HeelsPage: Saved to localStorage:', heels);
    } catch (error) {
      console.error('HeelsPage: Error saving to localStorage:', error);
    }
  }, [heels]);

  const handleCardClick = (heel) => {
    setSelectedHeel(heel);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (heel) => {
    const price = heel.discountPrice || heel.price;
    addToCart({
      id: heel.id,
      name: `${heel.brand} - ${heel.name}`,
      price,
      image: heel.image,
      quantity: selectedHeel ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedHeel(null);
  };

  const handleStarClick = (heelId, rating) => {
    setTempRating((prev) => ({ ...prev, [heelId]: rating }));
  };

  const handleRateHeel = (heelId) => {
    const rating = tempRating[heelId] || 0;
    if (rating === 0) return;

    setHeels((prevHeels) => {
      const updatedHeels = prevHeels.map((heel) => {
        if (heel.id === heelId) {
          const newReviewCount = (heel.reviewCount || 0) + 1;
          const currentRating = heel.rating || 0;
          const newRating = ((currentRating * (heel.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating heel ID ${heelId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...heel,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return heel;
      });
      return updatedHeels;
    });

    setHasRated((prev) => ({ ...prev, [heelId]: true }));
    setTempRating((prev) => ({ ...prev, [heelId]: 0 }));
  };

  const renderStars = (rating, onRate = null, heelId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(heelId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedHeel) {
    const price = selectedHeel.discountPrice || selectedHeel.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedHeel.image}
              alt={selectedHeel.name}
              onError={(e) => {
                console.error('HeelsPage: Image failed to load:', selectedHeel.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedHeel.brand}</h2>
            <h3>{selectedHeel.name}</h3>
            <p className="gender">{selectedHeel.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedHeel.discountPrice && (
                <span className="original-price">
                  ₹{selectedHeel.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedHeel.rating ? (
                <>
                  {renderStars(selectedHeel.rating)} ({selectedHeel.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedHeel.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedHeel)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedHeel.id] || 0, handleStarClick, selectedHeel.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateHeel(selectedHeel.id)}
                  disabled={!tempRating[selectedHeel.id]}
                >
                  Submit
                </button>
                {hasRated[selectedHeel.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (heels.length === 0) {
    return (
      <div className="pages-page">
        <h1>Heels</h1>
        <p>No heels available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Heels</h1>
      <div className="pages-grid">
        {heels.map((heel) => {
          const price = heel.discountPrice || heel.price;
          return (
            <div className="pages-card" key={heel.id} onClick={() => handleCardClick(heel)}>
              <div className="image-container">
                <img
                  src={heel.image}
                  alt={heel.name}
                  onError={(e) => {
                    console.error('HeelsPage: Image failed to load:', heel.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{heel.brand}</div>
                <div className="gender">{heel.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {heel.discountPrice && (
                    <span className="discount">₹{heel.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {heel.rating ? (
                    <span className="rating-numeric">
                      ★ {heel.rating}/5 ({heel.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(heel);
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

export default HeelsPage;