import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (updated to w-crocs directory with .webp extensions)
import wc1 from '../assets/w-crocs/wc1.webp';
import wc2 from '../assets/w-crocs/wc2.webp';
import wc3 from '../assets/w-crocs/wc3.webp';
import wc4 from '../assets/w-crocs/wc4.webp';
import wc5 from '../assets/w-crocs/wc5.webp';
import wc6 from '../assets/w-crocs/wc6.webp';
import wc7 from '../assets/w-crocs/wc7.webp';
import wc8 from '../assets/w-crocs/wc8.webp';
import wc9 from '../assets/w-crocs/wc9.webp';
import wc10 from '../assets/w-crocs/wc10.webp';
import wc11 from '../assets/w-crocs/wc11.webp';
import wc12 from '../assets/w-crocs/wc12.webp';
import wc13 from '../assets/w-crocs/wc13.webp';
import wc14 from '../assets/w-crocs/wc14.webp';
import wc15 from '../assets/w-crocs/wc15.webp';
import wc16 from '../assets/w-crocs/wc16.webp';
import wc17 from '../assets/w-crocs/wc17.webp';
import wc18 from '../assets/w-crocs/wc18.webp';
import wc19 from '../assets/w-crocs/wc19.webp';
import wc20 from '../assets/w-crocs/wc20.webp';
import wc21 from '../assets/w-crocs/wc21.webp';
import wc22 from '../assets/w-crocs/wc22.webp';
import wc23 from '../assets/w-crocs/wc23.webp';
import wc24 from '../assets/w-crocs/wc24.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.2'; // Increment this version when initialCrocsData changes

