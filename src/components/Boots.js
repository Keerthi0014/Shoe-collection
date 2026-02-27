import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/boots/)
import b1 from '../assets/boots/b1.jpg';
import b2 from '../assets/boots/b2.jpg';
import b3 from '../assets/boots/b3.jpg';
import b4 from '../assets/boots/b4.jpg';
import b5 from '../assets/boots/b5.jpg';
import b6 from '../assets/boots/b6.jpg';
import b7 from '../assets/boots/b7.jpg';
import b8 from '../assets/boots/b8.webp';
import b9 from '../assets/boots/b9.jpg';
import b10 from '../assets/boots/b10.jpg';
import b11 from '../assets/boots/b11.jpg';
import b12 from '../assets/boots/b12.jpg';
import b13 from '../assets/boots/b13.jpg';
import b14 from '../assets/boots/b14.jpg';
import b15 from '../assets/boots/b15.jpg';
import b16 from '../assets/boots/b16.webp';
import b17 from '../assets/boots/b17.webp';
import b18 from '../assets/boots/b18.webp';
import b19 from '../assets/boots/b19.webp';
import b20 from '../assets/boots/b20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '2.1'; // Increment this version when initialBootsData changes

const initialBootsData = [
  { id: 1, brand: 'Rockport', name: 'FuelCell', gender: "Men's", price: 1599.00, image: b1, rating: 4.5, reviewCount: 3, description: 'Make sure you\'re ready to take on anything in the rugged charm of these Rockport® Rugged Bucks Waterproof Boot.' },
  { id: 2, brand: 'Dunham', name: 'Skyward X', gender: "Men's", price: 2000.00, image: b2, rating: 4.2, reviewCount: 214, description: 'Dunham Skyward X redefines your running experience with cutting-edge cushioning and stability, crafted for every pace.' },
  { id: 3, brand: 'Nunn Bush', name: 'Curry', gender: "Men's", price: 399.00, discount: '25% OFF', discountPrice: 1245.00, image: b3, rating: 4.0, reviewCount: 127, description: 'Nunn Bush Curry offers lightweight performance with excellent traction, built for quick cuts and speed.' },
  { id: 4, brand: 'Born', name: 'Ghost', gender: "Men's", price: 1599.95, image: b4, rating: 4.8, reviewCount: 374, description: 'Born Ghost brings soft cushioning and a smooth ride for all your training miles, loved by neutral runners.' },
  { id: 5, brand: 'Timberland', name: 'Ghost', gender: "Men's", price: 1590.95, image: b5, rating: 1.8, reviewCount: 374, description: 'Timberland Ghost brings soft cushioning and a smooth ride for all your training miles, loved by neutral runners.' },
  { id: 6, brand: 'florshim', name: 'zipperboot', gender: "Men's", price: 1200.00, image: b6, rating: 4.6, reviewCount: 512, description: 'Nike Air Zoom provides dynamic cushioning and responsiveness, ideal for daily runners.' },
  { id: 7, brand: 'soler', name: 'Ultraboost 22', gender: "Men's", price: 1800.00, image: b7, rating: 4.9, reviewCount: 620, description: 'Adidas Ultraboost 22 delivers energy return and comfort with every stride.' },
  { id: 8, brand: 'florshim', name: 'Fresh Foam 1080', gender: "Men's", price: 100.00, discount: '30% OFF', discountPrice: 1345.00,image: b8, rating: 4.5, reviewCount: 432, description: 'New Balance Fresh Foam 1080 offers luxurious cushioning and a smooth transition.' },
  { id: 9, brand: 'Ariat', name: 'Gel-Kayano ', gender: "Men's", price: 700.00, image: b9, rating: 4.4, reviewCount: 410, description: 'Asics Gel-Kayano 29 provides premium stability and long-distance comfort.' },
  { id: 10, brand: 'Timberland', name: 'Glycerin 20', gender: "Men's", price: 2000.00, image: b10, rating: 4.1, reviewCount: 289, description: 'Brooks Glycerin 20 features a plush fit with maximum softness for road running.' },
  { id: 11, brand: 'Born', name: 'HOVR Phantom', gender: "Men's", price: 500.00, discount: '25% OFF', discountPrice: 1505.00,image: b11, rating: 4.3, reviewCount: 198, description: 'Under Armour HOVR Phantom gives a zero-gravity feel to maintain energy return.' },
  { id: 12, brand: 'Toms', name: 'Go Run Razor', gender: "Men's", price: 900.00, image: b12, rating: 3.1, reviewCount: 175, description: 'Reebok Go Run Razor is lightweight with ULTRA FLIGHT cushioning for speed.' },
  { id: 13, brand: 'Reebok', name: 'Floatride Energy', gender: "Men's", price: 1000.00, image: b13, rating: 4.0, reviewCount: 150, description: 'Reebok Floatride Energy provides responsive cushioning for versatile workouts.' },
  { id: 14, brand: 'lebel', name: 'Montrail F.K.T.', gender: "Men's", price: 2000.00, image: b14, rating: 4.5, reviewCount: 98, description: 'Columbia Montrail F.K.T. delivers trail-ready traction and stability.' },
  { id: 15, brand: 'nunn Bush', name: 'Speedcross 6', gender: "Men's", price: 300.00, discount: '25% OFF', discountPrice: 995.00,image: b15, rating: 4.6, reviewCount: 289, description: 'Salomon Speedcross 6 features aggressive grip and precise foothold for trail runners.' },
  { id: 16, brand: 'skechers', name: 'Moab 3', gender: "Men's", price: 400.00, image: b16, rating: 2.7, reviewCount: 342, description: 'Skechers Go Run Razor is lightweight with ULTRA FLIGHT cushioning for speed.' },
  { id: 17, brand: 'Oboz', name: 'Bondi 8', gender: "Men's", price: 1600.00, image: b17, rating: 4.9, reviewCount: 487, description: ' One One Bondi 8 boasts ultra-plush cushioning for maximalists.' },
  { id: 18, brand: 'aadi', name: 'Endorphin Speed 3', gender: "Men's", price: 1070.00, image: b18, rating: 4.8, reviewCount: 321, description: 'Saucony Endorphin Speed 3 propels you forward with PWRRUNPB cushioning and SPEEDROLL technology.' },
  { id: 19, brand: 'Altra', name: 'Lone Peak 7', gender: "Men's", price: 1500.00, image: b19, rating: 4.5, reviewCount: 233, description: 'Altra Lone Peak 7 provides balanced cushioning and a natural foot shape for trail adventures.' },
  { id: 20, brand: 'Liberty', name: 'Velocity Nitro 2', gender: "Men's", price: 1300.00, image: b20, rating: 1.4, reviewCount: 179, description: 'liberty Velocity Nitro 2 brings responsive cushioning and a lightweight ride.' },
];

const BootsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedBoot, setSelectedBoot] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [boots, setBoots] = useState(() => {
    try {
      const savedBoots = localStorage.getItem('boots');
      const savedVersion = localStorage.getItem('bootsVersion');
      console.log('BootsPage: Raw localStorage data:', savedBoots);
      console.log('BootsPage: Saved version:', savedVersion);
      if (savedBoots && savedVersion === INITIAL_DATA_VERSION) {
        const parsedBoots = JSON.parse(savedBoots);
        console.log('BootsPage: Parsed localStorage data:', parsedBoots);
        if (!Array.isArray(parsedBoots) || parsedBoots.length === 0) {
          console.log('BootsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('boots');
          localStorage.removeItem('bootsVersion');
          return initialBootsData;
        }
        const validBoots = parsedBoots.filter(boot =>
          initialBootsData.some(initial => initial.id === boot.id)
        );
        console.log('BootsPage: Valid boots after filtering:', validBoots);
        if (validBoots.length === 0) {
          console.log('BootsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('boots');
          localStorage.removeItem('bootsVersion');
          return initialBootsData;
        }
        console.log('BootsPage: Loaded from localStorage:', validBoots);
        return validBoots.map(boot => ({
          ...boot,
          discountPrice: boot.discount ? boot.price * (1 - parseFloat(boot.discount) / 100) : boot.discountPrice,
        }));
      }
      console.log('BootsPage: Using initial data or version mismatch:', initialBootsData);
      localStorage.setItem('bootsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialBootsData;
    } catch (error) {
      console.error('BootsPage: Error loading localStorage:', error);
      localStorage.removeItem('boots');
      localStorage.removeItem('bootsVersion');
      return initialBootsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('boots', JSON.stringify(boots));
      localStorage.setItem('bootsVersion', INITIAL_DATA_VERSION);
      console.log('BootsPage: Saved to localStorage:', boots);
    } catch (error) {
      console.error('BootsPage: Error saving to localStorage:', error);
    }
  }, [boots]);

  const handleCardClick = (boot) => {
    setSelectedBoot(boot);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (boot) => {
    const price = boot.discountPrice || boot.price;
    addToCart({
      id: boot.id,
      name: `${boot.brand} - ${boot.name}`,
      price,
      image: boot.image,
      quantity: selectedBoot ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedBoot(null);
  };

  const handleStarClick = (bootId, rating) => {
    setTempRating((prev) => ({ ...prev, [bootId]: rating }));
  };

  const handleRateBoot = (bootId) => {
    const rating = tempRating[bootId] || 0;
    if (rating === 0) return;

    setBoots((prevBoots) => {
      const updatedBoots = prevBoots.map((boot) => {
        if (boot.id === bootId) {
          const newReviewCount = (boot.reviewCount || 0) + 1;
          const currentRating = boot.rating || 0;
          const newRating = ((currentRating * (boot.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating boot ID ${bootId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...boot,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return boot;
      });
      return updatedBoots;
    });

    setHasRated((prev) => ({ ...prev, [bootId]: true }));
    setTempRating((prev) => ({ ...prev, [bootId]: 0 }));
  };

  const renderStars = (rating, onRate = null, bootId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(bootId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedBoot) {
    const price = selectedBoot.discountPrice || selectedBoot.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedBoot.image}
              alt={selectedBoot.name}
              onError={(e) => {
                console.error('BootsPage: Image failed to load:', selectedBoot.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedBoot.brand}</h2>
            <h3>{selectedBoot.name}</h3>
            <p className="gender">{selectedBoot.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedBoot.discountPrice && (
                <span className="original-price">
                  ₹{selectedBoot.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedBoot.rating ? (
                <>
                  {renderStars(selectedBoot.rating)} ({selectedBoot.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedBoot.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedBoot)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedBoot.id] || 0, handleStarClick, selectedBoot.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateBoot(selectedBoot.id)}
                  disabled={!tempRating[selectedBoot.id]}
                >
                  Submit
                </button>
                {hasRated[selectedBoot.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (boots.length === 0) {
    return (
      <div className="pages-page">
        <h1>Boots</h1>
        <p>No boots available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Boots</h1>
      <div className="pages-grid">
        {boots.map((boot) => {
          const price = boot.discountPrice || boot.price;
          return (
            <div className="pages-card" key={boot.id} onClick={() => handleCardClick(boot)}>
              <div className="image-container">
                <img
                  src={boot.image}
                  alt={boot.name}
                  onError={(e) => {
                    console.error('BootsPage: Image failed to load:', boot.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{boot.brand}</div>
                <div className="gender">{boot.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {boot.discountPrice && (
                    <span className="discount">₹{boot.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {boot.rating ? (
                    <span className="rating-numeric">
                      ★ {boot.rating}/5 ({boot.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(boot);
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

export default BootsPage;