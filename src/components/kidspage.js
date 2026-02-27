import { Link } from 'react-router-dom';
import './KidsShoesPage.css';

const KidsShoesPage = () => {
    return (
        <div className="kidsKidsShoesPage">
            {/* Page Title */}
            <div className="kidsContainer">
                <h1 className="kidsPageTitle">Kids' Shoes Collection</h1>
            </div>
            {/* Top Section (Image Banners) */}
            <div className="kidsContainer">
                <div className="kidsTopSectionGrid">
                    {/* Right Large Image Banner */}
                    <Link to="/k-sneakers" className="kidsLargeRightBanner">
                        <img
                            src="https://cdn.media.amplience.net/i/scvl/152236_371143_1?fmt=auto&w=640"
                            alt="Kids Sneakers"
                            className="kidsBannerImage"
                        />
                        <div className="kidsBannerContent">
                            <h2 className="kidsLargeBannerTitle">Sneakers</h2>
                            <button className="kidsShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>

                    {/* Left Small Image Banners */}
                    <div className="kidsLeftSmallBanners">
                        <Link to="/k-boots" className="kidsSmallBanner">
                            <img
                                src="https://cdn11.bigcommerce.com/s-s62r70/images/stencil/500x659/products/2224/4673/GEORGIA-G2048-KIDS-INSULATED-WP-OUTDOOR-BOOT__73227.1633969436.jpg?c=2"
                                alt="Kids Boots"
                                className="kidsBannerImage"
                            />
                            <div className="kidsBannerContent">
                                <h2 className="kidsSmallBannerTitle">Boots</h2>
                                <button className="kidsShopNowButton">SHOP NOW</button>
                            </div>
                        </Link>
                        <Link to="/k-sandals" className="kidsSmallBanner">
                            <img
                                src="https://m.media-amazon.com/images/I/71nSi-XcFBL.jpg"
                                alt="Kids Sandals"
                                className="kidsBannerImage"
                            />
                            <div className="kidsBannerContent">
                                <h2 className="kidsSmallBannerTitle">Sandals</h2>
                                <button className="kidsShopNowButton">SHOP NOW</button>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>      
        </div>
    );
};

export default KidsShoesPage;