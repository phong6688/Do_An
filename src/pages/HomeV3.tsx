import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const HomeV3: React.FC = () => {
  const { products } = useShop();

  const jewelryProducts = products.slice(0, 8); // Just taking some products as jewelry for now

  return (
    <div>
      {/* Start hero */}
      <section className="cs_hero cs_style_3" style={{ backgroundColor: '#f9f9f9', padding: '100px 0' }}>
        <div className="container-fluid position-relative">
          <div className="cs_hero_in d-flex align-items-center justify-content-between">
            <div className="cs_hero_left col-lg-6">
              <img src="/assets/img/hero7.png" alt="Jewelry" className="img-fluid" />
            </div>
            <div className="cs_hero_right col-lg-6 ps-lg-5">
              <div className="cs_hero_text position-relative">
                <h1 className="cs_hero_title cs_fs_67 cs_bold mb-4">Discover Our <br />Jewelry Boutique</h1>
                <p className="cs_fs_18 mb-5">Elegance in every detail. Explore our hand-picked collection of premium jewelry pieces designed to make you shine.</p>
                <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium">See Collection</Link>
              </div>
            </div>
          </div>
          <div className="cs_hero_shape position-absolute" style={{ top: '10%', right: '10%', opacity: 0.1 }}>
            <img src="/assets/img/hero_shape.svg" alt="Shape" />
          </div>
        </div>
      </section>

      {/* Jewelry Categories */}
      <section className="container mt-5 pt-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="p-4 border rounded hover-shadow transition">
              <img src="/assets/img/diamond.png" alt="Diamond" className="mb-3" style={{ height: '60px' }} />
              <h3 className="cs_fs_21 cs_semibold">Diamonds</h3>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded hover-shadow transition">
              <img src="/assets/img/gold.png" alt="Gold" className="mb-3" style={{ height: '60px' }} />
              <h3 className="cs_fs_21 cs_semibold">Gold</h3>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded hover-shadow transition">
              <img src="/assets/img/platinum.png" alt="Platinum" className="mb-3" style={{ height: '60px' }} />
              <h3 className="cs_fs_21 cs_semibold">Platinum</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jewelry */}
      <section className="container mt-5 pt-5">
        <div className="cs_section_heading cs_style_1 text-center">
          <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">Featured Jewelry</h2>
        </div>
        <div className="cs_height_63 cs_height_lg_35" />
        <div className="row">
          {jewelryProducts.map(product => (
            <div key={product.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mt-5 py-5 cs_accent_bg cs_white_color text-center">
        <div className="container">
          <h2 className="cs_fs_40 cs_bold mb-3">Join Our Club</h2>
          <p className="mb-4">Receive exclusive offers and jewelry style tips directly in your inbox.</p>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="input-group mb-3">
                <input type="email" className="form-control px-4 py-3 border-0" placeholder="Your email address" />
                <button className="btn btn-dark px-4" type="button">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default HomeV3;
