import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (updated to w-booties directory with .webp extensions)
import c1 from '../assets/m-crocs/c1.webp';
import c2 from '../assets/m-crocs/c2.webp';
import c3 from '../assets/m-crocs/c3.webp';
import c4 from '../assets/m-crocs/c4.webp';
import c5 from '../assets/m-crocs/c5.webp';
import c6 from '../assets/m-crocs/c6.webp';
import c7 from '../assets/m-crocs/c7.webp';
import c8 from '../assets/m-crocs/c8.webp';
import c9 from '../assets/m-crocs/c9.webp';
import c10 from '../assets/m-crocs/c10.webp';
import c11 from '../assets/m-crocs/c11.webp';
import c12 from '../assets/m-crocs/c12.webp';
import c13 from '../assets/m-crocs/c13.webp';
import c14 from '../assets/m-crocs/c14.jpg';
import c15 from '../assets/m-crocs/c15.jpeg';
import c16 from '../assets/m-crocs/c16.jpg';
import c17 from '../assets/m-crocs/c17.webp';
import c18 from '../assets/m-crocs/c18.webp';
import c19 from '../assets/m-crocs/c19.webp';
import c20 from '../assets/m-crocs/c20.webp';
import c21 from '../assets/m-crocs/c21.webp';
import c22 from '../assets/m-crocs/c22.webp';
import c23 from '../assets/m-crocs/c23.webp';
import c24 from '../assets/m-crocs/c24.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '2.3'; // Increment this version when initialCrocsData changes

