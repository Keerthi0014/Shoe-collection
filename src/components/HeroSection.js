import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import './HeroSection.css';

// Main carousel images
const images = [
  'https://images.pexels.com/photos/1032109/pexels-photo-1032109.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?cs=srgb&dl=pexels-mnzoutfits-1598505.jpg&fm=jpg',
  'https://images.pexels.com/photos/10015169/pexels-photo-10015169.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  'https://images.pexels.com/photos/3682293/pexels-photo-3682293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  'https://images.pexels.com/photos/1909014/pexels-photo-1909014.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
];

// Collection data
const collections = [
  { name: "Men's Collection", discount: "Up to 30% OFF", link: "/menpage", image: 'https://media.istockphoto.com/id/695460988/photo/men-wearing-sneakers.jpg?s=612x612&w=0&k=20&c=VYm2v_XcKR7ti5knjx8A9AtPIKa-ncSDd8B9lxdPlmw=' },
  { name: "Women's Collection", discount: "Up to 40% OFF", link: "/womenpage", image: 'https://img.freepik.com/premium-photo/shot-woman-trying-shoes-while-shopping_590464-380.jpg?semt=ais_hybrid&w=740' },
  { name: "Kids' Collection", discount: "Up to 25% OFF", link: "/kidspage", image: 'https://t3.ftcdn.net/jpg/01/27/13/16/360_F_127131690_Q5FeoTAP1e71xk3Pw49swKgK63yboTD4.jpg' },
  { name: "Sports Collection", discount: "Up to 35% OFF", link: "/m-sports", image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
];

// Discount banner messages
const discountMessages = [
  "Get Up to 40% OFF on Women's Collection!",
  "Save 30% on Men's Collection Today!",
  "Kids' Collection - Up to 25% OFF!",
  "Sports Collection - Grab 35% OFF Now!",
  "Free Shipping on Orders Over $50!",
];

// Featured products
const featuredProducts = [
  { name: "Classic Sneakers", image: 'https://www.soleclassics.com/cdn/shop/files/AURORA_HF3216-102_PHCFH001-2000.jpg?v=1741795119&width=2000', link: "/sneakers-page" },
  { name: "Running Shoes", image: 'https://t3.ftcdn.net/jpg/00/65/04/26/360_F_65042676_CyZErVWCynmq5Bt0HChnaxCaht1Bw2ky.jpg', link: "/w-sports" },
  { name: "Casual Boots", image: 'https://reservedfootwear.com/cdn/shop/products/j8y7nurulltjkhqdahbn_600x.jpg?v=1736784275', link: "/Boots" },
  { name: "Elegent Heels", image: 'https://i.etsystatic.com/46051032/r/il/e7d7f6/5837314459/il_600x600.5837314459_mz96.jpg', link: "/w-heels" },
  { name: "Cozy Slippers", image: 'https://i.pinimg.com/originals/db/2f/0f/db2f0f852214a55f451a425362cf6e75.jpg', link: "/w-slipper" },
  { name: "Slides", image: 'https://hummel.net.in/cdn/shop/products/classic-men-grey-slider-3.jpg?v=1744384971&width=533', link: "/m-slides" },
  { name: "Casual Sandels", image: 'https://media.istockphoto.com/id/1328725289/photo/macro-details-pink-childrens-sandals-on-the-girls-feet-of-a-child-sitting-on-a-white-poured.jpg?s=612x612&w=0&k=20&c=_805cuxNuwfNIWh6zSyH1tUo3nOLNzromKoJ6xe2HgA=', link: "/k-sandels" },
  { name: "Comfort crocs", image: 'https://thumbs.dreamstime.com/b/editorial-image-foam-clog-crocs-children-shoes-light-background-product-american-company-popular-footwear-foam-clog-crocs-140879099.jpg', link: "/m-crocs" },
  { name: "Formal Oxford", image: 'https://xrayfootwear.com/cdn/shop/products/XRW2864_COGNAC_QUARTER_600x.jpg?v=1710279990', link: "/oxfords" },
  { name: "Premium Loafers", image: 'https://www.tresmode.com/cdn/shop/files/the-lativa-white-women-s-dress-loafers-tresmode-tresmode-1_1ac14da0-65cb-4ace-9cf8-32ded5daafce_1000x.jpg?v=1743770151', link: "/w-loafers" },
];

// Testimonials
const testimonials = [
  { text: "Amazing quality and super comfortable!", author: "chintu." },
  { text: "Best sneakers I've ever owned!", author: "bhanu..." },
  { text: "Fast shipping and great customer service.", author: "uma sai pavan." },
];

// Secure services
const secureServices = [
  { title: "Secure Payments", description: "Shop with confidence using our encrypted payment systems.", icon: "🔒" },
  { title: "Data Protection", description: "Your personal information is safe with our advanced security measures.", icon: "🛡️"},
  { title: "Trusted Delivery", description: "Reliable and secure shipping to ensure your order arrives safely.", icon: "🚚" },
];

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  // Main carousel effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Testimonial carousel effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextSlide = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);

  return (
    <section className="hero-section">
        <div className="slider-container">
          {images.map((image, index) => (
            <div
          key={index}
          className={`slide ${index === currentImageIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${image})` }}
            >
          <div className="hero-content">
            <h1 className="text-4xl md:text-5xl">Step Into Style</h1>
            <p className="text-lg md:text-xl mt-2">Turn every step into a fashion statement with the trendiest footwear of the season...</p>
          </div>
            </div>
          ))}
          <button className="arrow left-arrow" onClick={prevSlide}>❮</button>
          <button className="arrow right-arrow" onClick={nextSlide}>❯</button>
        </div>

        {/* Discount Banner */}
      <div className="discount-banner">
        <div className="marquee">
          {discountMessages.map((message, index) => (
            <span key={index} className="marquee-item">{message}</span>
          ))}
          {discountMessages.map((message, index) => (
            <span key={`duplicate-${index}`} className="marquee-item">{message}</span>
          ))}
        </div>
      </div>

      {/* Collections Section */}
      <div className="collections-container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">Explore Our Collections</h2>
        <div className="collections-grid">
          {collections.map((collection, index) => (
            <Link key={index} to={collection.link} className="collection-card">
              <div className="collection-image" style={{ backgroundImage: `url(${collection.image})` }}>
                <div className="discount-badge">{collection.discount}</div>
              </div>
              <div className="collection-info">
                <h3 className="text-xl font-semibold">{collection.name}</h3>
                <span className="explore-button">Explore Now</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="featured-products-container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map((product, index) => (
            <Link key={index} to={product.link} className="product-card">
              <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
              <div className="product-info">
                <h3 className="text-lg font-semibold">{product.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Safe & Secure Section */}
      <div className="secure-services-container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">Safe & Secure Shopping</h2>
        <div className="secure-services-grid">
          {secureServices.map((service, index) => (
            <Link key={index} to={service.link} className="secure-service-card">
              <div className="secure-service-icon">{service.icon}</div>
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="testimonial-container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">What Our Customers Say</h2>
        <div className="testimonial-slide">
          <p className="text-lg italic">"{testimonials[currentTestimonialIndex].text}"</p>
          <p className="text-gray-600 mt-2">— {testimonials[currentTestimonialIndex].author}</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;