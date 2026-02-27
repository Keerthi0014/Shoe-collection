import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/w-slippers/)
import s1 from '../assets/w-slippers/s1.webp';
import s2 from '../assets/w-slippers/s2.webp';
import s3 from '../assets/w-slippers/s3.webp';
import s4 from '../assets/w-slippers/s4.webp';
import s5 from '../assets/w-slippers/s5.webp';
import s6 from '../assets/w-slippers/s6.webp';
import s7 from '../assets/w-slippers/s7.webp';
import s8 from '../assets/w-slippers/s8.webp';
import s9 from '../assets/w-slippers/s9.webp';
import s10 from '../assets/w-slippers/s10.webp';
import s11 from '../assets/w-slippers/s11.webp';
import s12 from '../assets/w-slippers/s12.webp';
import s13 from '../assets/w-slippers/s13.webp';
import s14 from '../assets/w-slippers/s14.webp';
import s15 from '../assets/w-slippers/s15.webp';
import s16 from '../assets/w-slippers/s16.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.1'; // Increment this version when initialSlippersData changes

const initialSlippersData = [
    { id: 1201, brand: 'Bata', name: 'Lunar Comfort Slipper', gender: "Women's", price: 1499.00, image: s1, rating: 4.8, reviewCount: 200, description: 'Bata Lunar Comfort Slipper blends timeless style with plush cushioning for women’s everyday elegance.' },
    { id: 1202, brand: 'Bata', name: 'Blissful Ease Slipper', gender: "Women's", price: 1799.00, image: s2, rating: 4.6, reviewCount: 180, description: 'Bata Blissful Ease Slipper offers sleek design and superior comfort for women’s evening wear.' },
    { id: 1203, brand: 'Mochi', name: 'Stardust Charm Slipper', gender: "Women's", price: 899.00, discount: '25% OFF', discountPrice: 1674.25, image: s3, rating: 4.3, reviewCount: 120, description: 'Mochi Stardust Charm Slipper adds sparkle and lightweight comfort for women’s casual chic.' },
    { id: 1204, brand: 'Flite', name: 'Moonlit Soft Slipper', gender: "Women's", price: 1299.95, image: s4, rating: 4.7, reviewCount: 300, description: 'Flite Moonlit Soft Slipper provides plush cushioning and a trendy look for women’s relaxed style.' },
    { id: 1205, brand: 'KazarMax', name: 'Floral Breeze Slipper', gender: "Women's", price: 1599.95, image: s5, rating: 4.0, reviewCount: 220, description: 'KazarMax Floral Breeze Slipper features a floral design with all-day comfort for women’s casual wear.' },
    { id: 1206, brand: 'ORTHO JOY', name: 'Elegant Support Slipper', gender: "Women's", price: 1199.00, image: s6, rating: 4.5, reviewCount: 400, description: 'ORTHO JOY Elegant Support Slipper combines orthopedic support with chic style for women’s daily comfort.' },
    { id: 1207, brand: 'Bata', name: 'Radiant Glow Slipper', gender: "Women's", price: 1999.00, image: s7, rating: 4.9, reviewCount: 550, description: 'Bata Radiant Glow Slipper delivers vibrant design and lasting comfort for women’s sophisticated look.' },
    { id: 1208, brand: 'BEONZA', name: 'SoftGlow Luxe Slipper', gender: "Women's", price: 199.00, discount: '30% OFF', discountPrice: 1769.30, image: s8, rating: 4.4, reviewCount: 320, description: 'BEONZA SoftGlow Luxe Slipper offers luxurious comfort with a feminine touch for women’s evening style.' },
    { id: 1209, brand: 'Skechers', name: 'Crystal Comfort Slipper', gender: "Women's", price: 999.00, image: s9, rating: 4.7, reviewCount: 350, description: 'Skechers Crystal Comfort Slipper provides stability and a sparkling design for women’s casual outings.' },
    { id: 1210, brand: 'Mochi', name: 'Velvet Dream Slipper', gender: "Women's", price: 799.00, image: s10, rating: 4.2, reviewCount: 190, description: 'Mochi Velvet Dream Slipper features a plush, elegant fit for women’s relaxed evenings.' },
    { id: 1211, brand: 'Adiva', name: 'Ethereal Light Slipper', gender: "Women's", price: 599.00, discount: '25% OFF', discountPrice: 1449.25, image: s11, rating: 4.1, reviewCount: 150, description: 'Adiva Ethereal Light Slipper offers a lightweight, dreamy design for women’s stylish days.' },
    { id: 1212, brand: 'Flite', name: 'Swift Style Slipper', gender: "Women's", price: 899.00, image: s12, rating: 3.9, reviewCount: 130, description: 'Flite Swift Style Slipper provides lightweight elegance with a modern design for women.' },
    { id: 1213, brand: 'Puma', name: 'Petal Pulse Slipper', gender: "Women's", price: 1199.00, image: s13, rating: 4.4, reviewCount: 200, description: 'Puma Petal Pulse Slipper offers dynamic cushioning with a floral touch for women’s active casual wear.' },
    { id: 1214, brand: 'Doctor Health', name: 'Trail Bloom Slipper', gender: "Women's", price: 1899.00, image: s14, rating: 4.6, reviewCount: 100, description: 'Doctor Health Trail Bloom Slipper ensures orthopedic support with a feminine design for women’s comfort.' },
    { id: 1215, brand: 'Yoho', name: 'StarCross Trend Slipper', gender: "Women's", price: 699.00, discount: '25% OFF', discountPrice: 1524.25, image: s15, rating: 4.5, reviewCount: 270, description: 'Yoho StarCross Trend Slipper features bold style and a chic design for women’s evening elegance.' },
    { id: 1216, brand: 'Bata', name: 'Dawn Shine Slipper', gender: "Women's", price: 499.00, image: s16, rating: 3.8, reviewCount: 280, description: 'Bata Dawn Shine Slipper offers a lightweight, glowing design for women’s everyday sophistication.' },
];

const SlipperPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedSlipper, setSelectedSlipper] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [slippers, setSlippers] = useState(() => {
    try {
      const savedSlippers = localStorage.getItem('slippers');
      const savedVersion = localStorage.getItem('slippersVersion');
      console.log('SlipperPage: Raw localStorage data:', savedSlippers);
      console.log('SlipperPage: Saved version:', savedVersion);
      if (savedSlippers && savedVersion === INITIAL_DATA_VERSION) {
        const parsedSlippers = JSON.parse(savedSlippers);
        console.log('SlipperPage: Parsed localStorage data:', parsedSlippers);
        if (!Array.isArray(parsedSlippers) || parsedSlippers.length === 0) {
          console.log('SlipperPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('slippers');
          localStorage.removeItem('slippersVersion');
          return initialSlippersData;
        }
        const validSlippers = parsedSlippers.filter(slipper =>
          initialSlippersData.some(initial => initial.id === slipper.id)
        );
        console.log('SlipperPage: Valid slippers after filtering:', validSlippers);
        if (validSlippers.length === 0) {
          console.log('SlipperPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('slippers');
          localStorage.removeItem('slippersVersion');
          return initialSlippersData;
        }
        console.log('SlipperPage: Loaded from localStorage:', validSlippers);
        return validSlippers.map(slipper => ({
          ...slipper,
          discountPrice: slipper.discount ? slipper.price * (1 - parseFloat(slipper.discount) / 100) : slipper.discountPrice,
        }));
      }
      console.log('SlipperPage: Using initial data or version mismatch:', initialSlippersData);
      localStorage.setItem('slippersVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialSlippersData;
    } catch (error) {
      console.error('SlipperPage: Error loading localStorage:', error);
      localStorage.removeItem('slippers');
      localStorage.removeItem('slippersVersion');
      return initialSlippersData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('slippers', JSON.stringify(slippers));
      localStorage.setItem('slippersVersion', INITIAL_DATA_VERSION);
      console.log('SlipperPage: Saved to localStorage:', slippers);
    } catch (error) {
      console.error('SlipperPage: Error saving to localStorage:', error);
    }
  }, [slippers]);

  const handleCardClick = (slipper) => {
    setSelectedSlipper(slipper);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (slipper) => {
    const price = slipper.discountPrice || slipper.price;
    addToCart({
      id: slipper.id,
      name: `${slipper.brand} - ${slipper.name}`,
      price,
      image: slipper.image,
      quantity: selectedSlipper ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedSlipper(null);
  };

  const handleStarClick = (slipperId, rating) => {
    setTempRating((prev) => ({ ...prev, [slipperId]: rating }));
  };

  const handleRateSlipper = (slipperId) => {
    const rating = tempRating[slipperId] || 0;
    if (rating === 0) return;

    setSlippers((prevSlippers) => {
      const updatedSlippers = prevSlippers.map((slipper) => {
        if (slipper.id === slipperId) {
          const newReviewCount = (slipper.reviewCount || 0) + 1;
          const currentRating = slipper.rating || 0;
          const newRating = ((currentRating * (slipper.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating slipper ID ${slipperId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...slipper,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return slipper;
      });
      return updatedSlippers;
    });

    setHasRated((prev) => ({ ...prev, [slipperId]: true }));
    setTempRating((prev) => ({ ...prev, [slipperId]: 0 }));
  };

  const renderStars = (rating, onRate = null, slipperId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(slipperId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedSlipper) {
    const price = selectedSlipper.discountPrice || selectedSlipper.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedSlipper.image}
              alt={selectedSlipper.name}
              onError={(e) => {
                console.error('SlipperPage: Image failed to load:', selectedSlipper.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedSlipper.brand}</h2>
            <h3>{selectedSlipper.name}</h3>
            <p className="gender">{selectedSlipper.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedSlipper.discountPrice && (
                <span className="original-price">
                  ₹{selectedSlipper.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedSlipper.rating ? (
                <>
                  {renderStars(selectedSlipper.rating)} ({selectedSlipper.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedSlipper.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedSlipper)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedSlipper.id] || 0, handleStarClick, selectedSlipper.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateSlipper(selectedSlipper.id)}
                  disabled={!tempRating[selectedSlipper.id]}
                >
                  Submit
                </button>
                {hasRated[selectedSlipper.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (slippers.length === 0) {
    return (
      <div className="pages-page">
        <h1>Slippers</h1>
        <p>No slippers available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Slippers</h1>
      <div className="pages-grid">
        {slippers.map((slipper) => {
          const price = slipper.discountPrice || slipper.price;
          return (
            <div className="pages-card" key={slipper.id} onClick={() => handleCardClick(slipper)}>
              <div className="image-container">
                <img
                  src={slipper.image}
                  alt={slipper.name}
                  onError={(e) => {
                    console.error('SlipperPage: Image failed to load:', slipper.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{slipper.brand}</div>
                <div className="gender">{slipper.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {slipper.discountPrice && (
                    <span className="discount">₹{slipper.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {slipper.rating ? (
                    <span className="rating-numeric">
                      ★ {slipper.rating}/5 ({slipper.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(slipper);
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

export default SlipperPage;