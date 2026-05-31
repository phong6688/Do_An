import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const Wishlist: React.FC = () => {
  const { wishlist, products } = useShop();
  
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div>
      <section className="cs_page_heading text-center position-relative cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/shop_bg.jpg)', padding: '60px 0' }}>
        <div className="cs_hero_overlay position-absolute" style={{ backgroundColor: 'rgba(0,0,0,0.5)', top: 0, left: 0, right: 0, bottom: 0 }} />
        <div className="container position-relative">
          <h2 className="cs_fs_50 cs_bold cs_white_color mb-0">Wishlist</h2>
        </div>
      </section>

      <div className="container mt-5">
        <div className="cs_height_80 cs_height_lg_60" />
        {wishlistedProducts.length > 0 ? (
          <div className="row">
            {wishlistedProducts.map(product => (
              <div key={product.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <h2 className="mb-4">Your wishlist is empty</h2>
            <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium">Explore Products</Link>
          </div>
        )}
        <div className="cs_height_140 cs_height_lg_80" />
      </div>
    </div>
  );
};

export default Wishlist;
