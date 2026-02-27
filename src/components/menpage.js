import { Link } from 'react-router-dom';
import './MenShoes.css';

const MenShoesPage = () => {
    return (
        <div className="menMenShoesPage">
            {/* Page Title */}
            <div className="menContainer">
                <h1 className="menPageTitle">Men's Shoes Collection</h1>
            </div>

            {/* Main Image Banner (Full Width) */}
            <div className="menContainer">
                <div className="menMainBanner">
                    <Link to="/sneakers-page" className="menLargeBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/81wB8r8ua3L.jpg"
                            alt="Stylish Shoes for Men"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menLargeBannerTitle">Stylish Shoes<br />for Men</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Section Heading */}
            <div className="menContainer">
                <h2 className="menSectionHeading">Explore Our Categories</h2>
            </div>

            {/* Top Section (Image Banners) */}
            <div className="menContainer">
                <div className="menTopSectionGrid">
                    {/* Medium Image Banner */}
                    <Link to="/boots" className="menSmallerBanner">
                        <img
                            src="https://www.beckettsimonon.com/cdn/shop/files/color_tan_1_williamson_boots.jpg?v=1724883741&width={width}"
                            alt="Boots"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menMediumBannerTitle">Boots</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>

                    {/* Small Image Banner */}
                    <Link to="/m-crocs" className="menSmallBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/7172xhIyUGL.jpg"
                            alt="Crocs"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menSmallBannerTitle">Crocs</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/m-loafers" className="menSmallBanner">
                        <img
                            src="https://www.rockport.com/cdn/shop/files/6a35434b5fbf517cc1dea6a55a23dcb58f71ee81.jpg?v=1737124942"
                            alt="Loafers"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menSmallBannerTitle">Loafers</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/m-sandels" className="menSmallBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/714o1KigT8L.jpg"
                            alt="Sandels"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menSmallBannerTitle">Sandels</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/m-slides" className="menSmallBanner">
                        <img
                            src="https://cdn.media.amplience.net/i/scvl/110821_225945_1?fmt=auto&w=640"
                            alt="Slides"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menSmallBannerTitle">Slides</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/m-sports" className="menSmallBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/71iY1W0s+oL.jpg"
                            alt="Sports"
                            className="menBannerImage"
                        />
                        <div className="menBannerContent">
                            <h2 className="menSmallBannerTitle">Sports</h2>
                            <button className="menShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                </div>
            </div>      
        </div>
    );
};

export default MenShoesPage;