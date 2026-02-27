import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// Image imports (ensure these files exist in src/assets/slides/)
import s1 from '../assets/m-slides/s1.webp';
import s2 from '../assets/m-slides/s2.webp';
import s3 from '../assets/m-slides/s3.webp';
import s4 from '../assets/m-slides/s4.webp';
import s5 from '../assets/m-slides/s5.webp';
import s6 from '../assets/m-slides/s6.webp';
import s7 from '../assets/m-slides/s7.webp';
import s8 from '../assets/m-slides/s8.webp';
import s9 from '../assets/m-slides/s9.webp';
import s10 from '../assets/m-slides/s10.webp';
import s11 from '../assets/m-slides/s11.webp';
import s12 from '../assets/m-slides/s12.webp';
import s13 from '../assets/m-slides/s13.webp';
import s14 from '../assets/m-slides/s14.webp';
import s15 from '../assets/m-slides/s15.webp';
import s16 from '../assets/m-slides/s16.webp';
import s17 from '../assets/m-slides/s17.webp';
import s18 from '../assets/m-slides/s18.webp';
import s19 from '../assets/m-slides/s19.webp';
import s20 from '../assets/m-slides/s20.webp';

// Version check to detect changes in initial data
const INITIAL_DATA_VERSION = '1.1'; // Increment this version when initialSlidesData changes

const initialSlidesData = [
    { id: 1601, brand: 'Puma', name: 'Cool Cat Slide', gender: "Men's", price: 1499.00, image: s1, rating: 4.5, reviewCount: 150, description: 'Puma Cool Cat slide, a classic for comfort and casual style.' },
    { id: 1602, brand: 'U.S. Polo Assn.', name: 'Signature Stripe Slide', gender: "Men's", price: 1299.00, image: s2, rating: 4.3, reviewCount: 130, description: 'U.S. Polo Assn. signature stripe slide offering a blend of style and comfort.' },
    { id: 1603, brand: 'JACK & JONES', name: 'Logo Print Pool Slide', gender: "Men's", price: 799.00, discount: '20% OFF', discountPrice: 1639.20, image: s3, rating: 4.1, reviewCount: 115, description: 'JACK & JONES logo print pool slide, perfect for leisure and relaxation.' },
    { id: 1604, brand: 'Adidas', name: 'Adilette Aqua Slide', gender: "Men's", price: 1299.95, image: s4, rating: 4.7, reviewCount: 320, description: 'Adidas Adilette Aqua slide, lightweight and comfortable for post-swim or casual wear.' },
    { id: 1605, brand: 'Reebok', name: 'Classic Slide', gender: "Men's", price: 1199.95, image: s5, rating: 3.8, reviewCount: 280, description: 'Reebok Classic slide, timeless design with a comfortable footbed.' },
    { id: 1606, brand: 'Adidas', name: 'Duramo Slide', gender: "Men's", price: 1099.00, image: s6, rating: 4.4, reviewCount: 450, description: 'Adidas Duramo slide, a durable and comfortable option for everyday use.' },
    { id: 1607, brand: 'Woodland', name: 'Leather Comfort Slide', gender: "Men's", price: 1799.00, image: s7, rating: 4.6, reviewCount: 550, description: 'Woodland leather comfort slide, offering a premium feel and lasting comfort.' },
    { id: 1608, brand: 'adidas', name: 'Adilette Comfort Plus Slide', gender: "Men's", price: 199.00, discount: '25% OFF', discountPrice: 1049.25, image: s8, rating: 4.5, reviewCount: 380, description: 'Adidas Adilette Comfort Plus slide, enhanced cushioning for superior comfort.' },
    { id: 1609, brand: 'JACK & JONES', name: 'Graphic Print Slide', gender: "Men's", price: 899.00, image: s9, rating: 4.2, reviewCount: 350, description: 'JACK & JONES graphic print slide, adding a stylish touch to your casual look.' },
    { id: 1610, brand: 'Puma', name: 'Leadcat Slide', gender: "Men's", price: 1299.00, image: s10, rating: 4.0, reviewCount: 240, description: 'Puma Leadcat slide, soft and comfortable for everyday wear.' },
    { id: 1611, brand: 'U.S. POLO', name: 'Contrast Logo Slide', gender: "Men's", price: 999.00, discount: '30% OFF', discountPrice: 1699.30, image: s11, rating: 4.3, reviewCount: 160, description: 'U.S. POLO contrast logo slide, simple and stylish for casual outings.' },
    { id: 1612, brand: 'Reebok', name: 'Beatnik Slide', gender: "Men's", price: 1099.00, image: s12, rating: 3.6, reviewCount: 140, description: 'Reebok Beatnik slide, a retro-inspired design with comfortable support.' },
    { id: 1613, brand: 'ASICS', name: 'Actibreeze 3D Slide', gender: "Men's", price: 1499.00, image: s13, rating: 4.0, reviewCount: 120, description: 'ASICS Actibreeze 3D slide, innovative design for enhanced breathability and comfort.' },
    { id: 1614, brand: 'RED TAPE', name: 'Casual Comfort Slide', gender: "Men's", price: 1399.00, image: s14, rating: 4.4, reviewCount: 80, description: 'RED TAPE casual comfort slide, easy to slip on with a comfortable feel.' },
    { id: 1615, brand: 'CAMPUS', name: 'Nitro Plus Slide', gender: "Men's", price: 699.00, discount: '25% OFF', discountPrice: 1524.25, image: s15, rating: 4.6, reviewCount: 250, description: 'CAMPUS Nitro Plus slide, sporty and comfortable for everyday activities.' },
    { id: 1616, brand: 'Nike', name: 'Victori One Slide', gender: "Men's", price: 1599.00, image: s16, rating: 2.7, reviewCount: 300, description: 'Nike Victori One slide, lightweight comfort with a bold logo.' },
    { id: 1617, brand: 'Flite', name: 'Ultra Comfort Slide', gender: "Men's", price: 599.00, image: s17, rating: 4.9, reviewCount: 430, description: 'Flite ultra comfort slide, providing exceptional cushioning for a relaxed feel.' },
    { id: 1618, brand: 'Puma', name: 'Cool Cat 2.0 Slide', gender: "Men's", price: 1399.00, image: s18, rating: 4.7, reviewCount: 280, description: 'Puma Cool Cat 2.0 slide, updated design with enhanced comfort.' },
    { id: 1619, brand: 'Sparx', name: 'Stylish Casual Slide', gender: "Men's", price: 999.00, image: s19, rating: 4.4, reviewCount: 190, description: 'Sparx stylish casual slide, a blend of modern design and comfort.' },
    { id: 1620, brand: 'ADIDAS', name: 'Adilette Boost Slide', gender: "Men's", price: 1699.00, image: s20, rating: 1.6, reviewCount: 140, description: 'Adidas Adilette Boost slide, responsive cushioning for ultimate comfort.' }
];

