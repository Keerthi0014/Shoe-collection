import { Link } from 'react-router-dom';
import './woMenShoes.css';

const WomenShoesPage = () => {
    return (
        <div className="womenWomenShoesPage">
            {/* Page Title */}
            <div className="womenContainer">
                <h1 className="womenPageTitle">Women's Shoes Collection</h1>
            </div>

            {/* Main Image Banner (Full Width) */}
            <div className="womenContainer">
                <div className="womenMainBanner">
                    <Link to="/w-sneakers" className="womenLargeBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/71NvQB48wCL.jpg"
                            alt="Stylish Shoes for Women"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenLargeBannerTitle">Stylish Shoes<br />for Women</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Section Heading */}
            <div className="womenContainer">
                <h2 className="womenSectionHeading">Explore Our Categories</h2>
            </div>

            {/* Top Section (Image Banners) */}
            <div className="womenContainer">
                <div className="womenTopSectionGrid">
                    {/* Medium Image Banner */}
                    <Link to="/boots" className="womenSmallBanner">
                        <img
                            src="https://www.beckettsimonon.com/cdn/shop/files/color_chocolate_1_maeve_boots_suede.jpg?v=1690068240&width={width}"
                            alt="Boots"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenMediumBannerTitle">Booties</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>

                    {/* Small Image Banner */}
                    <Link to="/w-crocs" className="womenSmallBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/71eCHfutOsL.jpg"
                            alt="Crocs"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenSmallBannerTitle">Crocs</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/w-heels" className="womenSmallBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/61uGb+Ko0pL.jpg"
                            alt="Heels"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenSmallBannerTitle">Heels</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/w-slipper" className="womenSmallBanner">
                        <img
                            src="https://m.media-amazon.com/images/I/71GPcULYBKL.jpg"
                            alt="Slippers"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenSmallBannerTitle">Slippers</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/w-loafers" className="womenSmallBanner">
                        <img
                            src="https://pyxis.nymag.com/v1/imgs/a30/81d/bbc02c3122602f44d2933f6a9fd098652c-loafers.rsquare.w600.jpg"
                            alt="Loafers"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenSmallBannerTitle">Loafers</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                    <Link to="/w-sports" className="womenSmallBanner">
                        <img
                            src="https://cdn.media.amplience.net/i/scvl/158391_346065_1?fmt=auto&w=640"
                            alt="Sports"
                            className="womenBannerImage"
                        />
                        <div className="womenBannerContent">
                            <h2 className="womenSmallBannerTitle">Sports</h2>
                            <button className="womenShopNowButton">SHOP NOW</button>
                        </div>
                    </Link>
                </div>
            </div>      
        </div>
    );
};

export default WomenShoesPage;