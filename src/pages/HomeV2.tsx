import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const HomeV2: React.FC = () => {
  const { products } = useShop();

  const bestSellingProducts = products.slice(4, 8);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);

  return (
    <div>
      {/* Start hero */}
      <section className="container-fluid">
        <div className="cs_slider position-relative">
          <div className="cs_slider_wrapper">
            <div className="slick_slide_in">
              <div className="cs_hero cs_style_2 position-relative">
                <div className="cs_hero_left">
                  <div className="cs_hero_text">
                    <h4 className="cs_hero_title_mini cs_fs_28">Up to 50% Off</h4>
                    <h1 className="cs_hero_title cs_fs_67 cs_bold">Elegant men collection in summer season</h1>
                    <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium">See Collection</Link>
                  </div>
                </div>
                <div className="cs_hero_right">
                  <div className="cs_hero_thumb">
                    <img src="/assets/img/hero2.jpg" alt="Thumb" />
                  </div>
                  <div className="cs_animated_text position-absolute">
                    <img src="/assets/img/animated_text.png" alt="Text Image" />
                    <span className="cs_text_light cs_accent_bg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start best selling Products */}
      <section className="container mt-5">
        <div className="cs_section_heading cs_style_1 text-center">
          <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">Best Selling Products</h2>
        </div>
        <div className="cs_height_63 cs_height_lg_35" />
        <div className="row">
          {bestSellingProducts.map(product => (
            <div key={product.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Categories V2 */}
      <section className="container mt-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="cs_category cs_style_2 position-relative overflow-hidden rounded">
              <img src="/assets/img/card1.jpg" alt="Men" className="w-100" />
              <div className="cs_category_text position-absolute bottom-0 start-0 p-4 w-100 cs_white_color">
                <h3 className="cs_fs_37 cs_bold mb-2">Men Fashion</h3>
                <Link to="/shop?category=Men" className="cs_btn cs_style_1 cs_fs_16 cs_medium cs_white_color">Shop Now</Link>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="cs_category cs_style_2 position-relative overflow-hidden rounded">
              <img src="/assets/img/card2.jpg" alt="Women" className="w-100" />
              <div className="cs_category_text position-absolute bottom-0 start-0 p-4 w-100 cs_white_color">
                <h3 className="cs_fs_37 cs_bold mb-2">Women Fashion</h3>
                <Link to="/shop?category=Women" className="cs_btn cs_style_1 cs_fs_16 cs_medium cs_white_color">Shop Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mt-5">
        <div className="cs_section_heading cs_style_1 text-center">
          <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">New Arrivals</h2>
        </div>
        <div className="cs_height_63 cs_height_lg_35" />
        <div className="row">
          {newArrivals.map(product => (
            <div key={product.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default HomeV2;
