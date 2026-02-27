import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/sneakers/)
import s1 from '../assets/sneakers/s1.webp';
import s2 from '../assets/sneakers/s2.webp';
import s3 from '../assets/sneakers/s3.webp';
import s4 from '../assets/sneakers/s4.jpg';
import s5 from '../assets/sneakers/s5.webp';
import s6 from '../assets/sneakers/s6.jpg';
import s7 from '../assets/sneakers/s7.webp';
import s8 from '../assets/sneakers/s8.webp';
import s9 from '../assets/sneakers/s9.webp';
import s10 from '../assets/sneakers/s10.webp';
import s11 from '../assets/sneakers/s11.webp';
import s12 from '../assets/sneakers/s12.webp';
import s13 from '../assets/sneakers/s13.webp';
import s14 from '../assets/sneakers/s14.webp';
import s15 from '../assets/sneakers/s15.webp';
import s16 from '../assets/sneakers/s16.webp';
import s17 from '../assets/sneakers/s17.webp';
import s18 from '../assets/sneakers/s18.webp';
import s19 from '../assets/sneakers/s19.webp';
import s20 from '../assets/sneakers/s20.webp';
import s21 from '../assets/sneakers/s21.webp';
import s22 from '../assets/sneakers/s22.webp';
import s23 from '../assets/sneakers/s23.webp';
import s24 from '../assets/sneakers/s24.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '2.1'; // Increment this version when initialSneakersData changes