const SlidesPage = () => {
  const { addToCart } = useContext(CartContext);
  const [selectedSlide, setSelectedSlide] = useState(null);
  const [selectedSize, setSelectedSize] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [slides, setSlides] = useState(() => {
    try {
      const savedSlides = localStorage.getItem('slides');
      const savedVersion = localStorage.getItem('slidesVersion');
      console.log('SlidesPage: Raw localStorage data:', savedSlides);
      console.log('SlidesPage: Saved version:', savedVersion);
      if (savedSlides && savedVersion === INITIAL_DATA_VERSION) {
        const parsedSlides = JSON.parse(savedSlides);
        console.log('SlidesPage: Parsed localStorage data:', parsedSlides);
        if (!Array.isArray(parsedSlides) || parsedSlides.length === 0) {
          console.log('SlidesPage: Clearing empty or invalid localStorage data');
          localStorage.removeItem('slides');
          localStorage.removeItem('slidesVersion');
          return initialSlidesData;
        }
        const validSlides = parsedSlides.filter(slide =>
          initialSlidesData.some(initial => initial.id === slide.id)
        );
        console.log('SlidesPage: Valid slides after filtering:', validSlides);
        if (validSlides.length === 0) {
          console.log('SlidesPage: Clearing invalid localStorage data (no valid IDs)');
          localStorage.removeItem('slides');
          localStorage.removeItem('slidesVersion');
          return initialSlidesData;
        }
        console.log('SlidesPage: Loaded from localStorage:', validSlides);
        return validSlides.map(slide => ({
          ...slide,
          discountPrice: slide.discount ? slide.price * (1 - parseFloat(slide.discount) / 100) : slide.discountPrice,
        }));
      }
      console.log('SlidesPage: Using initial data or version mismatch:', initialSlidesData);
      localStorage.setItem('slidesVersion', INITIAL_DATA_VERSION); // Set version on initial load or mismatch
      return initialSlidesData;
    } catch (error) {
      console.error('SlidesPage: Error loading localStorage:', error);
      localStorage.removeItem('slides');
      localStorage.removeItem('slidesVersion');
      return initialSlidesData;
    }
  });
  const [tempRating, setTempRating] = useState({});
  const [hasRated, setHasRated] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem('slides', JSON.stringify(slides));
      localStorage.setItem('slidesVersion', INITIAL_DATA_VERSION);
      console.log('SlidesPage: Saved to localStorage:', slides);
    } catch (error) {
      console.error('SlidesPage: Error saving to localStorage:', error);
    }
  }, [slides]);

  const handleCardClick = (slide) => {
    setSelectedSlide(slide);
    setSelectedSize(5);
    setQuantity(1);
  };

  const handleAddToCartClick = (slide) => {
    const price = slide.discountPrice || slide.price;
    addToCart({
      id: slide.id,
      name: `${slide.brand} - ${slide.name}`,
      price,
      image: slide.image,
      quantity: selectedSlide ? quantity : 1,
      size: selectedSize,
    });
  };

  const handleBack = () => {
    setSelectedSlide(null);
  };

  const handleStarClick = (slideId, rating) => {
    setTempRating((prev) => ({ ...prev, [slideId]: rating }));
  };

  const handleRateSlide = (slideId) => {
    const rating = tempRating[slideId] || 0;
    if (rating === 0) return;

    setSlides((prevSlides) => {
      const updatedSlides = prevSlides.map((slide) => {
        if (slide.id === slideId) {
          const newReviewCount = (slide.reviewCount || 0) + 1;
          const currentRating = slide.rating || 0;
          const newRating = ((currentRating * (slide.reviewCount || 0) + rating) / newReviewCount).toFixed(1);
          console.log(`Rating slide ID ${slideId}: new rating ${newRating}, review count ${newReviewCount}`);
          return {
            ...slide,
            rating: parseFloat(newRating),
            reviewCount: newReviewCount,
          };
        }
        return slide;
      });
      return updatedSlides;
    });

    setHasRated((prev) => ({ ...prev, [slideId]: true }));
    setTempRating((prev) => ({ ...prev, [slideId]: 0 }));
  };

  const renderStars = (rating, onRate = null, slideId = null, interactive = false) => {
    const stars = [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate && onRate(slideId, star)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ));
    return <div className="stars">{stars}</div>;
  };

  if (selectedSlide) {
    const price = selectedSlide.discountPrice || selectedSlide.price;
    return (
      <div className="product-details-page">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
        <div className="product-container">
          <div className="product-image">
            <img
              src={selectedSlide.image}
              alt={selectedSlide.name}
              onError={(e) => {
                console.error('SlidesPage: Image failed to load:', selectedSlide.image);
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
          </div>
          <div className="product-info">
            <h2>{selectedSlide.brand}</h2>
            <h3>{selectedSlide.name}</h3>
            <p className="gender">{selectedSlide.gender}</p>
            <p className="price">
              ₹{price.toFixed(2)}{' '}
              {selectedSlide.discountPrice && (
                <span className="original-price">
                  ₹{selectedSlide.price.toFixed(2)} <span className="sale">Sale</span>
                </span>
              )}
            </p>
            <div className="rating">
              {selectedSlide.rating ? (
                <>
                  {renderStars(selectedSlide.rating)} ({selectedSlide.reviewCount} reviews)
                </>
              ) : (
                <p>No ratings yet</p>
              )}
            </div>
            <p className="description">{selectedSlide.description}</p>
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
              <button className="add-to-cart1" onClick={() => handleAddToCartClick(selectedSlide)}>
                Add to Cart
              </button>
              <div className="user-rating">
                <label>Rate this product:</label>
                {renderStars(tempRating[selectedSlide.id] || 0, handleStarClick, selectedSlide.id, true)}
                <button
                  className="submit-rating"
                  onClick={() => handleRateSlide(selectedSlide.id)}
                  disabled={!tempRating[selectedSlide.id]}
                >
                  Submit
                </button>
                {hasRated[selectedSlide.id] && <p>Thank you for your rating!🎉</p>}
              </div>
            </div>
            <p className="shipping">Shipping calculated at checkout.</p>
          </div>
        </div>
      </div>
    );
  }

  if (slides.length === 0) {
    return (
      <div className="pages-page">
        <h1>Slides</h1>
        <p>No slides available. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="pages-page">
      <h1>Slides</h1>
      <div className="pages-grid">
        {slides.map((slide) => {
          const price = slide.discountPrice || slide.price;
          return (
            <div className="pages-card" key={slide.id} onClick={() => handleCardClick(slide)}>
              <div className="image-container">
                <img
                  src={slide.image}
                  alt={slide.name}
                  onError={(e) => {
                    console.error('SlidesPage: Image failed to load:', slide.image);
                    e.target.src = 'https://via.placeholder.com/150';
                  }}
                />
              </div>
              <div className="details">
                <div className="name">{slide.brand}</div>
                <div className="gender">{slide.gender}</div>
                <div className="price">
                  ₹{price.toFixed(2)}
                  {slide.discountPrice && (
                    <span className="discount">₹{slide.price.toFixed(2)} Sale</span>
                  )}
                </div>
                <div className="rating">
                  {slide.rating ? (
                    <span className="rating-numeric">
                      ★ {slide.rating}/5 ({slide.reviewCount})
                    </span>
                  ) : (
                    <span>No ratings</span>
                  )}
                </div>
                <button
                  className="card-add-to-cart"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCartClick(slide);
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

export default SlidesPage;