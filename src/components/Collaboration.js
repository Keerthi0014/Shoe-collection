import React from 'react';
import './Collaboration.css';

const brands = [
  {
    id: 1,
    name: 'Nike',
    image: 'https://i.pinimg.com/originals/ba/72/91/ba729130dd85f277b06ef75388c3e608.jpg',
    description: 'Nike leads in athletic performance, delivering innovative footwear, apparel, and equipment for athletes worldwide.',
  },
  {
    id: 2,
    name: 'Puma',
    image: 'https://static.vecteezy.com/system/resources/thumbnails/010/994/431/small/puma-logo-black-symbol-with-name-clothes-design-icon-abstract-football-illustration-with-white-background-free-vector.jpg',
    description: 'Puma blends sport and style, offering bold, performance-driven athletic wear and streetwear.',
  },
  {
    id: 3,
    name: 'Crocs',
    image: 'https://i.pinimg.com/originals/ea/60/74/ea60744c06af3223272d38d7cbdca219.jpg',
    description: 'Crocs is renowned for lightweight, comfortable clogs and casual footwear with a focus on fun and versatility.',
  },
  {
    id: 4,
    name: 'Jorden',
    image: 'https://i.pinimg.com/originals/50/b4/47/50b447bf9923bf1de9273d7362f5c377.jpg',
    description: 'Jordan, a Nike icon, defines streetwear and basketball culture with premium sneakers and apparel.',
  },
  {
    id: 5,
    name: 'New Balance',
    image: 'https://i.pinimg.com/originals/81/48/26/814826b270e650185d4b9e11aa580569.jpg',
    description: 'New Balance combines performance and style, crafting high-quality athletic and lifestyle footwear.',
  },
  {
    id: 6,
    name: 'Skechers',
    image: 'https://logowik.com/content/uploads/images/skechers5769.logowik.com.webp',
    description: 'Skechers offers comfortable, stylish footwear for casual wear, fitness, and performance.',
  },
  {
    id: 7,
    name: 'U.S. Polo',
    image: 'https://i.pinimg.com/originals/65/7b/c1/657bc10b4bea04d73437977559dc4d29.jpg',
    description: 'U.S. Polo Assn. delivers classic, preppy apparel and accessories inspired by the sport of polo.',
  },
  {
    id: 8,
    name: 'H&M',
    image: 'https://i.pinimg.com/originals/9b/d2/d1/9bd2d187b9b295eb9f05e8deabe22bb0.jpg',
    description: 'H&M provides trendy, affordable fashion with a commitment to sustainability and accessibility.',
  },
  {
    id: 9,
    name: 'Under Armour',
    image: 'https://i.pinimg.com/originals/f2/9a/3e/f29a3e21bb1c57b4991b8b73c99504aa.jpg',
    description: 'Under Armour empowers athletes with high-performance sportswear and cutting-edge technology.',
  },
  {
    id: 10,
    name: 'Adidas',
    image: 'https://www.freepnglogos.com/uploads/adidas-logo-vector-png-19.png',
    description: 'Adidas merges sport and style, offering iconic footwear, apparel, and accessories for all.',
  },
  {
    id: 11,
    name: 'Reebok',
    image: 'https://images.seeklogo.com/logo-png/27/1/reebok-logo-png_seeklogo-272433.png?v=1962823055845778016',
    description: 'Reebok champions fitness and lifestyle with innovative sneakers and activewear.',
  },
  {
    id: 12,
    name: 'Hoka',
    image: 'https://logodix.com/logo/821695.png',
    description: 'Hoka designs cushioned, lightweight running shoes for athletes seeking comfort and performance.',
  },
  {
    id: 13,
    name: 'Bata',
    image: 'https://cdn.worldvectorlogo.com/logos/bata-63454.svg',
    description: 'Bata offers reliable, stylish footwear for everyday wear, blending tradition with modern design.',
  },
  {
    id: 14,
    name: 'Bacca Bucci',
    image: 'https://www.gorillacoupon.com/img/bacca-bucci.png',
    description: 'Bacca Bucci crafts trendy, youthful footwear with a focus on urban style and affordability.',
  },
  {
    id: 15,
    name: 'Gucci',
    image: 'https://static.toiimg.com/thumb/msid-106616095,imgsize-6690,width-400,resizemode-4/106616095.jpg',
    description: 'Gucci defines luxury fashion with bold, iconic designs in apparel, accessories, and footwear.',
  },
  {
    id: 16,
    name: 'Asics',
    image: 'https://cdn.worldvectorlogo.com/logos/asics-63985.svg',
    description: 'Asics delivers high-performance running and athletic shoes with advanced technology and comfort.',
  },
  {
    id: 17,
    name: 'Sparks',
    image: 'https://img.freepik.com/premium-vector/sparks-icon-logo-vector-illustration-template-design_658089-9781.jpg?semt=ais_hybrid&w=740',
    description: 'Sparks creates vibrant, affordable footwear for the modern, trend-conscious consumer.',
  },
  {
    id: 18,
    name: 'Woodland',
    image: 'https://i.pinimg.com/originals/71/06/2a/71062ad176afb5bc8f0260064b45a470.jpg',
    description: 'Woodland specializes in rugged, durable outdoor footwear and apparel for adventure enthusiasts.',
  },
  {
    id: 19,
    name: 'Liberty',
    image: 'https://i.pinimg.com/originals/e7/3e/03/e73e03bda040c0793b9cf5bbdbbb02d2.jpg',
    description: 'Liberty offers versatile, quality footwear for work, casual, and formal occasions.',
  },
  {
    id: 20,
    name: 'Campus',
    image: 'https://i.pinimg.com/originals/0e/7d/19/0e7d19a04dd482e56a436e69854943e2.jpg',
    description: 'Campus provides affordable, stylish athletic and casual shoes for the youth.',
  },
  {
    id: 21,
    name: 'Asian',
    image: 'https://images.yourstory.com/cs/images/companies/SPA1cyBA400x400-1606325761784.jpg?fm=auto&ar=1:1&mode=fill&fill=solid&fill-color=fff&format=auto&w=384&q=75',
    description: 'Asian delivers budget-friendly, durable footwear with a focus on comfort and style.',
  },
];

const BrandCard = ({ brand, index }) => {
  return (
    <div className="brand-card" style={{ animationDelay: `${0.1 * (index % 4 + 1)}s` }}>
      <div className="brand-image">
        <img src={brand.image} alt={brand.name} />
      </div>
      <div className="brand-details">
        <h3>{brand.name}</h3>
      </div>
      <div className="brand-description">
        <p>{brand.description}</p>
      </div>
    </div>
  );
};

const Collaboration = () => {
  return (
    <div className="collaboration-page">
      <h1 className="page-title">Our Collaborations</h1>
      <div className="brand-grid">
        {brands.map((brand, index) => (
          <BrandCard key={brand.id} brand={brand} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Collaboration;