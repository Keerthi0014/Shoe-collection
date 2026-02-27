import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/kboots/)
import b1 from '../assets/k-boots/b1.webp';
import b2 from '../assets/k-boots/b2.webp';
import b3 from '../assets/k-boots/b3.webp';
import b4 from '../assets/k-boots/b4.webp';
import b5 from '../assets/k-boots/b5.webp';
import b6 from '../assets/k-boots/b6.webp';
import b7 from '../assets/k-boots/b7.webp';
import b8 from '../assets/k-boots/b8.webp';
import b9 from '../assets/k-boots/b9.webp';
import b10 from '../assets/k-boots/b10.webp';
import b11 from '../assets/k-boots/b11.webp';
import b12 from '../assets/k-boots/b12.webp';
import b13 from '../assets/k-boots/b13.webp';
import b14 from '../assets/k-boots/b14.webp';
import b15 from '../assets/k-boots/b15.webp';
import b16 from '../assets/k-boots/b16.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.2 '; // Increment this version when initialKBootsData changes

const initialKBootsData = [
    { id: 601, brand: 'Rising wolf', name: "Boy's Rising Wolf Stride", gender: "Boy's", price: 1480.00, image: b1, rating: 4.5, reviewCount: 3, description: 'Rising Wolf Stride offers a rugged and durable sangle design with cushioned support for active boys.' },
    { id: 602, brand: 'RGK', name: "Girl's RGK Riser", gender: "Girl's", price: 2080.00, image: b2, rating: 4.2, reviewCount: 214, description: 'RGK Riser provides elegant lightweight cushioning and a trendy sangle look for active girls.' },
    { id: 603, brand: 'Siya', name: "Boy's Siya Heritage", gender: "Boy's", price: 180.00, discount: '25% OFF', discountPrice: 845.00, image: b3, rating: 4.0, reviewCount: 127, description: 'Siya Heritage delivers a bold classic sangle design with robust support for boys.' },
    { id: 604, brand: 'Siya', name: "Girl's Siya Ignite", gender: "Girl's", price: 1620.00, image: b4, rating: 4.8, reviewCount: 374, description: 'Siya Ignite offers dynamic energy return and a sleek, stylish sangle fit for girls.' },
    { id: 605, brand: 'King Swagger', name: "Boy's King Swagger Retro Glide", gender: "Boy's", price: 1530.00, image: b5, rating: 1.8, reviewCount: 374, description: 'King Swagger Retro Glide combines vintage style with cushioned comfort in a sangle for boys.' },
    { id: 606, brand: 'RGK', name: "Girl's RGK Trailmaster", gender: "Girl's", price: 1280.00, image: b6, rating: 4.6, reviewCount: 512, description: 'RGK Trailmaster provides plush cushioning and a chic sangle design for outdoor-loving girls.' },
    { id: 607, brand: 'siya', name: "Boy's siya Sprint", gender: "Boy's", price: 1720.00, image: b7, rating: 4.9, reviewCount: 620, description: 'siya Sprint delivers lightweight durability and a sporty sangle design for active boys.' },
    { id: 608, brand: 'Siys', name: "Girl's Siys Flex", gender: "Girl's", price: 80.00, discount: '30% OFF', discountPrice: 1045.00, image: b8, rating: 4.5, reviewCount: 432, description: 'Siys Flex offers flexible cushioning and stability with a feminine sangle touch for girls.' },
    { id: 609, brand: 'Barsache', name: "Boy's Barsache Comfort", gender: "Boy's", price: 720.00, image: b9, rating: 4.4, reviewCount: 410, description: 'Barsache Comfort provides a sturdy and breathable sangle fit for casual boys.' },
    { id: 610, brand: 'Long walk', name: "Girl's Long walk Explorer", gender: "Girl's", price: 820.00, image: b10, rating: 4.1, reviewCount: 289, description: 'Long walk Explorer offers a rugged yet stylish sangle design with cushioned support for girls.' },
    { id: 611, brand: 'Khadims', name: "Boy's Khadims Bounce", gender: "Boy's", price: 530.00, discount: '25% OFF', discountPrice: 1145.00, image: b11, rating: 4.3, reviewCount: 198, description: 'Khadims Bounce provides energy-returning cushioning in a sangle for an active boy’s stride.' },
    { id: 612, brand: 'Mukunda', name: "Girl's Mukunda Air", gender: "Girl's", price: 920.00, image: b12, rating: 3.1, reviewCount: 175, description: 'Mukunda Air offers a lightweight sangle design with breathable mesh for stylish girls.' },
    { id: 613, brand: 'Stefens', name: "Boy's Stefens Pegasus", gender: "Boy's", price: 1020.00, image: b13, rating: 4.0, reviewCount: 150, description: 'Stefens Pegasus delivers dynamic cushioning and responsiveness in a sangle for boys.' },
    { id: 614, brand: 'Tiny bugs', name: "Girl's Tiny bugs Rush", gender: "Girl's", price: 2080.00, image: b14, rating: 4.5, reviewCount: 98, description: 'Tiny bugs Rush provides a sleek sangle design with durable support for active girls.' },
    { id: 615, brand: 'Zixer', name: "Boy's Zixer Tempo", gender: "Boy's", price: 190.00, discount: '25% OFF', discountPrice: 905.00, image: b15, rating: 4.6, reviewCount: 289, description: 'Zixer Tempo offers a balanced ride in a sangle for tempo runs and workouts for boys.' },
    { id: 616, brand: 'Long walk', name: "Girl's Long walk Speed", gender: "Girl's", price: 420.00, image: b16, rating: 2.7, reviewCount: 342, description: 'Long walk Speed provides a sporty look with lightweight cushioning in a sangle for casual girls.' },
    
];

const KBootsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedKBoot, setSelectedKBoot] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [kboots, setKBoots] = useState(() => {
    try {
      const savedKBoots = localStorage.getItem('kboots');
      const savedVersion = localStorage.getItem('kbootsVersion');
      console.log('KBootsPage: Raw localStorage data:', savedKBoots);
      console.log('KBootsPage: Saved version:', savedVersion);
      if (savedKBoots && savedVersion === INITIAL_DATA_VERSION) {
        const parsedKBoots = JSON.parse(savedKBoots);
        console.log('KBootsPage: Parsed localStorage data:', parsedKBoots);
        if (!Array.isArray(parsedKBoots) || parsedKBoots.length === 0) {
          console.log('KBootsPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('kboots');
          localStorage.removeItem('kbootsVersion');
          return initialKBootsData;
        }
        const validKBoots = parsedKBoots.filter(kboot =>
          initialKBootsData.some(initial => initial.id === kboot.id)
        );
        console.log('KBootsPage: Valid kboots after filtering:', validKBoots);
        if (validKBoots.length === 0) {
          console.log('KBootsPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('kboots');
          localStorage.removeItem('kbootsVersion');
          return initialKBootsData;
        }
        console.log('KBootsPage: Loaded from localStorage:', validKBoots);
        return validKBoots.map(kboot => ({
          ...kboot,
          discountPrice: kboot.discount ? kboot.price * (1 - parseFloat(kboot.discount) / 100) : kboot.discountPrice,
        }));
      }
      console.log('KBootsPage: Using initial data or version mismatch:', initialKBootsData);
      localStorage.setItem('kbootsVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialKBootsData;
    } catch (error) {
      console.error('KBootsPage: Error loading localStorage:', error);
      localStorage.removeItem('kboots');
      localStorage.removeItem('kbootsVersion');
      return initialKBootsData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save kboots to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('kboots', JSON.stringify(kboots));
      localStorage.setItem('kbootsVersion', INITIAL_DATA_VERSION);
      console.log('KBootsPage: Saved to localStorage:', kboots);
    } catch (error) {
      console.error('KBootsPage: Error saving to localStorage:', error);
    }
  }, [kboots]);

  const handleCardClick = (kboot) => {
    setSelectedKBoot(kboot);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (kboot) => {
    const price = kboot.discountPrice || kboot.price;
    addToCart({
      id: kboot.id,
      name: `${kboot.brand} - ${kboot.name}`,
      price,
      image: kboot.image,
      quantity: selectedKBoot ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedKBoot(null);
  };

  const handleStarClick = (kbootId, rating) => {
    setTempRating((prev) => ({ ...prev, [kbootId]: rating }));
  };

  const handleRateKBoot = (kbootId) => {
    const rating = tempRating[kbootId] || 0;
    if (rating === 0) return;

    setKBoots((prevKBoots) => {
      const updatedKBoots = prevKBoots.map((kboot) => {
        if (kboot.id === kbootId) {
          const newReviewCount = (kboot.reviewCount || 0) + 1;
          const currentRating = kboot.rating || 0;
          const newRating = ((currentRating * (kboot.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...kboot,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return kboot;
      });
      return updatedKBoots;
    });

    setHasRated((prev) => ({ ...prev, [kbootId]: true }));
    setTempRating((prev) => ({ ...prev, [kbootId]: 0 }));
  };

  const renderStars = (rating, onRate = null, kbootId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star {star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(kbootId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedKBoot) {
    const price = selectedKBoot.discountPrice || selectedKBoot.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedKBoot.image}
              alt={selectedKBoot.name}
              onError={(e) => {
                console.error('KBootsPage: Image failed to load:', selectedKBoot.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedKBoot.brand}</h2>
            <h3>{selectedKBoot.name}</h3>
            <p className="gender">{selectedKBoot.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedKBoot.discountPrice && (
                <span className="original-price">
                  ₹{selectedKBoot.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedKBoot.rating ? (
                <>
                  {renderStars(selectedKBoot.rating)} ({selectedKBoot.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedKBoot.description}</p>
            <div className="size-selection">
              <label>Size</label>
              {[5, 6, 7, 8, 9, 10, 11].map((size) => (
                <button
                  key={size}
                  className={`size-button {selectedSize === size ? 'selected' : ''}`}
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedKBoot)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedKBoot.id] || 0, handleStarClick, selectedKBoot.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateKBoot(selectedKBoot.id)}
                  disabled={!tempRating[selectedKBoot.id]}
                >
                  Submit
                </button>
                {hasRated[selectedKBoot.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no kboots are available
  if (kboots.length === 0) {
    return (
      <div className="pages-page">
        <h1>Boots</h1>
        <p>No kboots available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Boots</h1>
      <div className="pages-grid">
        {kboots.map((kboot) => {
          const price = kboot.discountPrice || kboot.price;
          return (
            <div className="pages-card" key={kboot.id} onClick={() => handleCardClick(kboot)}>
              <div className="image-container">
                <img
                  src={kboot.image}
                  alt={kboot.name}
                  onError={(e) => {
                    console.error('KBootsPage: Image failed to load:', kboot.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{kboot.brand}</div>
                <div className="gender">{kboot.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {kboot.discountPrice && (
                    <span className="discount">₹{kboot.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {kboot.rating ? (
                    <span className="rating-numeric">
                      ★ {kboot.rating}/5 ({kboot.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(kboot);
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

export default KBootsPage;