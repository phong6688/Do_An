import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart, toggleWishlist, wishlist } = useShop();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h2>Product not found</h2>
        <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium mt-4">Back to Shop</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div>
      <section>
        <div className="cs_height_35 cs_height_lg_35" />
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="cs_single_product_breadcrumb breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/shop">Shop</Link></li>
              <li className="breadcrumb-item"><Link to={`/shop?category=${product.category}`}>{product.category}</Link></li>
              <li className="breadcrumb-item active">{product.name}</li>
            </ol>
          </nav>
          <div className="row">
            <div className="col-xl-7">
              <div className="cs_single_product_thumb text-center border rounded p-4">
                <img src={product.image} alt={product.name} className="img-fluid" style={{ maxHeight: '500px' }} />
              </div>
            </div>
            <div className="col-xl-5">
              <div className="cs_single_product_details">
                <h2 className="cs_fs_37 cs_semibold">{product.name}</h2>
                <div className="cs_single_product_review">
                  <div className="cs_rating_container">
                    <div className="cs_rating cs_size_sm" data-rating={product.rating}>
                      <div className="cs_rating_percentage" style={{ width: `${(product.rating / 5) * 100}%` }} />
                    </div>
                  </div>
                  <span>({product.reviews})</span>
                  <span>Stock: <span className="cs_accent_color">{product.stock} in stock</span></span>
                </div>
                <h4 className="cs_single_product_price cs_fs_21 cs_primary_color cs_semibold">Price: ${product.price.toFixed(2)}</h4>
                <hr />
                <div className="cs_single_product_details_text">
                  <p className="mb-0">{product.description}</p>
                </div>
                
                <div className="cs_action_btns mt-4 d-flex align-items-center">
                  <div className="cs_quantity d-flex align-items-center me-3 border rounded p-1">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="btn btn-sm"><i className="fa-solid fa-minus" /></button>
                    <span className="mx-3">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)} className="btn btn-sm"><i className="fa-solid fa-plus" /></button>
                  </div>
                  <button 
                    onClick={() => addToCart(product, quantity)}
                    className="cs_btn cs_style_1 cs_fs_16 cs_medium me-3"
                    style={{ border: 'none' }}
                  >
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    className="cs_heart_btn btn border rounded"
                  >
                    <i className={`${isWishlisted ? 'fa-solid text-danger' : 'fa-regular'} fa-heart`} />
                  </button>
                </div>
                <ul className="cs_single_product_info mt-4 list-unstyled">
                  <li className="mb-2"><b>Category:</b> {product.category}</li>
                  <li className="mb-2"><b>Subcategory:</b> {product.subcategory}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="container mt-5">
        <div className="cs_height_120 cs_height_lg_70" />
        <h2 className="cs_section_title cs_fs_50 cs_bold mb-4 text-center">Related Products</h2>
        <div className="row">
          {relatedProducts.map(p => (
            <div key={p.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default ProductDetails;
