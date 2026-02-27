import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/boots/)
import b1 from '../assets/w-booties/b1.webp';
import b2 from '../assets/w-booties/b2.webp';
import b3 from '../assets/w-booties/b3.webp';
import b4 from '../assets/w-booties/b4.webp';
import b5 from '../assets/w-booties/b5.webp';
import b6 from '../assets/w-booties/b6.webp';
import b7 from '../assets/w-booties/b7.webp';
import b8 from '../assets/w-booties/b8.webp';
import b9 from '../assets/w-booties/b9.webp';
import b10 from '../assets/w-booties/b10.webp';
import b11 from '../assets/w-booties/b11.webp';
import b12 from '../assets/w-booties/b12.webp';
import b13 from '../assets/w-booties/b13.webp';
import b14 from '../assets/w-booties/b14.webp';
import b15 from '../assets/w-booties/b15.webp';
import b16 from '../assets/w-booties/b16.webp';
import b17 from '../assets/w-booties/b17.webp';
import b18 from '../assets/w-booties/b18.webp';
import b19 from '../assets/w-booties/b19.webp';
import b20 from '../assets/w-booties/b20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '2.2'; // Increment this version when initialBootsData changes

const initialBootsData = [
    
    
        { id: 701, brand: 'Fausto', name: 'Lunar Petal', gender: "Women's", price: 1399.00,image: b1, rating: 4.8, reviewCount: 120, description: 'Fausto Lunar Petal offers a delicate design with cushioned comfort for women’s everyday elegance.' },
        { id: 702, brand: 'Evoltar', name: 'Blissful Step', gender: "Women's", price: 1650.00,image: b2, rating: 4.6, reviewCount: 110, description: 'Evoltar Blissful Step combines sleek style and supportive cushioning for women on the go.' },
        { id: 703, brand: 'XE looks', name: 'Stardust Glow', gender: "Women's", price: 199.00, discount: '25% OFF', discountPrice: 999.75, image: b3, rating: 4.3, reviewCount: 95, description: 'XE looks Stardust Glow adds a touch of sparkle with lightweight comfort for women’s casual outings.' },
        { id: 704, brand: 'Delize', name: 'Moonlit Grace', gender: "Women's", price: 1499.95, image: b4, rating: 4.9, reviewCount: 350, description: 'Delize Moonlit Grace offers plush cushioning and a stylish silhouette for women runners.' },
        { id: 705, brand: 'Ecetena', name: 'Floral Whisper', gender: "Women's", price: 1690.95, image: b5, rating: 2.0, reviewCount: 300, description: 'Ecetena Floral Whisper provides a soft, floral-inspired design with all-day comfort for women.' },
        { id: 706, brand: 'Vendoz', name: 'Elegant Zipper', gender: "Women's", price: 1100.00, image: b6, rating: 4.7, reviewCount: 480, description: 'Vendoz Elegant Zipper offers a chic look with responsive cushioning for women’s daily wear.' },
        { id: 707, brand: 'AVIRASA FASHION', name: 'Radiant Boost', gender: "Women's", price: 1900.00, image: b7, rating: 4.8, reviewCount: 590, description: 'AVIRASA Radiant Boost delivers vibrant energy and comfort for women with every step.' },
        { id: 708, brand: 'VENDOZ', name: 'SoftGlow 1080', gender: "Women's", price: 160.00, discount: '30% OFF', discountPrice: 1348.00, image: b8, rating: 4.6, reviewCount: 400, description: 'VENDOZ SoftGlow 1080 provides luxurious comfort with a feminine touch for women runners.' },
        { id: 709, brand: 'ARKER', name: 'Crystal Kayano', gender: "Women's", price: 750.00, image: b9, rating: 4.5, reviewCount: 380, description: 'ARKER Crystal Kayano offers stability and a sparkling design for women’s long-distance runs.' },
        { id: 710, brand: 'Ophelia', name: 'Velvet Bliss 20', gender: "Women's", price: 850.00, image: b10, rating: 4.2, reviewCount: 260, description: 'Ophelia Velvet Bliss 20 features a plush, elegant fit for women’s road running.' },
        { id: 711, brand: 'ALLEVIATER', name: 'Ethereal Phantom', gender: "Women's", price: 550.00, discount: '25% OFF', discountPrice: 1637.50, image: b11, rating: 4.4, reviewCount: 180, description: 'ALLEVIATER Ethereal Phantom offers a lightweight, dreamy feel for women’s active days.' },
        { id: 712, brand: 'SHOETOPIA', name: 'Swift Charm', gender: "Women's", price: 950.00, image: b12, rating: 3.3, reviewCount: 160, description: 'SHOETOPIA Swift Charm provides lightweight speed with a charming design for women.' },
        { id: 713, brand: 'Roadster', name: 'Petal Energy', gender: "Women's", price: 1050.00, image: b13, rating: 4.1, reviewCount: 140, description: 'Roadster Petal Energy offers responsive cushioning with a floral flair for women’s workouts.' },
        { id: 714, brand: 'Roadster', name: 'Trail Blossom', gender: "Women's", price: 2100.00, image: b14, rating: 4.6, reviewCount: 90, description: 'Roadster Trail Blossom ensures trail-ready traction with a feminine touch for women.' },
        { id: 715, brand: 'NAUTICA', name: 'StarCross 6', gender: "Women's", price: 750.00, discount: '25% OFF', discountPrice: 1787.50, image: b15, rating: 4.7, reviewCount: 270, description: 'NAUTICA StarCross 6 features bold grip and a stylish design for women trail runners.' },
        { id: 716, brand: 'El Paso', name: 'Dawn Glow 3', gender: "Women's", price: 450.00, image: b16, rating: 2.9, reviewCount: 320, description: 'El Paso Dawn Glow 3 offers a lightweight, glowing design with speed for women.' },
        { id: 717, brand: 'TRYME', name: 'Lush Bondi 8', gender: "Women's", price: 1700.00, image: b17, rating: 5.0, reviewCount: 460, description: 'TRYME Lush Bondi 8 provides ultra-plush comfort with a luxurious feel for women.' },
        { id: 718, brand: 'Kady', name: 'Sparkle Speed 3', gender: "Women's", price: 1170.00, image: b18, rating: 4.9, reviewCount: 300, description: 'Kady Sparkle Speed 3 offers dynamic cushioning and a sparkling look for women runners.' },
        { id: 719, brand: 'LA FASHUB', name: 'Bloom Peak 7', gender: "Women's", price: 1600.00, image: b19, rating: 4.6, reviewCount: 210, description: 'LA FASHUB Bloom Peak 7 provides natural cushioning and a floral design for women’s trails.' },
        { id: 720, brand: 'Roadster', name: 'Nitro Charm 2', gender: "Women's", price: 1400.00, image: b20, rating: 1.5, reviewCount: 160, description: 'Roadster Nitro Charm 2 offers a lightweight, charming ride for women with responsive cushioning.' }
      
      
];

const WBootsPage = () => {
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

export default WBootsPage;