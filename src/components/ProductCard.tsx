import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="cs_product cs_style_1">
      <div className="cs_product_thumb position-relative">
        <img src={product.image} alt={product.name} className="w-100" />
        {product.discount && (
          <div className="cs_discount_badge cs_white_bg cs_fs_14 cs_primary_color position-absolute">
            -{product.discount}%
          </div>
        )}
        <div className="cs_cart_badge position-absolute">
          <button 
            onClick={() => toggleWishlist(product.id)} 
            className={`cs_cart_icon cs_accent_bg cs_white_color ${isWishlisted ? 'active' : ''}`}
            style={{ border: 'none', cursor: 'pointer' }}
          >
            <i className={`${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart`} />
          </button>
          <Link to={`/product/${product.id}`} className="cs_cart_icon cs_accent_bg cs_white_color">
            <i className="fa-regular fa-eye" />
          </Link>
        </div>
        <button 
          onClick={() => addToCart(product)}
          className="cs_cart_btn cs_accent_bg cs_fs_16 cs_white_color cs_medium position-absolute"
          style={{ border: 'none', width: '100%' }}
        >
          Add To Cart
        </button>
      </div>
      <div className="cs_product_info text-center">
        <h3 className="cs_product_title cs_fs_21 cs_medium">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="cs_single_product_review">
          <div className="cs_rating_container">
            <div className="cs_rating cs_size_sm" data-rating={product.rating}>
              <div className="cs_rating_percentage" style={{ width: `${(product.rating / 5) * 100}%` }} />
            </div>
          </div>
          <span>({product.reviews})</span>
          <span>Stock: <span className="cs_accent_color">{product.stock} in stock</span></span>
        </div>
        <p className="cs_product_price cs_fs_18 cs_accent_color mb-0 cs_medium">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