const initialCrocsData = [

    { id: 801, brand: 'Crocs', name: 'Petal Crocs Clog', gender: "Men's", price: 3129.00, image: c1, rating: 4.8, reviewCount: 120, description: 'Crocs Petal Clog offers a floral-inspired design with all-day comfort for men.' },
    { id: 802, brand: 'Crocs', name: 'Serene Crocs Clog', gender: "Men's", price: 2839.00, image: c2, rating: 4.6, reviewCount: 110, description: 'Crocs Serene Clog provides lightweight comfort and a sleek look for men.' },
    { id: 803, brand: 'Crocs', name: 'Velvet Crocs Slip', gender: "Men's", price: 4197.0, image: c3, rating: 4.3, reviewCount: 95, description: 'Crocs Velvet Slip combines elegance and ease for men’s casual wear.' },
    { id: 804, brand: 'Crocs', name: 'Luna Crocs Clog', gender: "Men's", price: 1929.95, image: c4, rating: 4.9, reviewCount: 350, description: 'Crocs Luna Clog offers plush cushioning in a stylish design for men.' },
    { id: 805, brand: 'Crocs', name: 'Blossom Crocs Step', gender: "Men's", price: 2446.95, image: c5, rating: 2.0, reviewCount: 300, description: 'Crocs Blossom Step brings floral comfort and support for men.' },
    { id: 806, brand: 'Crocs', name: 'Chic Crocs Clog', gender: "Men's", price: 1249.00, image: c6, rating: 4.7, reviewCount: 480, description: 'Crocs Chic Clog offers a sleek design with responsive cushioning for men.' },
    { id: 807, brand: 'Crocs', name: 'Radiant Crocs Clog', gender: "Men's", price: 1498.00, image: c7, rating: 4.8, reviewCount: 590, description: 'Crocs Radiant Clog delivers vibrant style and comfort for men.' },
    { id: 808, brand: 'Crocs', name: 'Glow Crocs Clog 1080', gender: "Men's", price: 500.00, discount: '30% OFF', discountPrice: 1900.00, image: c8, rating: 4.6, reviewCount: 400, description: 'Crocs Glow Clog 1080 offers luxurious comfort with a bold touch for men.' },
    { id: 809, brand: 'Crocs', name: 'Crystal Crocs Clog', gender: "Men's", price: 1959.00, image: c9, rating: 4.5, reviewCount: 380, description: 'Crocs Crystal Clog provides a sparkling design with all-day comfort for men.' },
    { id: 810, brand: 'Crocs', name: 'Velvet Crocs Clog 20', gender: "Men's", price: 1969.00, image: c10, rating: 4.2, reviewCount: 260, description: 'Crocs Velvet Clog 20 features a plush fit for men’s casual outings.' },
    { id: 811, brand: 'Crocs', name: 'Ethereal Crocs Slip', gender: "Men's", price: 697.00, discount: '25% OFF', discountPrice: 2890.50, image: c11, rating: 4.4, reviewCount: 180, description: 'Crocs Ethereal Slip offers a lightweight, stylish feel for men’s daily wear.' },
    { id: 812, brand: 'Crocs', name: 'Swift Crocs Clog', gender: "Men's", price: 4197.00, image: c12, rating: 3.3, reviewCount: 160, description: 'Crocs Swift Clog provides lightweight comfort with a modern design for men.' },
    { id: 813, brand: 'Crocs', name: 'Petal Crocs Slip', gender: "Men's", price: 6995.00, image: c13, rating: 4.1, reviewCount: 140, description: 'Crocs Petal Slip offers a floral-inspired look with comfort for men.' },
    { id: 814, brand: 'Crocs', name: 'Trail Crocs Clog', gender: "Men's", price: 4100.00, image: c14, rating: 4.6, reviewCount: 90, description: 'Crocs Trail Clog ensures a stylish and comfortable fit for men on the go.' },
    { id: 815, brand: 'Crocs', name: 'Star Crocs Clog 6', gender: "Men's", price: 3500.00, image: c15, rating: 4.7, reviewCount: 270, description: 'Crocs Star Clog 6 features a bold design with comfort for men.' },
    { id: 816, brand: 'Crocs', name: 'Dawn Crocs Clog 3', gender: "Men's", price: 4197.00, image: c16, rating: 2.9, reviewCount: 320, description: 'Crocs Dawn Clog 3 offers a vibrant, lightweight design for men.' },
    { id: 817, brand: 'Crocs', name: 'Lush Crocs Clog 8', gender: "Men's", price: 7495.00, image: c17, rating: 5.0, reviewCount: 460, description: 'Crocs Lush Clog 8 provides ultra-plush comfort for men with a luxurious feel.' },
    { id: 818, brand: 'Crocs', name: 'Sparkle Crocs Clog 3', gender: "Men's", price: 2747.00, image: c18, rating: 4.9, reviewCount: 300, description: 'Crocs Sparkle Clog 3 offers dynamic comfort with a vibrant look for men.' },
    { id: 819, brand: 'Crocs', name: 'Bloom Crocs Clog 7', gender: "Men's", price: 2636.00, image: c19, rating: 4.6, reviewCount: 210, description: 'Crocs Bloom Clog 7 provides natural cushioning with a floral design for men.' },
    { id: 820, brand: 'Crocs', name: 'Nitro Crocs Clog 2', gender: "Men's", price: 3596.00, image: c20, rating: 1.5, reviewCount: 160, description: 'Crocs Nitro Clog 2 offers a lightweight, modern fit for men.' },
    { id: 821, brand: 'Crocs', name: 'Lush Crocs Clog 8', gender: "Men's", price: 3495.00, image: c21, rating: 5.0, reviewCount: 460, description: 'Crocs Lush Clog 8 provides ultra-plush comfort for men with a luxurious feel.' },
    { id: 822, brand: 'Crocs', name: 'Sparkle Crocs Clog 3', gender: "Men's", price: 4995.00, image: c22, rating: 4.9, reviewCount: 300, description: 'Crocs Sparkle Clog 3 offers dynamic comfort with a vibrant look for men.' },
    { id: 823, brand: 'Crocs', name: 'Bloom Crocs Clog 7', gender: "Men's", price: 4897.00, image: c23, rating: 4.6, reviewCount: 210, description: 'Crocs Bloom Clog 7 provides natural cushioning with a floral design for men.' },
    { id: 824, brand: 'Crocs', name: 'Nitro Crocs Clog 2', gender: "Men's", price: 5795.00, image: c24, rating: 4.5, reviewCount: 160, description: 'Crocs Nitro Clog 2 offers a lightweight, modern fit for men.' },
];

const CrocsPage = () => {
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
        <h1> Men-Crocs</h1>
        <p>No crocs available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Men-Crocs</h1>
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

export default CrocsPage;