const initialSneakersData = [
{ id: 1001, brand: 'Skechers', name: 'Fresh Foam X', gender: "Men's", price: 1599.00, image: s1, rating: 4.5, reviewCount: 3, description: 'Skechers Fresh Foam X delivers plush cushioning and a responsive ride for everyday wear.' },
{ id: 1002, brand: 'jorden', name: 'Carbon X', gender: "Men's", price: 16000.00, image: s2, rating: 4.2, reviewCount: 214, description: 'Jordan Men WMNS Air 2 Retro-White/Varsity Red-Black-Dx4400-106-6.5Uk, Casual' },
{ id: 1003, brand: 'Nunn Bush', name: 'Classic Sneaker', gender: "Men's", price: 799.00, discount: '25% OFF', discountPrice: 1745.00, image: s3, rating: 4.0, reviewCount: 127, description: 'U.S. Polo Assn. Rally provides a versatile sneaker with durable traction.' },
{ id: 1004, brand: 'New Balance', name: 'FuelCell Rebel', gender: "Men's", price: 1599.95, image: s4, rating: 4.8, reviewCount: 374, description: 'New Balance FuelCell Rebel offers dynamic energy return and lightweight support for runners.' },
{ id: 1005, brand: 'U.S.polo', name: 'RS-X', gender: "Men's", price: 9990.95, image: s5, rating: 1.8, reviewCount: 374, description: 'U.S. Polo Assn. Rally provides a versatile sneaker with durable traction.' },
{ id: 1006, brand: 'New Balance', name: 'Fresh Foam More', gender: "Men's", price: 1200.00, image: s6, rating: 4.6, reviewCount: 512, description: 'New Balance Fresh Foam More provides maximum cushioning for a plush running experience.' },
{ id: 1007, brand: 'Sparx', name: 'Rush', gender: "Men's", price: 1800.00, image: s7, rating: 4.9, reviewCount: 620, description: 'Sparx Rush delivers lightweight durability and style for everyday sneaker needs.' },
{ id: 1008, brand: 'Asics', name: 'Gel-Nimbus', gender: "Men's", price: 1060.00, discount: '30% OFF', discountPrice: 2005.00, image: s8, rating: 4.5, reviewCount: 432, description: 'Asics Gel-Nimbus offers superior cushioning and stability for long-distance running.' },
{ id: 1009, brand: 'Bata', name: 'Flexi', gender: "Men's", price: 700.00, image: s9, rating: 4.4, reviewCount: 410, description: 'Bata Flexi provides a flexible and comfortable fit for casual sneaker enthusiasts.' },
{ id: 1010, brand: 'U.S. Polo Assn.', name: 'Trailblazer', gender: "Men's", price: 1800.00, image: s10, rating: 4.1, reviewCount: 289, description: 'U.S. Polo Assn. Trailblazer offers rugged style with cushioned support for outdoor wear.' },
{ id: 1011, brand: 'jorden', name: 'Ultraboost', gender: "Men's", price: 14500.00, image: s11, rating: 4.3, reviewCount: 198, description: 'Nike Mens Jordan Max Aura Running Shoes 5-White/Gym Red-Black-Dz4353-106-6Uk.' },
{ id: 1012, brand: 'Campus', name: 'Lite', gender: "Men's", price: 900.00, image: s12, rating: 3.1, reviewCount: 175, description: 'Campus Lite offers a lightweight design with breathable mesh for casual use.' },
{ id: 1013, brand: 'Nike', name: 'Air Zoom', gender: "Men's", price: 5000.00, image: s13, rating: 4.0, reviewCount: 150, description: 'Nike Air Zoom delivers dynamic cushioning and responsiveness for daily runners.' },
{ id: 1014, brand: 'Sparx', name: 'Sprint', gender: "Men's", price: 2000.00, image: s14, rating: 4.5, reviewCount: 98, description: 'Sparx Sprint provides a sleek design with durable support for active lifestyles.' },
{ id: 1015, brand: 'New Balance', name: 'Fresh Foam Tempo', gender: "Men's", price: 700.00, image: s15, rating: 4.6, reviewCount: 289, description: 'New Balance Fresh Foam Tempo offers a balanced ride for tempo runs and workouts.' },
{ id: 1016, brand: 'U.S.polo', name: 'Racer', gender: "Men's", price: 400.00, image: s16, rating: 2.7, reviewCount: 342, description: 'u.s.polo provides a sporty look with lightweight cushioning for casual wear.' },
{ id: 1017, brand: 'Bacca Bucci', name: 'Stride', gender: "Men's", price: 1600.00, image: s17, rating: 4.9, reviewCount: 487, description: 'Bacca Bucci Stride offers a stylish design with plush cushioning for comfort.' },
{ id: 1018, brand: 'U.S. Polo Assn.', name: 'Rally', gender: "Men's", price: 1070.00, image: s18, rating: 4.8, reviewCount: 321, description: 'U.S. Polo Assn. Rally provides a versatile sneaker with durable traction.' },
{ id: 1019, brand: 'Nike', name: 'React Infinity', gender: "Men's", price: 1500.00, image: s19, rating: 4.5, reviewCount: 233, description: 'Nike React Infinity offers responsive foam for a smooth and stable run.' },
{ id: 1020, brand: 'Nike', name: 'Nova', gender: "Men's", price: 7000.00, image: s20, rating: 1.4, reviewCount: 179, description: 'Nike Mens Air Jordan 1 Low Running Shoes' },
{ id: 1021, brand: 'Bacca bucci', name: 'Pulse', gender: "Men's", price: 1600.00, image: s21, rating: 4.9, reviewCount: 487, description: 'Bacca Bucci Stride offers a stylish design with plush cushioning for comfort.' },
{ id: 1022, brand: 'Puma', name: 'Dash', gender: "Men's", price: 2070.00, image: s22, rating: 4.8, reviewCount: 321, description: 'Puma Dash offers a dynamic design with responsive cushioning for speed.' },
{ id: 1023, brand: 'Addidas', name: 'Voyager', gender: "Men's", price: 1500.00, image: s23, rating: 4.5, reviewCount: 233, description: 'Addidas Voyager provides a rugged sneaker with all-terrain support.' },
{ id: 1024, brand: 'Killer', name: 'Blaze', gender: "Men's", price: 1300.00, image: s24, rating: 1.4, reviewCount: 179, description: 'Killer Blaze offers a striking design with lightweight comfort for casual use.' },
];


const SneakersPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedSneaker, setSelectedSneaker] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [sneakers, setSneakers] = useState(() => {
    try {
      const savedSneakers = localStorage.getItem('sneakers');
      const savedVersion = localStorage.getItem('sneakersVersion');
      console.log('SneakersPage: Raw localStorage data:', savedSneakers);
      console.log('SneakersPage: Saved version:', savedVersion);
      if (savedSneakers && savedVersion === INITIAL_DATA_VERSION) {
        const parsedSneakers = JSON.parse(savedSneakers);
        console.log('SneakersPage: Parsed localStorage data:', parsedSneakers);
        if (!Array.isArray(parsedSneakers) || parsedSneakers.length === 0) {
          console.log('SneakersPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('sneakers');
          localStorage.removeItem('sneakersVersion');
          return initialSneakersData;
        }
        const validSneakers = parsedSneakers.filter(sneaker =>
          initialSneakersData.some(initial => initial.id === sneaker.id)
        );
        console.log('SneakersPage: Valid sneakers after filtering:', validSneakers);
        if (validSneakers.length === 0) {
          console.log('SneakersPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('sneakers');
          localStorage.removeItem('sneakersVersion');
          return initialSneakersData;
        }
        console.log('SneakersPage: Loaded from localStorage:', validSneakers);
        return validSneakers.map(sneaker => ({
          ...sneaker,
          discountPrice: sneaker.discount ? sneaker.price * (1 - parseFloat(sneaker.discount) / 100) : sneaker.discountPrice,
        }));
      }
      console.log('SneakersPage: Using initial data or version mismatch:', initialSneakersData);
      localStorage.setItem('sneakersVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialSneakersData;
    } catch (error) {
      console.error('SneakersPage: Error loading localStorage:', error);
      localStorage.removeItem('sneakers');
      localStorage.removeItem('sneakersVersion');
      return initialSneakersData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save sneakers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('sneakers', JSON.stringify(sneakers));
      localStorage.setItem('sneakersVersion', INITIAL_DATA_VERSION);
      console.log('SneakersPage: Saved to localStorage:', sneakers);
    } catch (error) {
      console.error('SneakersPage: Error saving to localStorage:', error);
    }
  }, [sneakers]);

  const handleCardClick = (sneaker) => {
    setSelectedSneaker(sneaker);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (sneaker) => {
    const price = sneaker.discountPrice || sneaker.price;
    addToCart({
      id: sneaker.id,
      name: `${sneaker.brand} - ${sneaker.name}`,
      price,
      image: sneaker.image,
      quantity: selectedSneaker ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedSneaker(null);
  };

  const handleStarClick = (sneakerId, rating) => {
    setTempRating((prev) => ({ ...prev, [sneakerId]: rating }));
  };

  const handleRateSneaker = (sneakerId) => {
    const rating = tempRating[sneakerId] || 0;
    if (rating === 0) return;

    setSneakers((prevSneakers) => {
      const updatedSneakers = prevSneakers.map((sneaker) => {
        if (sneaker.id === sneakerId) {
          const newReviewCount = (sneaker.reviewCount || 0) + 1;
          const currentRating = sneaker.rating || 0;
          const newRating = ((currentRating * (sneaker.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...sneaker,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return sneaker;
      });
      return updatedSneakers;
    });

    setHasRated((prev) => ({ ...prev, [sneakerId]: true }));
    setTempRating((prev) => ({ ...prev, [sneakerId]: 0 }));
  };

  const renderStars = (rating, onRate = null, sneakerId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(sneakerId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedSneaker) {
    const price = selectedSneaker.discountPrice || selectedSneaker.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedSneaker.image}
              alt={selectedSneaker.name}
              onError={(e) => {
                console.error('SneakersPage: Image failed to load:', selectedSneaker.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedSneaker.brand}</h2>
            <h3>{selectedSneaker.name}</h3>
            <p className="gender">{selectedSneaker.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedSneaker.discountPrice && (
                <span className="original-price">
                  ₹{selectedSneaker.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedSneaker.rating ? (
                <>
                  {renderStars(selectedSneaker.rating)} ({selectedSneaker.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedSneaker.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedSneaker)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedSneaker.id] || 0, handleStarClick, selectedSneaker.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateSneaker(selectedSneaker.id)}
                  disabled={!tempRating[selectedSneaker.id]}
                >
                  Submit
                </button>
                {hasRated[selectedSneaker.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no sneakers are available
  if (sneakers.length === 0) {
    return (
      <div className="pages-page">
        <h1>Sneakers</h1>
        <p>No sneakers available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Sneakers</h1>
      <div className="pages-grid">
        {sneakers.map((sneaker) => {
          const price = sneaker.discountPrice || sneaker.price;
          return (
            <div className="pages-card" key={sneaker.id} onClick={() => handleCardClick(sneaker)}>
              <div className="image-container">
                <img
                  src={sneaker.image}
                  alt={sneaker.name}
                  onError={(e) => {
                    console.error('SneakersPage: Image failed to load:', sneaker.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{sneaker.brand}</div>
                <div className="gender">{sneaker.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {sneaker.discountPrice && (
                    <span className="discount">₹{sneaker.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {sneaker.rating ? (
                    <span className="rating-numeric">
                      ★ {sneaker.rating}/5 ({sneaker.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(sneaker);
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

export default SneakersPage;