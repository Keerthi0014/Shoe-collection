import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/oxfords/)
import ox1 from '../assets/oxfords/ox1.webp';
import ox2 from '../assets/oxfords/ox2.webp';
import ox3 from '../assets/oxfords/ox3.webp';
import ox4 from '../assets/oxfords/ox4.webp';
import ox5 from '../assets/oxfords/ox5.webp';
import ox6 from '../assets/oxfords/ox6.webp';
import ox7 from '../assets/oxfords/ox7.webp';
import ox8 from '../assets/oxfords/ox8.webp';
import ox9 from '../assets/oxfords/ox9.webp';
import ox10 from '../assets/oxfords/ox10.webp';
import ox11 from '../assets/oxfords/ox11.webp';
import ox12 from '../assets/oxfords/ox12.webp';
import ox13 from '../assets/oxfords/ox13.webp';
import ox14 from '../assets/oxfords/ox14.webp';
import ox15 from '../assets/oxfords/ox15.webp';
import ox16 from '../assets/oxfords/ox16.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.4'; // Increment this version when initialOxfordsData changes

const initialOxfordsData = [
  { id: 201, brand: "Hush Puppies", name: "Regal Oxford", gender: "Men's", price: 2999.95, image: ox1, rating: 4.7, reviewCount: 3, description: "Hush Puppies Regal Oxford offers premium leather craftsmanship with all-day comfort for formal occasions." },
  { id: 202, brand: "Bata", name: "Elite Oxford", gender: "Men's", price: 1799.00, image: ox2, rating: 4.3, reviewCount: 214, description: "Bata Elite Oxford provides polished style and cushioned support for professional and casual settings." },
  { id: 203, brand: "Hush Puppies", name: "Premier Oxford", gender: "Men's", price: 3499.95, image: ox3, rating: 4.8, reviewCount: 374, description: "Hush Puppies Premier Oxford combines elegant design with superior comfort for versatile wear." },
  { id: 204, brand: "FAUSTO", name: "Classic Oxford", gender: "Men's", price: 999.95, image: ox4, rating: 4.0, reviewCount: 374, description: "FAUSTO Classic Oxford offers affordable style with reliable comfort for daily wear." },
  { id: 205, brand: "LEATHERSOFTY", name: "Soft Oxford", gender: "Men's", price: 899.95, image: ox5, rating: 3.9, reviewCount: 374, description: "LEATHERSOFTY Soft Oxford delivers budget-friendly elegance with a comfortable fit." },
  { id: 206, brand: "Red Chief", name: "Heritage Oxford", gender: "Men's", price: 2799.95, image: ox6, rating: 4.6, reviewCount: 374, description: "Red Chief Heritage Oxford features durable leather and timeless style for formal occasions." },
  { id: 207, brand: "Liberty", name: "Smart Oxford", gender: "Men's", price: 1499.95, image: ox7, rating: 4.2, reviewCount: 374, description: "Liberty Smart Oxford offers a sleek design with dependable comfort for versatile use." },
  { id: 208, brand: "Louis Philippe", name: "Luxury Oxford", gender: "Men's", price: 3999.95, image: ox8, rating: 4.9, reviewCount: 374, description: "Louis Philippe Luxury Oxford delivers sophisticated style with premium comfort for upscale events." },
  { id: 209, brand: "LOUIS STITCH", name: "Crafted Oxford", gender: "Men's", price: 1699.95, image: ox9, rating: 4.3, reviewCount: 374, description: "LOUIS STITCH Crafted Oxford provides artisanal design with lasting comfort for formal wear." },
  { id: 210, brand: "Neemans", name: "Eco Oxford", gender: "Men's", price: 1599.95, image: ox10, rating: 4.4, reviewCount: 374, description: "Neemans Eco Oxford combines sustainable materials with stylish comfort for modern professionals." },
  { id: 211, brand: "Liberty", name: "Pro Oxford", gender: "Men's", price: 1399.95, image: ox11, rating: 4.2, reviewCount: 374, description: "Liberty Pro Oxford offers a professional look with cushioned support for all-day wear." },
  { id: 212, brand: "Centrino", name: "Basic Oxford", gender: "Men's", price: 799.95, image: ox12, rating: 3.8, reviewCount: 374, description: "Centrino Basic Oxford provides simple elegance with affordable comfort for daily use." },
  { id: 213, brand: "Khadims", name: "Urban Oxford", gender: "Men's", price: 1299.95, image: ox13, rating: 4.1, reviewCount: 374, description: "Khadims Urban Oxford delivers modern style with practical comfort for city life." },
  { id: 214, brand: "Bata", name: "Formal Oxford", gender: "Men's", price: 1699.95, image: ox14, rating: 4.3, reviewCount: 374, description: "Bata Formal Oxford offers a polished look with reliable comfort for professional settings." },
  { id: 215, brand: "Liberty", name: "Lite Oxford", gender: "Men's", price: 1299.95, image: ox15, rating: 4.2, reviewCount: 14, description: "Liberty Lite Oxford combines lightweight construction with a stylish silhouette for daily wear." },
  { id: 216, brand: "Red Chief", name: "Modern Oxford", gender: "Men's", price: 2699.95, image: ox16, rating: 4.5, reviewCount: 140, description: "Red Chief Modern Oxford offers contemporary design with durable comfort for versatile occasions." }

];

const OxfordsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedOxford, setSelectedOxford] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [oxfords, setOxfords] = useState(() => {
    try {
      const savedOxfords = localStorage.getItem('oxfords');
      const savedVersion = localStorage.getItem('oxfordsVersion');
      console.log('OxfordsPage: Raw localStorage data:', savedOxfords);
      console.log('OxfordsPage: Saved version:', savedVersion);
      if (savedOxfords && savedVersion === INITIAL_DATA_VERSION) {
        const parsedOxfords = JSON.parse(savedOxfords);
        console.log('OxfordsPage: Parsed localStorage data:', parsedOxfords);
        if (!Array.isArray(parsedOxfords) || parsedOxfords.length === 0) {
          console.log('OxfordsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('oxfords');
          localStorage.removeItem('oxfordsVersion');
          return initialOxfordsData;
        }
        const validOxfords = parsedOxfords.filter(oxford =>
          initialOxfordsData.some(initial => initial.id === oxford.id)
        );
        console.log('OxfordsPage: Valid oxfords after filtering:', validOxfords);
        if (validOxfords.length === 0) {
          console.log('OxfordsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('oxfords');
          localStorage.removeItem('oxfordsVersion');
          return initialOxfordsData;
        }
        console.log('OxfordsPage: Loaded from localStorage:', validOxfords);
        return validOxfords.map(oxford => ({
          ...oxford,
          discountPrice: oxford.discount ? oxford.price * (1 - parseFloat(oxford.discount) / 100) : oxford.discountPrice,
        }));
      }
      console.log('OxfordsPage: Using initial data or version mismatch:', initialOxfordsData);
      localStorage.setItem('oxfordsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialOxfordsData;
    } catch (error) {
      console.error('OxfordsPage: Error loading localStorage:', error);
      localStorage.removeItem('oxfords');
      localStorage.removeItem('oxfordsVersion');
      return initialOxfordsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('oxfords', JSON.stringify(oxfords));
      localStorage.setItem('oxfordsVersion', INITIAL_DATA_VERSION);
      console.log('OxfordsPage: Saved to localStorage:', oxfords);
    } catch (error) {
      console.error('OxfordsPage: Error saving to localStorage:', error);
    }
  }, [oxfords]);

  const handleCardClick = (oxford) => {
    setSelectedOxford(oxford);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (oxford) => {
    const price = oxford.discountPrice || oxford.price;
    addToCart({
      id: oxford.id,
      name: `${oxford.brand} - ${oxford.name}`,
      price,
      image: oxford.image,
      quantity: selectedOxford ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedOxford(null);
  };

  const handleStarClick = (oxfordId, rating) => {
    setTempRating((prev) => ({ ...prev, [oxfordId]: rating }));
  };

  const handleRateOxford = (oxfordId) => {
    const rating = tempRating[oxfordId] || 0;
    if (rating === 0) return;

    setOxfords((prevOxfords) => {
      const updatedOxfords = prevOxfords.map((oxford) => {
        if (oxford.id === oxfordId) {
          const newReviewCount = (oxford.reviewCount || 0) + 1;
          const currentRating = oxford.rating || 0;
          const newRating = ((currentRating * (oxford.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating oxford ID ${oxfordId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...oxford,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return oxford;
      });
      return updatedOxfords;
    });

    setHasRated((prev) => ({ ...prev, [oxfordId]: true }));
    setTempRating((prev) => ({ ...prev, [oxfordId]: 0 }));
  };

  const renderStars = (rating, onRate = null, oxfordId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(oxfordId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedOxford) {
    const price = selectedOxford.discountPrice || selectedOxford.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedOxford.image}
              alt={selectedOxford.name}
              onError={(e) => {
                console.error('OxfordsPage: Image failed to load:', selectedOxford.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedOxford.brand}</h2>
            <h3>{selectedOxford.name}</h3>
            <p className="gender">{selectedOxford.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedOxford.discountPrice && (
                <span className="original-price">
                  ₹{selectedOxford.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedOxford.rating ? (
                <>
                  {renderStars(selectedOxford.rating)} ({selectedOxford.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedOxford.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedOxford)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedOxford.id] || 0, handleStarClick, selectedOxford.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateOxford(selectedOxford.id)}
                  disabled={!tempRating[selectedOxford.id]}
                >
                  Submit
                </button>
                {hasRated[selectedOxford.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (oxfords.length === 0) {
    return (
      <div className="pages-page">
        <h1>Oxfords</h1>
        <p>No oxfords available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Oxfords</h1>
      <div className="pages-grid">
        {oxfords.map((oxford) => {
          const price = oxford.discountPrice || oxford.price;
          return (
            <div className="pages-card" key={oxford.id} onClick={() => handleCardClick(oxford)}>
              <div className="image-container">
                <img
                  src={oxford.image}
                  alt={oxford.name}
                  onError={(e) => {
                    console.error('OxfordsPage: Image failed to load:', oxford.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{oxford.brand}</div>
                <div className="gender">{oxford.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {oxford.discountPrice && (
                    <span className="discount">₹{oxford.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {oxford.rating ? (
                    <span className="rating-numeric">
                      ★ {oxford.rating}/5 ({oxford.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(oxford);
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

export default OxfordsPage;