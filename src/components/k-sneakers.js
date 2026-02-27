import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/ksneakers/)
import ks1 from '../assets/k-sneakers/ks1.webp';
import ks2 from '../assets/k-sneakers/ks2.webp';
import ks3 from '../assets/k-sneakers/ks3.webp';
import ks4 from '../assets/k-sneakers/ks4.webp';
import ks5 from '../assets/k-sneakers/ks5.webp';
import ks6 from '../assets/k-sneakers/ks6.webp';
import ks7 from '../assets/k-sneakers/ks7.webp';
import ks8 from '../assets/k-sneakers/ks8.webp';
import ks9 from '../assets/k-sneakers/ks9.webp';
import ks10 from '../assets/k-sneakers/ks10.webp';
import ks11 from '../assets/k-sneakers/ks11.webp';
import ks12 from '../assets/k-sneakers/ks12.webp';
import ks13 from '../assets/k-sneakers/ks13.webp';
import ks14 from '../assets/k-sneakers/ks14.webp';
import ks15 from '../assets/k-sneakers/ks15.webp';
import ks16 from '../assets/k-sneakers/ks16.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.1'; // Increment this version when initialKSneakersData changes

const initialKSneakersData = [
    { id: 401, brand: 'Asian', name: "Boy's Stride", gender: "Boy's", price: 1499.00, image: ks1, rating: 4.5, reviewCount: 3, description: 'Asian Stride offers a rugged and durable design with cushioned support for active boys.' },
    { id: 402, brand: 'Karzarman', name: "Girl's Riser", gender: "Girl's", price: 2100.00, image: ks2, rating: 4.2, reviewCount: 214, description: 'Karzarman Riser provides elegant lightweight cushioning and a trendy look for active girls.' },
    { id: 403, brand: 'Puma', name: "Boy's Heritage", gender: "Boy's", price: 50.00, discount: '25% OFF', discountPrice: 1245.00, image: ks3, rating: 4.0, reviewCount: 127, description: 'Puma Heritage delivers a bold classic sneaker design with robust support for boys.' },
    { id: 404, brand: 'Puma', name: "Girl's Ignite", gender: "Girl's", price: 1650.00, image: ks4, rating: 4.8, reviewCount: 374, description: 'Puma Ignite offers dynamic energy return and a sleek, stylish fit for girls.' },
    { id: 405, brand: 'Puma', name: "Boy's Retro Glide", gender: "Boy's", price: 1550.00, image: ks5, rating: 1.8, reviewCount: 374, description: 'Puma Retro Glide combines vintage style with cushioned comfort for boys.' },
    { id: 406, brand: 'Liberty', name: "Girl's Trailmaster", gender: "Girl's", price: 1300.00, image: ks6, rating: 4.6, reviewCount: 512, description: 'Liberty Trailmaster provides plush cushioning and a chic design for outdoor-loving girls.' },
    { id: 407, brand: 'Max', name: "Boy's Sprint", gender: "Boy's", price: 1750.00, image: ks7, rating: 4.9, reviewCount: 620, description: 'Max Sprint delivers lightweight durability and a sporty design for active boys.' },
    { id: 408, brand: 'Bacca Bucci', name: "Girl's Flex", gender: "Girl's", price: 100.00, discount: '30% OFF', discountPrice: 1445.00, image: ks8, rating: 4.5, reviewCount: 432, description: 'Bacca Bucci Flex offers flexible cushioning and stability with a feminine touch for girls.' },
    { id: 409, brand: 'Skechers', name: "Boy's Comfort", gender: "Boy's", price: 750.00, image: ks9, rating: 4.4, reviewCount: 410, description: 'Skechers Comfort provides a sturdy and breathable fit for casual boys.' },
    { id: 410, brand: 'Asian', name: "Girl's Explorer", gender: "Girl's", price: 850.00, image: ks10, rating: 4.1, reviewCount: 289, description: 'Asian Explorer offers a rugged yet stylish design with cushioned support for girls.' },
    { id: 411, brand: 'Campus', name: "Boy's Bounce", gender: "Boy's", price: 550.00, discount: '25% OFF', discountPrice: 1545.00, image: ks11, rating: 4.3, reviewCount: 198, description: 'Campus Bounce provides energy-returning cushioning for an active boy’s stride.' },
    { id: 412, brand: 'Aretto', name: "Girl's Air", gender: "Girl's", price: 950.00, image: ks12, rating: 3.1, reviewCount: 175, description: 'Aretto Air offers a lightweight design with breathable mesh for stylish girls.' },
    { id: 413, brand: 'Puma', name: "Boy's Pegasus", gender: "Boy's", price: 1050.00, image: ks13, rating: 4.0, reviewCount: 150, description: 'Puma Pegasus delivers dynamic cushioning and responsiveness for boys.' },
    { id: 414, brand: 'Bacca Bucci', name: "Girl's Rush", gender: "Girl's", price: 2100.00, image: ks14, rating: 4.5, reviewCount: 98, description: 'Bacca Bucci Rush provides a sleek design with durable support for active girls.' },
    { id: 415, brand: 'Amico', name: "Boy's Tempo", gender: "Boy's", price: 750.00, discount: '25% OFF', discountPrice: 1745.00, image: ks15, rating: 4.6, reviewCount: 289, description: 'Amico Tempo offers a balanced ride for tempo runs and workouts for boys.' },
    { id: 416, brand: 'Generic', name: "Girl's Speed", gender: "Girl's", price: 450.00, image: ks16, rating: 2.7, reviewCount: 342, description: 'Generic Speed provides a sporty look with lightweight cushioning for casual girls.' },
];

const KSneakersPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedKSneaker, setSelectedKSneaker] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [ksneakers, setKSneakers] = useState(() => {
    try {
      const savedKSneakers = localStorage.getItem('ksneakers');
      const savedVersion = localStorage.getItem('ksneakersVersion');
      console.log('KSneakersPage: Raw localStorage data:', savedKSneakers);
      console.log('KSneakersPage: Saved version:', savedVersion);
      if (savedKSneakers && savedVersion === INITIAL_DATA_VERSION) {
        const parsedKSneakers = JSON.parse(savedKSneakers);
        console.log('KSneakersPage: Parsed localStorage data:', parsedKSneakers);
        if (!Array.isArray(parsedKSneakers) || parsedKSneakers.length === 0) {
          console.log('KSneakersPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('ksneakers');
          localStorage.removeItem('ksneakersVersion');
          return initialKSneakersData;
        }
        const validKSneakers = parsedKSneakers.filter(ksneaker =>
          initialKSneakersData.some(initial => initial.id === ksneaker.id)
        );
        console.log('KSneakersPage: Valid ksneakers after filtering:', validKSneakers);
        if (validKSneakers.length === 0) {
          console.log('KSneakersPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('ksneakers');
          localStorage.removeItem('ksneakersVersion');
          return initialKSneakersData;
        }
        console.log('KSneakersPage: Loaded from localStorage:', validKSneakers);
        return validKSneakers.map(ksneaker => ({
          ...ksneaker,
          discountPrice: ksneaker.discount ? ksneaker.price * (1 - parseFloat(ksneaker.discount) / 100) : ksneaker.discountPrice,
        }));
      }
      console.log('KSneakersPage: Using initial data or version mismatch:', initialKSneakersData);
      localStorage.setItem('ksneakersVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialKSneakersData;
    } catch (error) {
      console.error('KSneakersPage: Error loading localStorage:', error);
      localStorage.removeItem('ksneakers');
      localStorage.removeItem('ksneakersVersion');
      return initialKSneakersData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save ksneakers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ksneakers', JSON.stringify(ksneakers));
      localStorage.setItem('ksneakersVersion', INITIAL_DATA_VERSION);
      console.log('KSneakersPage: Saved to localStorage:', ksneakers);
    } catch (error) {
      console.error('KSneakersPage: Error saving to localStorage:', error);
    }
  }, [ksneakers]);

  const handleCardClick = (ksneaker) => {
    setSelectedKSneaker(ksneaker);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (ksneaker) => {
    const price = ksneaker.discountPrice || ksneaker.price;
    addToCart({
      id: ksneaker.id,
      name: `${ksneaker.brand} - ${ksneaker.name}`,
      price,
      image: ksneaker.image,
      quantity: selectedKSneaker ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedKSneaker(null);
  };

  const handleStarClick = (ksneakerId, rating) => {
    setTempRating((prev) => ({ ...prev, [ksneakerId]: rating }));
  };

  const handleRateKSneaker = (ksneakerId) => {
    const rating = tempRating[ksneakerId] || 0;
    if (rating === 0) return;

    setKSneakers((prevKSneakers) => {
      const updatedKSneakers = prevKSneakers.map((ksneaker) => {
        if (ksneaker.id === ksneakerId) {
          const newReviewCount = (ksneaker.reviewCount || 0) + 1;
          const currentRating = ksneaker.rating || 0;
          const newRating = ((currentRating * (ksneaker.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...ksneaker,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return ksneaker;
      });
      return updatedKSneakers;
    });

    setHasRated((prev) => ({ ...prev, [ksneakerId]: true }));
    setTempRating((prev) => ({ ...prev, [ksneakerId]: 0 }));
  };

  const renderStars = (rating, onRate = null, ksneakerId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(ksneakerId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedKSneaker) {
    const price = selectedKSneaker.discountPrice || selectedKSneaker.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedKSneaker.image}
              alt={selectedKSneaker.name}
              onError={(e) => {
                console.error('KSneakersPage: Image failed to load:', selectedKSneaker.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedKSneaker.brand}</h2>
            <h3>{selectedKSneaker.name}</h3>
            <p className="gender">{selectedKSneaker.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedKSneaker.discountPrice && (
                <span className="original-price">
                  ₹{selectedKSneaker.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedKSneaker.rating ? (
                <>
                  {renderStars(selectedKSneaker.rating)} ({selectedKSneaker.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedKSneaker.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedKSneaker)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedKSneaker.id] || 0, handleStarClick, selectedKSneaker.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateKSneaker(selectedKSneaker.id)}
                  disabled={!tempRating[selectedKSneaker.id]}
                >
                  Submit
                </button>
                {hasRated[selectedKSneaker.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no ksneakers are available
  if (ksneakers.length === 0) {
    return (
      <div className="pages-page">
        <h1>Sneakers</h1>
        <p>No ksneakers available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Sneakers</h1>
      <div className="pages-grid">
        {ksneakers.map((ksneaker) => {
          const price = ksneaker.discountPrice || ksneaker.price;
          return (
            <div className="pages-card" key={ksneaker.id} onClick={() => handleCardClick(ksneaker)}>
              <div className="image-container">
                <img
                  src={ksneaker.image}
                  alt={ksneaker.name}
                  onError={(e) => {
                    console.error('KSneakersPage: Image failed to load:', ksneaker.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{ksneaker.brand}</div>
                <div className="gender">{ksneaker.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {ksneaker.discountPrice && (
                    <span className="discount">₹{ksneaker.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {ksneaker.rating ? (
                    <span className="rating-numeric">
                      ★ {ksneaker.rating}/5 ({ksneaker.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(ksneaker);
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

export default KSneakersPage;