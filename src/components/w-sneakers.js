import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/w-sneakers/)
import ws1 from '../assets/w-sneakers/ws1.webp';
import ws2 from '../assets/w-sneakers/ws2.webp';
import ws3 from '../assets/w-sneakers/ws3.webp';
import ws4 from '../assets/w-sneakers/ws4.webp';
import ws5 from '../assets/w-sneakers/ws5.webp';
import ws6 from '../assets/w-sneakers/ws6.webp';
import ws7 from '../assets/w-sneakers/ws7.webp';
import ws8 from '../assets/w-sneakers/ws8.webp';
import ws9 from '../assets/w-sneakers/ws9.webp';
import ws10 from '../assets/w-sneakers/ws10.webp';
import ws11 from '../assets/w-sneakers/ws11.webp';
import ws12 from '../assets/w-sneakers/ws12.webp';
import ws13 from '../assets/w-sneakers/ws13.webp';
import ws14 from '../assets/w-sneakers/ws14.webp';
import ws15 from '../assets/w-sneakers/ws15.webp';
import ws16 from '../assets/w-sneakers/ws16.webp';
import ws17 from '../assets/w-sneakers/ws17.webp';
import ws18 from '../assets/w-sneakers/ws18.webp';
import ws19 from '../assets/w-sneakers/ws19.webp';
import ws20 from '../assets/w-sneakers/ws20.webp';


// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.2'; // Increment this version when initialWSneakersData changes

const initialWSneakersData = [
  { id: 301, brand: 'Campus', name: 'Stride', gender: "Women's", price: 1599.00, image: ws1, rating: 4.5, reviewCount: 3, description: 'Campus Stride offers a durable and stylish design with cushioned comfort for daily wear.' },
{ id: 302, brand: 'Yoho', name: 'Riser', gender: "Women's", price: 2000.00, image: ws2, rating: 4.2, reviewCount: 214, description: 'Yoho Riser provides lightweight cushioning and a modern look for active lifestyles.' },
{ id: 303, brand: 'Asian', name: 'Heritage', gender: "Women's", price: 99.00, discount: '25% OFF', discountPrice: 1045.00, image: ws3, rating: 4.0, reviewCount: 127, description: 'Asian Heritage delivers a classic sneaker design with robust support for casual use.' },
{ id: 304, brand: 'Puma', name: 'Ignite', gender: "Women's", price: 1599.95, image: ws4, rating: 4.8, reviewCount: 374, description: 'Puma Ignite offers dynamic energy return and a sleek fit for runners.' },
{ id: 305, brand: 'Skechers', name: 'Retro Glide', gender: "Women's", price: 1590.95, image: ws5, rating: 1.8, reviewCount: 374, description: 'Skechers Retro Glide combines vintage style with cushioned comfort for street wear.' },
{ id: 306, brand: 'U.S. Polo Assn.', name: 'Trailmaster', gender: "Women's", price: 1200.00, image: ws6, rating: 4.6, reviewCount: 512, description: 'U.S. Polo Assn. Trailmaster provides plush cushioning and a rugged design for outdoor adventures.' },
{ id: 307, brand: 'Bata', name: 'Sprint', gender: "Women's", price: 1800.00, image: ws7, rating: 4.9, reviewCount: 620, description: 'Bata Sprint delivers lightweight durability and a sleek design for everyday wear.' },
{ id: 308, brand: 'Campus', name: 'Flex', gender: "Women's", price: 160.00, discount: '30% OFF', discountPrice: 1045.00, image: ws8, rating: 4.5, reviewCount: 432, description: 'Campus Flex offers flexible cushioning and stability for long-distance comfort.' },
{ id: 309, brand: 'Asian', name: 'Comfort', gender: "Women's", price: 700.00, image: ws9, rating: 4.4, reviewCount: 410, description: 'Asian Comfort provides a flexible and breathable fit for casual sneaker enthusiasts.' },
{ id: 310, brand: 'Shoetopia', name: 'Explorer', gender: "Women's", price: 800.00, image: ws10, rating: 4.1, reviewCount: 289, description: 'Shoetopia Explorer offers a rugged style with cushioned support for outdoor activities.' },
{ id: 311, brand: 'Sparx', name: 'Bounce', gender: "Women's", price: 500.00, discount: '25% OFF', discountPrice: 1545.00, image: ws11, rating: 4.3, reviewCount: 198, description: 'Sparx Bounce provides energy-returning cushioning for a responsive stride.' },
{ id: 312, brand: 'Shoetopia', name: 'Air', gender: "Women's", price: 900.00, image: ws12, rating: 3.1, reviewCount: 175, description: 'Shoetopia Air offers a lightweight design with breathable mesh for casual use.' },
{ id: 313, brand: 'Nike', name: 'Pegasus', gender: "Women's", price: 1000.00, image: ws13, rating: 4.0, reviewCount: 150, description: 'Nike Pegasus delivers dynamic cushioning and responsiveness for daily runners.' },
{ id: 314, brand: 'Vindoz', name: 'Rush', gender: "Women's", price: 2000.00, image: ws14, rating: 4.5, reviewCount: 98, description: 'Vindoz Rush provides a sleek design with durable support for active lifestyles.' },
{ id: 315, brand: 'U.S. Polo Assn.', name: 'Tempo', gender: "Women's", price: 300.00, discount: '25% OFF', discountPrice: 1645.00, image: ws15, rating: 4.6, reviewCount: 289, description: 'U.S. Polo Assn. Tempo offers a balanced ride for tempo runs and workouts.' },
{ id: 316, brand: 'Bata', name: 'Speed', gender: "Women's", price: 400.00, image: ws16, rating: 2.7, reviewCount: 342, description: 'Bata Speed provides a sporty look with lightweight cushioning for casual wear.' },
{ id: 317, brand: 'Mochi', name: 'Glide', gender: "Women's", price: 1600.00, image: ws17, rating: 4.9, reviewCount: 487, description: 'Mochi Glide offers a stylish design with plush cushioning for comfort.' },
{ id: 318, brand: 'Puma', name: 'Traction', gender: "Women's", price: 1070.00, image: ws18, rating: 4.8, reviewCount: 321, description: 'Puma Traction provides a versatile sneaker with durable traction.' },
{ id: 319, brand: 'New Balance', name: 'Fresh Foam', gender: "Women's", price: 1500.00, image: ws19, rating: 4.5, reviewCount: 233, description: 'New Balance Fresh Foam offers responsive foam for a smooth and stable run.' },
{ id: 320, brand: 'Skechers', name: 'Pulse', gender: "Women's", price: 1300.00, image: ws20, rating: 1.4, reviewCount: 179, description: 'Skechers Pulse delivers a sleek design with lightweight cushioning for style.' },
];

const WSneakersPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedWSneaker, setSelectedWSneaker] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [wSneakers, setWSneakers] = useState(() => {
    try {
      const savedWSneakers = localStorage.getItem('wSneakers');
      const savedVersion = localStorage.getItem('wSneakersVersion');
      console.log('WSneakersPage: Raw localStorage data:', savedWSneakers);
      console.log('WSneakersPage: Saved version:', savedVersion);
      if (savedWSneakers && savedVersion === INITIAL_DATA_VERSION) {
        const parsedWSneakers = JSON.parse(savedWSneakers);
        console.log('WSneakersPage: Parsed localStorage data:', parsedWSneakers);
        if (!Array.isArray(parsedWSneakers) || parsedWSneakers.length === 0) {
          console.log('WSneakersPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('wSneakers');
          localStorage.removeItem('wSneakersVersion');
          return initialWSneakersData;
        }
        const validWSneakers = parsedWSneakers.filter(wSneaker =>
          initialWSneakersData.some(initial => initial.id === wSneaker.id)
        );
        console.log('WSneakersPage: Valid w-sneakers after filtering:', validWSneakers);
        if (validWSneakers.length === 0) {
          console.log('WSneakersPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('wSneakers');
          localStorage.removeItem('wSneakersVersion');
          return initialWSneakersData;
        }
        console.log('WSneakersPage: Loaded from localStorage:', validWSneakers);
        return validWSneakers.map(wSneaker => ({
          ...wSneaker,
          discountPrice: wSneaker.discount ? wSneaker.price * (1 - parseFloat(wSneaker.discount) / 100) : wSneaker.discountPrice,
        }));
      }
      console.log('WSneakersPage: Using initial data or version mismatch:', initialWSneakersData);
      localStorage.setItem('wSneakersVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialWSneakersData;
    } catch (error) {
      console.error('WSneakersPage: Error loading localStorage:', error);
      localStorage.removeItem('wSneakers');
      localStorage.removeItem('wSneakersVersion');
      return initialWSneakersData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save w-sneakers to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('wSneakers', JSON.stringify(wSneakers));
      localStorage.setItem('wSneakersVersion', INITIAL_DATA_VERSION);
      console.log('WSneakersPage: Saved to localStorage:', wSneakers);
    } catch (error) {
      console.error('WSneakersPage: Error saving to localStorage:', error);
    }
  }, [wSneakers]);

  const handleCardClick = (wSneaker) => {
    setSelectedWSneaker(wSneaker);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (wSneaker) => {
    const price = wSneaker.discountPrice || wSneaker.price;
    addToCart({
      id: wSneaker.id,
      name: `${wSneaker.brand} - ${wSneaker.name}`,
      price,
      image: wSneaker.image,
      quantity: selectedWSneaker ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedWSneaker(null);
  };

  const handleStarClick = (wSneakerId, rating) => {
    setTempRating((prev) => ({ ...prev, [wSneakerId]: rating }));
  };

  const handleRateWSneaker = (wSneakerId) => {
    const rating = tempRating[wSneakerId] || 0;
    if (rating === 0) return;

    setWSneakers((prevWSneakers) => {
      const updatedWSneakers = prevWSneakers.map((wSneaker) => {
        if (wSneaker.id === wSneakerId) {
          const newReviewCount = (wSneaker.reviewCount || 0) + 1;
          const currentRating = wSneaker.rating || 0;
          const newRating = ((currentRating * (wSneaker.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...wSneaker,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return wSneaker;
      });
      return updatedWSneakers;
    });

    setHasRated((prev) => ({ ...prev, [wSneakerId]: true }));
    setTempRating((prev) => ({ ...prev, [wSneakerId]: 0 }));
  };

  const renderStars = (rating, onRate = null, wSneakerId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(wSneakerId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedWSneaker) {
    const price = selectedWSneaker.discountPrice || selectedWSneaker.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedWSneaker.image}
              alt={selectedWSneaker.name}
              onError={(e) => {
                console.error('WSneakersPage: Image failed to load:', selectedWSneaker.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedWSneaker.brand}</h2>
            <h3>{selectedWSneaker.name}</h3>
            <p className="gender">{selectedWSneaker.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedWSneaker.discountPrice && (
                <span className="original-price">
                  ₹{selectedWSneaker.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedWSneaker.rating ? (
                <>
                  {renderStars(selectedWSneaker.rating)} ({selectedWSneaker.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedWSneaker.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedWSneaker)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedWSneaker.id] || 0, handleStarClick, selectedWSneaker.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateWSneaker(selectedWSneaker.id)}
                  disabled={!tempRating[selectedWSneaker.id]}
                >
                  Submit
                </button>
                {hasRated[selectedWSneaker.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no w-sneakers are available
  if (wSneakers.length === 0) {
    return (
      <div className="pages-page">
        <h1>W-Sneakers</h1>
        <p>No w-sneakers available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Sneakers</h1>
      <div className="pages-grid">
        {wSneakers.map((wSneaker) => {
          const price = wSneaker.discountPrice || wSneaker.price;
          return (
            <div className="pages-card" key={wSneaker.id} onClick={() => handleCardClick(wSneaker)}>
              <div className="image-container">
                <img
                  src={wSneaker.image}
                  alt={wSneaker.name}
                  onError={(e) => {
                    console.error('WSneakersPage: Image failed to load:', wSneaker.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{wSneaker.brand}</div>
                <div className="gender">{wSneaker.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {wSneaker.discountPrice && (
                    <span className="discount">₹{wSneaker.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {wSneaker.rating ? (
                    <span className="rating-numeric">
                      ★ {wSneaker.rating}/5 ({wSneaker.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(wSneaker);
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

export default WSneakersPage;