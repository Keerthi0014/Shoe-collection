import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/w-loafers/)
import w1 from '../assets/w-loafers/w1.webp';
import w2 from '../assets/w-loafers/w2.webp';
import w3 from '../assets/w-loafers/w3.webp';
import w4 from '../assets/w-loafers/w4.webp';
import w5 from '../assets/w-loafers/w5.webp';
import w6 from '../assets/w-loafers/w6.webp';
import w7 from '../assets/w-loafers/w7.webp';
import w8 from '../assets/w-loafers/w8.webp';
import w9 from '../assets/w-loafers/w9.webp';
import w10 from '../assets/w-loafers/w10.webp';
import w11 from '../assets/w-loafers/w11.webp';
import w12 from '../assets/w-loafers/w12.webp';
import w13 from '../assets/w-loafers/w13.webp';
import w14 from '../assets/w-loafers/w14.webp';
import w15 from '../assets/w-loafers/w15.webp';
import w16 from '../assets/w-loafers/w16.webp';
import w17 from '../assets/w-loafers/w17.webp';
import w18 from '../assets/w-loafers/w18.webp';
import w19 from '../assets/w-loafers/w19.webp';
import w20 from '../assets/w-loafers/w20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.2'; // Incremented due to data changes

const initialWLoafersData = [
    { id: 1301, brand: 'Yoho', name: 'Updated Loafer 1', gender: "Women's", price: 1699.00, image: w1, rating: 4.6, reviewCount: 3, description: 'New description for Updated Loafer 1 with enhanced comfort and style.' },
    { id: 1302, brand: 'vendoz', name: 'Updated Loafer 2', gender: "Women's", price: 2100.00, image: w2, rating: 4.3, reviewCount: 214, description: 'Fresh description for Updated Loafer 2 offering a modern and lightweight feel.' },
    { id: 1303, brand: 'Shoetopia', name: 'Updated Loafer 3', gender: "Women's", price: 899.00, discount: '25% OFF', discountPrice: 1599.25, image: w3, rating: 4.1, reviewCount: 127, description: 'Revised description for Updated Loafer 3 with a heritage design and durable comfort.' },
    { id: 1304, brand: 'Marc Loire', name: 'Updated Loafer 4', gender: "Women's", price: 1699.95, image: w4, rating: 4.9, reviewCount: 374, description: 'New details for Updated Loafer 4, a stylish and plush option for all-day wear.' },
    { id: 1305, brand: 'mochi', name: 'Updated Loafer 5', gender: "Women's", price: 1690.95, image: w5, rating: 1.9, reviewCount: 374, description: 'Refreshed description for Updated Loafer 5, blending vintage style with soft cushioning.' },
    { id: 1306, brand: 'Bata', name: 'Updated Loafer 6', gender: "Women's", price: 1300.00, image: w6, rating: 4.7, reviewCount: 512, description: 'Updated features for Updated Loafer 6, providing elegant comfort for daily use.' },
    { id: 1307, brand: 'Denill', name: 'Updated Loafer 7', gender: "Women's", price: 1900.00, image: w7, rating: 5.0, reviewCount: 620, description: 'New specifications for Updated Loafer 7, offering sophisticated style and lightweight comfort.' },
    { id: 1308, brand: 'XE Looks', name: 'Updated Loafer 8', gender: "Women's", price: 760.00, discount: '30% OFF', discountPrice: 1742.00, image: w8, rating: 4.6, reviewCount: 432, description: 'Revised details for Updated Loafer 8, combining flexible comfort with a modern design.' },
    { id: 1309, brand: 'Carlton London', name: 'Updated Loafer 9', gender: "Women's", price: 800.00, image: w9, rating: 4.5, reviewCount: 410, description: 'Fresh description for Updated Loafer 9, ensuring a breathable and sleek casual look.' },
    { id: 1310, brand: 'Shoetopia', name: 'Updated Loafer 10', gender: "Women's", price: 900.00, image: w10, rating: 4.2, reviewCount: 289, description: 'New features for Updated Loafer 10, offering a refined look with cushioned support.' },
    { id: 1311, brand: 'Yoho', name: 'Updated Loafer 11', gender: "Women's", price: 300.00, discount: '25% OFF', discountPrice: 1375.00, image: w11, rating: 4.4, reviewCount: 198, description: 'Updated details for Updated Loafer 11, providing lightweight comfort for casual outings.' },
    { id: 1312, brand: 'Padchin', name: 'Updated Loafer 12', gender: "Women's", price: 1000.00, image: w12, rating: 3.2, reviewCount: 175, description: 'Revised description for Updated Loafer 12, with a breathable design and elegant comfort.' },
    { id: 1313, brand: 'Hush Puppies', name: 'Updated Loafer 13', gender: "Women's", price: 1100.00, image: w13, rating: 4.1, reviewCount: 150, description: 'New specifications for Updated Loafer 13, offering sleek style and cushioned comfort.' },
    { id: 1314, brand: 'Van Heusen', name: 'Updated Loafer 14', gender: "Women's", price: 2100.00, image: w14, rating: 4.6, reviewCount: 98, description: 'Updated features for Updated Loafer 14, a polished and durable option for active wear.' },
    { id: 1315, brand: 'Marc Loire', name: 'Updated Loafer 15', gender: "Women's", price: 800.00, image: w15, rating: 4.7, reviewCount: 289, description: 'Revised details for Updated Loafer 15, providing a refined look with comfortable support.' },
    { id: 1316, brand: 'KRAFTER', name: 'Updated Loafer 16', gender: "Women's", price: 500.00, image: w16, rating: 2.8, reviewCount: 342, description: 'Fresh description for Updated Loafer 16, with a minimalist design and lightweight feel.' },
    { id: 1317, brand: 'CatBird', name: 'Updated Loafer 17', gender: "Women's", price: 1700.00, image: w17, rating: 5.0, reviewCount: 487, description: 'New specifications for Updated Loafer 17, a luxurious and plush choice for elegant occasions.' },
    { id: 1318, brand: 'Allen Solly', name: 'Updated Loafer 18', gender: "Women's", price: 1170.00, image: w18, rating: 4.9, reviewCount: 321, description: 'Updated features for Updated Loafer 18, a versatile and durable option for everyday wear.' },
    { id: 1319, brand: 'Inklenzo', name: 'Updated Loafer 19', gender: "Women's", price: 1600.00, image: w19, rating: 4.6, reviewCount: 233, description: 'Revised details for Updated Loafer 19, offering a smooth fit with cushioned support.' },
    { id: 1320, brand: 'ELLE', name: 'Updated Loafer 20', gender: "Women's", price: 1400.00, image: w20, rating: 1.5, reviewCount: 179, description: 'Fresh description for Updated Loafer 20, with a sleek design and lightweight comfort.' }
];
const WLoafersPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedWLoafer, setSelectedWLoafer] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [wLoafers, setWLoafers] = useState(() => {
    try {
      const savedWLoafers = localStorage.getItem('wLoafers');
      const savedVersion = localStorage.getItem('wLoafersVersion');
      console.log('WLoafersPage: Raw localStorage data:', savedWLoafers);
      console.log('WLoafersPage: Saved version:', savedVersion);
      if (savedWLoafers && savedVersion === INITIAL_DATA_VERSION) {
        const parsedWLoafers = JSON.parse(savedWLoafers);
        console.log('WLoafersPage: Parsed localStorage data:', parsedWLoafers);
        if (!Array.isArray(parsedWLoafers) || parsedWLoafers.length === 0) {
          console.log('WLoafersPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('wLoafers');
          localStorage.removeItem('wLoafersVersion');
          return initialWLoafersData;
        }
        const validWLoafers = parsedWLoafers.filter(wLoafer =>
          initialWLoafersData.some(initial => initial.id === wLoafer.id)
        );
        console.log('WLoafersPage: Valid w-loafers after filtering:', validWLoafers);
        if (validWLoafers.length === 0) {
          console.log('WLoafersPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('wLoafers');
          localStorage.removeItem('wLoafersVersion');
          return initialWLoafersData;
        }
        console.log('WLoafersPage: Loaded from localStorage:', validWLoafers);
        return validWLoafers.map(wLoafer => ({
          ...wLoafer,
          discountPrice: wLoafer.discount ? wLoafer.price * (1 - parseFloat(wLoafer.discount) / 100) : wLoafer.discountPrice,
        }));
      }
      console.log('WLoafersPage: Using initial data or version mismatch:', initialWLoafersData);
      localStorage.setItem('wLoafersVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialWLoafersData;
    } catch (error) {
      console.error('WLoafersPage: Error loading localStorage:', error);
      localStorage.removeItem('wLoafers');
      localStorage.removeItem('wLoafersVersion');
      return initialWLoafersData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save w-loafers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('wLoafers', JSON.stringify(wLoafers));
      localStorage.setItem('wLoafersVersion', INITIAL_DATA_VERSION);
      console.log('WLoafersPage: Saved to localStorage:', wLoafers);
    } catch (error) {
      console.error('WLoafersPage: Error saving to localStorage:', error);
    }
  }, [wLoafers]);

  const handleCardClick = (wLoafer) => {
    setSelectedWLoafer(wLoafer);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (wLoafer) => {
    const price = wLoafer.discountPrice || wLoafer.price;
    addToCart({
      id: wLoafer.id,
      name: `${wLoafer.brand} - ${wLoafer.name}`,
      price,
      image: wLoafer.image,
      quantity: selectedWLoafer ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedWLoafer(null);
  };

  const handleStarClick = (wLoaferId, rating) => {
    setTempRating((prev) => ({ ...prev, [wLoaferId]: rating }));
  };

  const handleRateWLoafer = (wLoaferId) => {
    const rating = tempRating[wLoaferId] || 0;
    if (rating === 0) return;

    setWLoafers((prevWLoafers) => {
      const updatedWLoafers = prevWLoafers.map((wLoafer) => {
        if (wLoafer.id === wLoaferId) {
          const newReviewCount = (wLoafer.reviewCount || 0) + 1;
          const currentRating = wLoafer.rating || 0;
          const newRating = ((currentRating * (wLoafer.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...wLoafer,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return wLoafer;
      });
      return updatedWLoafers;
    });

    setHasRated((prev) => ({ ...prev, [wLoaferId]: true }));
    setTempRating((prev) => ({ ...prev, [wLoaferId]: 0 }));
  };

  const renderStars = (rating, onRate = null, wLoaferId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(wLoaferId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedWLoafer) {
    const price = selectedWLoafer.discountPrice || selectedWLoafer.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedWLoafer.image}
              alt={selectedWLoafer.name}
              onError={(e) => {
                console.error('WLoafersPage: Image failed to load:', selectedWLoafer.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedWLoafer.brand}</h2>
            <h3>{selectedWLoafer.name}</h3>
            <p className="gender">{selectedWLoafer.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedWLoafer.discountPrice && (
                <span className="original-price">
                  ₹{selectedWLoafer.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedWLoafer.rating ? (
                <>
                  {renderStars(selectedWLoafer.rating)} ({selectedWLoafer.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedWLoafer.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedWLoafer)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedWLoafer.id] || 0, handleStarClick, selectedWLoafer.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateWLoafer(selectedWLoafer.id)}
                  disabled={!tempRating[selectedWLoafer.id]}
                >
                  Submit
                </button>
                {hasRated[selectedWLoafer.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no w-loafers are available
  if (wLoafers.length === 0) {
    return (
      <div className="pages-page">
        <h1>W-Loafers</h1>
        <p>No w-loafers available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Loafers</h1>
      <div className="pages-grid">
        {wLoafers.map((wLoafer) => {
          const price = wLoafer.discountPrice || wLoafer.price;
          return (
            <div className="pages-card" key={wLoafer.id} onClick={() => handleCardClick(wLoafer)}>
              <div className="image-container">
                <img
                  src={wLoafer.image}
                  alt={wLoafer.name}
                  onError={(e) => {
                    console.error('WLoafersPage: Image failed to load:', wLoafer.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{wLoafer.brand}</div>
                <div className="gender">{wLoafer.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {wLoafer.discountPrice && (
                    <span className="discount">₹{wLoafer.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {wLoafer.rating ? (
                    <span className="rating-numeric">
                      ★ {wLoafer.rating}/5 ({wLoafer.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(wLoafer);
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

export default WLoafersPage;