const initialCrocsData = [
  { id: 901, brand: 'Crocs', name: 'Petal Crocs Clog', gender: "Women's", price: 3297.00, image: wc1, rating: 4.8, reviewCount: 120, description: 'Crocs Petal Clog offers a floral-inspired design with all-day comfort for women.' },
  { id: 902, brand: 'Crocs', name: 'Serene Crocs Clog', gender: "Women's", price: 5995.00, image: wc2, rating: 4.6, reviewCount: 110, description: 'Crocs Serene Clog provides lightweight comfort and a sleek look for women.' },
  { id: 903, brand: 'Crocs', name: 'Velvet Crocs Slip', gender: "Women's", price: 2697.0, image: wc3, rating: 4.3, reviewCount: 95, description: 'Crocs Velvet Slip combines elegance and ease for women’s casual wear.' },
  { id: 904, brand: 'Crocs', name: 'Luna Crocs Clog', gender: "Women's", price: 1429.95, image: wc4, rating: 4.9, reviewCount: 350, description: 'Crocs Luna Clog offers plush cushioning in a stylish design for women.' },
  { id: 905, brand: 'Crocs', name: 'Blossom Crocs Step', gender: "Women's", price: 3146.95, image: wc5, rating: 2.0, reviewCount: 300, description: 'Crocs Blossom Step brings floral comfort and support for women.' },
  { id: 906, brand: 'Crocs', name: 'Chic Crocs Clog', gender: "Women's", price: 3249.00, image: wc6, rating: 4.7, reviewCount: 480, description: 'Crocs Chic Clog offers a sleek design with responsive cushioning for women.' },
  { id: 907, brand: 'Crocs', name: 'Radiant Crocs Clog', gender: "Women's", price: 3498.00, image: wc7, rating: 4.8, reviewCount: 590, description: 'Crocs Radiant Clog delivers vibrant style and comfort for women.' },
  { id: 908, brand: 'Crocs', name: 'Glow Crocs Clog 1080', gender: "Women's", price: 369.00, discount: '30% OFF', discountPrice: 6348.00, image: wc8, rating: 4.6, reviewCount: 400, description: 'Crocs Glow Clog 1080 offers luxurious comfort with a bold touch for women.' },
  { id: 909, brand: 'Crocs', name: 'Crystal Crocs Clog', gender: "Women's", price: 1959.00, image: wc9, rating: 4.5, reviewCount: 380, description: 'Crocs Crystal Clog provides a sparkling design with all-day comfort for women.' },
  { id: 910, brand: 'Crocs', name: 'Velvet Crocs Clog 20', gender: "Women's", price: 4969.00, image: wc10, rating: 4.2, reviewCount: 260, description: 'Crocs Velvet Clog 20 features a plush fit for women’s casual outings.' },
  { id: 911, brand: 'Crocs', name: 'Ethereal Crocs Slip', gender: "Women's", price: 797.00, discount: '25% OFF', discountPrice: 4137.50, image: wc11, rating: 4.4, reviewCount: 180, description: 'Crocs Ethereal Slip offers a lightweight, stylish feel for women’s daily wear.' },
  { id: 912, brand: 'Crocs', name: 'Swift Crocs Clog', gender: "Women's", price: 3497.00, image: wc12, rating: 3.3, reviewCount: 160, description: 'Crocs Swift Clog provides lightweight comfort with a modern design for women.' },
  { id: 913, brand: 'Crocs', name: 'Petal Crocs Slip', gender: "Women's", price: 2995.00, image: wc13, rating: 4.1, reviewCount: 140, description: 'Crocs Petal Slip offers a floral-inspired look with comfort for women.' },
  { id: 914, brand: 'Crocs', name: 'Trail Crocs Clog', gender: "Women's", price: 5990.00, image: wc14, rating: 4.6, reviewCount: 90, description: 'Crocs Trail Clog ensures a stylish and comfortable fit for women on the go.' },
  { id: 915, brand: 'Crocs', name: 'Star Crocs Clog 6', gender: "Women's", price: 2300.00, image: wc15, rating: 4.7, reviewCount: 270, description: 'Crocs Star Clog 6 features a bold design with comfort for women.' },
  { id: 916, brand: 'Crocs', name: 'Dawn Crocs Clog 3', gender: "Women's", price: 2697.00, image: wc16, rating: 2.9, reviewCount: 320, description: 'Crocs Dawn Clog 3 offers a vibrant, lightweight design for women.' },
  { id: 917, brand: 'Crocs', name: 'Lush Crocs Clog 8', gender: "Women's", price: 4995.00, image: wc17, rating: 5.0, reviewCount: 460, description: 'Crocs Lush Clog 8 provides ultra-plush comfort for women with a luxurious feel.' },
  { id: 918, brand: 'Crocs', name: 'Sparkle Crocs Clog 3', gender: "Women's", price: 1047.00, image: wc18, rating: 4.9, reviewCount: 300, description: 'Crocs Sparkle Clog 3 offers dynamic comfort with a vibrant look for women.' },
  { id: 919, brand: 'Crocs', name: 'Bloom Crocs Clog 7', gender: "Women's", price: 3495.00, image: wc19, rating: 4.6, reviewCount: 210, description: 'Crocs Bloom Clog 7 provides natural cushioning with a floral design for women.' },
  { id: 920, brand: 'Crocs', name: 'Nitro Crocs Clog 2', gender: "Women's", price: 7499.00, image: wc20, rating: 1.5, reviewCount: 160, description: 'Crocs Nitro Clog 2 offers a lightweight, modern fit for women.' },
  { id: 921, brand: 'Crocs', name: 'Lush Crocs Clog 8', gender: "Women's", price: 1895.00, image: wc21, rating: 5.0, reviewCount: 460, description: 'Crocs Lush Clog 8 provides ultra-plush comfort for women with a luxurious feel.' },
  { id: 922, brand: 'Crocs', name: 'Sparkle Crocs Clog 3', gender: "Women's", price: 1795.00, image: wc22, rating: 4.9, reviewCount: 300, description: 'Crocs Sparkle Clog 3 offers dynamic comfort with a vibrant look for women.' },
  { id: 923, brand: 'Crocs', name: 'Bloom Crocs Clog 7', gender: "Women's", price: 4897.00, image: wc23, rating: 4.6, reviewCount: 210, description: 'Crocs Bloom Clog 7 provides natural cushioning with a floral design for women.' },
  { id: 924, brand: 'Crocs', name: 'Nitro Crocs Clog 2', gender: "Women's", price: 3795.00, image: wc24, rating: 4.5, reviewCount: 160, description: 'Crocs Nitro Clog 2 offers a lightweight, modern fit for women.' },
];

const WCrocsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedCrocs, setSelectedCrocs] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [crocs, setCrocs] = useState(() => {
    try {
      const savedCrocs = localStorage.getItem('crocs');
      const savedVersion = localStorage.getItem('crocsVersion');
      console.log('CrocsPage: Raw localStorage data:', savedCrocs);
      console.log('CrocsPage: Saved version:', savedVersion);
      if (savedCrocs && savedVersion === INITIAL_DATA_VERSION) {
        const parsedCrocs = JSON.parse(savedCrocs);
        console.log('CrocsPage: Parsed localStorage data:', parsedCrocs);
        if (!Array.isArray(parsedCrocs) || parsedCrocs.length === 0) {
          console.log('CrocsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('crocs');
          localStorage.removeItem('crocsVersion');
          return initialCrocsData;
        }
        const validCrocs = parsedCrocs.filter(croc =>
          initialCrocsData.some(initial => initial.id === croc.id)
        );
        console.log('CrocsPage: Valid crocs after filtering:', validCrocs);
        if (validCrocs.length === 0) {
          console.log('CrocsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('crocs');
          localStorage.removeItem('crocsVersion');
          return initialCrocsData;
        }
        console.log('CrocsPage: Loaded from localStorage:', validCrocs);
        return validCrocs.map(croc => ({
          ...croc,
          discountPrice: croc.discount ? croc.price * (1 - parseFloat(croc.discount) / 100) : croc.discountPrice,
        }));
      }
      console.log('CrocsPage: Using initial data or version mismatch:', initialCrocsData);
      localStorage.setItem('crocsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialCrocsData;
    } catch (error) {
      console.error('CrocsPage: Error loading localStorage:', error);
      localStorage.removeItem('crocs');
      localStorage.removeItem('crocsVersion');
      return initialCrocsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('crocs', JSON.stringify(crocs));
      localStorage.setItem('crocsVersion', INITIAL_DATA_VERSION);
      console.log('CrocsPage: Saved to localStorage:', crocs);
    } catch (error) {
      console.error('CrocsPage: Error saving to localStorage:', error);
    }
  }, [crocs]);

  const handleCardClick = (croc) => {
    setSelectedCrocs(croc);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (croc) => {
    const price = croc.discountPrice || croc.price;
    addToCart({
      id: croc.id,
      name: `${croc.brand} - ${croc.name}`,
      price,
      image: croc.image,
      quantity: selectedCrocs ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedCrocs(null);
  };

  const handleStarClick = (crocId, rating) => {
    setTempRating((prev) => ({ ...prev, [crocId]: rating }));
  };

  const handleRateCrocs = (crocId) => {
    const rating = tempRating[crocId] || 0;
    if (rating === 0) return;

    setCrocs((prevCrocs) => {
      const updatedCrocs = prevCrocs.map((croc) => {
        if (croc.id === crocId) {
          const newReviewCount = (croc.reviewCount || 0) + 1;
          const currentRating = croc.rating || 0;
          const newRating = ((currentRating * (croc.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating croc ID ${crocId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...croc,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return croc;
      });
      return updatedCrocs;
    });

    setHasRated((prev) => ({ ...prev, [crocId]: true }));
    setTempRating((prev) => ({ ...prev, [crocId]: 0 }));
  };

  const renderStars = (rating, onRate = null, crocId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(crocId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedCrocs) {
    const price = selectedCrocs.discountPrice || selectedCrocs.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedCrocs.image}
              alt={selectedCrocs.name}
              onError={(e) => {
                console.error('CrocsPage: Image failed to load:', selectedCrocs.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedCrocs.brand}</h2>
            <h3>{selectedCrocs.name}</h3>
            <p className="gender">{selectedCrocs.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedCrocs.discountPrice && (
                <span className="original-price">
                  ₹{selectedCrocs.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedCrocs.rating ? (
                <>
                  {renderStars(selectedCrocs.rating)} ({selectedCrocs.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedCrocs.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedCrocs)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedCrocs.id] || 0, handleStarClick, selectedCrocs.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateCrocs(selectedCrocs.id)}
                  disabled={!tempRating[selectedCrocs.id]}
                >
                  Submit
                </button>
                {hasRated[selectedCrocs.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (crocs.length === 0) {
    return (
      <div className="pages-page">
        <h1>Women-WCrocs</h1>
        <p>No WCrocs available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Women-Crocs</h1>
      <div className="pages-grid">
        {crocs.map((croc) => {
          const price = croc.discountPrice || croc.price;
          return (
            <div className="pages-card" key={croc.id} onClick={() => handleCardClick(croc)}>
              <div className="image-container">
                <img
                  src={croc.image}
                  alt={croc.name}
                  onError={(e) => {
                    console.error('CrocsPage: Image failed to load:', croc.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{croc.brand}</div>
                <div className="gender">{croc.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {croc.discountPrice && (
                    <span className="discount">₹{croc.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {croc.rating ? (
                    <span className="rating-numeric">
                      ★ {croc.rating}/5 ({croc.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(croc);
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

export default WCrocsPage;