import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/ksangles/)
import sa1 from '../assets/k-sandels/sa1.webp';
import sa2 from '../assets/k-sandels/sa2.webp';
import sa3 from '../assets/k-sandels/sa3.webp';
import sa4 from '../assets/k-sandels/sa4.webp';
import sa5 from '../assets/k-sandels/sa5.webp';
import sa6 from '../assets/k-sandels/sa6.webp';
import sa7 from '../assets/k-sandels/sa7.webp';
import sa8 from '../assets/k-sandels/sa8.webp';
import sa9 from '../assets/k-sandels/sa9.webp';
import sa10 from '../assets/k-sandels/sa10.webp';
import sa11 from '../assets/k-sandels/sa11.webp';
import sa12 from '../assets/k-sandels/sa12.webp';
import sa13 from '../assets/k-sandels/sa13.webp';
import sa14 from '../assets/k-sandels/sa14.webp';
import sa15 from '../assets/k-sandels/sa15.webp';
import sa16 from '../assets/k-sandels/sa16.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '2.2'; // Increment this version when initialKSanglesData changes

const initialKSanglesData = [
    { id: 501, brand: 'HOOH', name: "Boy's HOOH Stride", gender: "Boy's", price: 1450.00, image: sa1, rating: 4.5, reviewCount: 3, description: 'HOOH Stride offers a rugged and durable sangle design with cushioned support for active boys.' },
    { id: 502, brand: 'Shoetopia', name: "Girl's Shoetopia ", gender: "Girl's", price: 2050.00, image: sa2, rating: 4.2, reviewCount: 214, description: 'Shoetopia Riser provides elegant lightweight cushioning and a trendy sangle look for active girls.' },
    { id: 503, brand: 'Gigahertz', name: "Boy's Gigahertz ", gender: "Boy's", price: 400.00, discount: '25% OFF', discountPrice: 1450.00, image: sa3, rating: 4.0, reviewCount: 127, description: 'Gigahertz Heritage delivers a bold classic sangle design with robust support for boys.' },
    { id: 504, brand: 'Shoetopia', name: "Girl's Shoetopia", gender: "Girl's", price: 1600.00, image: sa4, rating: 4.8, reviewCount: 374, description: 'Shoetopia Ignite offers dynamic energy return and a sleek, stylish sangle fit for girls.' },
    { id: 505, brand: 'Bala', name: "Boy's Bala Retro", gender: "Boy's", price: 1500.00, image: sa5, rating: 1.8, reviewCount: 374, description: 'Bala Retro Glide combines vintage style with cushioned comfort in a sangle for boys.' },
    { id: 506, brand: 'RJ', name: "Girl's RJ Trailmaster", gender: "Girl's", price: 1250.00, image: sa6, rating: 4.6, reviewCount: 512, description: 'RJ Trailmaster provides plush cushioning and a chic sangle design for outdoor-loving girls.' },
    { id: 507, brand: 'Sketchers', name: "Boy's Sketchers ", gender: "Boy's", price: 1700.00, image: sa7, rating: 4.9, reviewCount: 620, description: 'Sketchers Sprint delivers lightweight durability and a sporty sangle design for active boys.' },
    { id: 508, brand: 'Bold', name: "Girl's Bold Flex", gender: "Girl's", price: 150.00, discount: '30% OFF', discountPrice: 1045.00, image: sa8, rating: 4.5, reviewCount: 432, description: 'Bold Flex offers flexible cushioning and stability with a feminine sangle touch for girls.' },
    { id: 509, brand: 'Coolz', name: "Boy's Coolz Comfort", gender: "Boy's", price: 700.00, image: sa9, rating: 4.4, reviewCount: 410, description: 'Coolz Comfort provides a sturdy and breathable sangle fit for casual boys.' },
    { id: 510, brand: 'Bubble gummer', name: "Girl's Bubble gummer", gender: "Girl's", price: 800.00, image: sa10, rating: 4.1, reviewCount: 289, description: 'Bubble gummer Explorer offers a rugged yet stylish sangle design with cushioned support for girls.' },
    { id: 511, brand: 'Khadims', name: "Boy's Khadims ", gender: "Boy's", price: 500.00, discount: '25% OFF', discountPrice: 1545.00, image: sa11, rating: 4.3, reviewCount: 198, description: 'Khadims Bounce provides energy-returning cushioning in a sangle for an active boy’s stride.' },
    { id: 512, brand: 'Toothes', name: "Girl's Toothes Air", gender: "Girl's", price: 900.00, image: sa12, rating: 3.1, reviewCount: 175, description: 'Toothes Air offers a lightweight sangle design with breathable mesh for stylish girls.' },
    { id: 513, brand: 'Bata', name: "Boy's Bata Pegasus", gender: "Boy's", price: 1000.00, image: sa13, rating: 4.0, reviewCount: 150, description: 'Bata Pegasus delivers dynamic cushioning and responsiveness in a sangle for boys.' },
    { id: 514, brand: 'Bubble gummer', name: "Girl's Bubble gummer ", gender: "Girl's", price: 2050.00, image: sa14, rating: 4.5, reviewCount: 98, description: 'Bubble gummer Rush provides a sleek sangle design with durable support for active girls.' },
    { id: 515, brand: 'liberty', name: "Boy's liberty Tempo", gender: "Boy's", price: 700.00, discount: '25% OFF', discountPrice: 1545.00, image: sa15, rating: 4.6, reviewCount: 289, description: 'liberty Tempo offers a balanced ride in a sangle for tempo runs and workouts for boys.' },
    { id: 516, brand: 'Hopscotch', name: "Girl's Hopscotch Speed", gender: "Girl's", price: 400.00, image: sa16, rating: 2.7, reviewCount: 342, description: 'Hopscotch Speed provides a sporty look with lightweight cushioning in a sangle for casual girls.' },
];

const KSanglesPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedKSangle, setSelectedKSangle] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [ksangles, setKSangles] = useState(() => {
    try {
      const savedKSangles = localStorage.getItem('ksangles');
      const savedVersion = localStorage.getItem('ksanglesVersion');
      console.log('KSanglesPage: Raw localStorage data:', savedKSangles);
      console.log('KSanglesPage: Saved version:', savedVersion);
      if (savedKSangles && savedVersion === INITIAL_DATA_VERSION) {
        const parsedKSangles = JSON.parse(savedKSangles);
        console.log('KSanglesPage: Parsed localStorage data:', parsedKSangles);
        if (!Array.isArray(parsedKSangles) || parsedKSangles.length === 0) {
          console.log('KSanglesPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('ksangles');
          localStorage.removeItem('ksanglesVersion');
          return initialKSanglesData;
        }
        const validKSangles = parsedKSangles.filter(ksangle =>
          initialKSanglesData.some(initial => initial.id === ksangle.id)
        );
        console.log('KSanglesPage: Valid ksangles after filtering:', validKSangles);
        if (validKSangles.length === 0) {
          console.log('KSanglesPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('ksangles');
          localStorage.removeItem('ksanglesVersion');
          return initialKSanglesData;
        }
        console.log('KSanglesPage: Loaded from localStorage:', validKSangles);
        return validKSangles.map(ksangle => ({
          ...ksangle,
          discountPrice: ksangle.discount ? ksangle.price * (1 - parseFloat(ksangle.discount) / 100) : ksangle.discountPrice,
        }));
      }
      console.log('KSanglesPage: Using initial data or version mismatch:', initialKSanglesData);
      localStorage.setItem('ksanglesVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialKSanglesData;
    } catch (error) {
      console.error('KSanglesPage: Error loading localStorage:', error);
      localStorage.removeItem('ksangles');
      localStorage.removeItem('ksanglesVersion');
      return initialKSanglesData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  // Save ksangles to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ksangles', JSON.stringify(ksangles));
      localStorage.setItem('ksanglesVersion', INITIAL_DATA_VERSION);
      console.log('KSanglesPage: Saved to localStorage:', ksangles);
    } catch (error) {
      console.error('KSanglesPage: Error saving to localStorage:', error);
    }
  }, [ksangles]);

  const handleCardClick = (ksangle) => {
    setSelectedKSangle(ksangle);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (ksangle) => {
    const price = ksangle.discountPrice || ksangle.price;
    addToCart({
      id: ksangle.id,
      name: `${ksangle.brand} - ${ksangle.name}`,
      price,
      image: ksangle.image,
      quantity: selectedKSangle ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedKSangle(null);
  };

  const handleStarClick = (ksangleId, rating) => {
    setTempRating((prev) => ({ ...prev, [ksangleId]: rating }));
  };

  const handleRateKSangle = (ksangleId) => {
    const rating = tempRating[ksangleId] || 0;
    if (rating === 0) return;

    setKSangles((prevKSangles) => {
      const updatedKSangles = prevKSangles.map((ksangle) => {
        if (ksangle.id === ksangleId) {
          const newReviewCount = (ksangle.reviewCount || 0) + 1;
          const currentRating = ksangle.rating || 0;
          const newRating = ((currentRating * (ksangle.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          return {
            ...ksangle,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return ksangle;
      });
      return updatedKSangles;
    });

    setHasRated((prev) => ({ ...prev, [ksangleId]: true }));
    setTempRating((prev) => ({ ...prev, [ksangleId]: 0 }));
  };

  const renderStars = (rating, onRate = null, ksangleId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(ksangleId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedKSangle) {
    const price = selectedKSangle.discountPrice || selectedKSangle.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedKSangle.image}
              alt={selectedKSangle.name}
              onError={(e) => {
                console.error('KSanglesPage: Image failed to load:', selectedKSangle.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedKSangle.brand}</h2>
            <h3>{selectedKSangle.name}</h3>
            <p className="gender">{selectedKSangle.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedKSangle.discountPrice && (
                <span className="original-price">
                  ₹{selectedKSangle.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedKSangle.rating ? (
                <>
                  {renderStars(selectedKSangle.rating)} ({selectedKSangle.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedKSangle.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedKSangle)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedKSangle.id] || 0, handleStarClick, selectedKSangle.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateKSangle(selectedKSangle.id)}
                  disabled={!tempRating[selectedKSangle.id]}
                >
                  Submit
                </button>
                {hasRated[selectedKSangle.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no ksangles are available
  if (ksangles.length === 0) {
    return (
      <div className="pages-page">
        <h1>Sandels</h1>
        <p>No ksangles available. Please try again later.</p>
      </div>
    );
  } 

  return (
    <div className="pages-page">
      <h1>Sandels</h1>
      <div className="pages-grid">
        {ksangles.map((ksangle) => {
          const price = ksangle.discountPrice || ksangle.price;
          return (
            <div className="pages-card" key={ksangle.id} onClick={() => handleCardClick(ksangle)}>
              <div className="image-container">
                <img
                  src={ksangle.image}
                  alt={ksangle.name}
                  onError={(e) => {
                    console.error('KSanglesPage: Image failed to load:', ksangle.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{ksangle.brand}</div>
                <div className="gender">{ksangle.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {ksangle.discountPrice && (
                    <span className="discount">₹{ksangle.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {ksangle.rating ? (
                    <span className="rating-numeric">
                      ★ {ksangle.rating}/5 ({ksangle.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(ksangle);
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

export default KSanglesPage;