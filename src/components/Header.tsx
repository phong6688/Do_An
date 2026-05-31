import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Header: React.FC = () => {
  const { cartCount } = useShop();

  return (
    <div>
      {/* Start header */}
      <header className="cs_site_header cs_style_1 cs_color_1 cs_primary_bg cs_site_header_full_width cs_sticky_header">
        <div className="cs_top_header cs_primary_color">
          <div className="container-fluid">
            <div className="cs_top_header_in">
              <div className="cs_top_header_left">
                <p className="cs_medium mb-0">Support : <a href="mailto:support@sattiyas.com" className="cs_accent_color">support@sattiyas.com</a></p>
              </div>
              <div className="cs_top_header_center">
                <div className="cd-headline slide">
                  <span className="cd-words-wrapper text-center">
                    <b className="cs_text_slide cs_medium is-visible">
                      <span>100% Happy return policy</span>
                      <span>
                        <Link to="/about" className="cs_text_slide_btn">Learn More</Link>
                      </span>
                    </b>
                  </span>
                </div>
              </div>
              <div className="cs_top_header_right">
                <p className="cs_medium mb-0">Mon-Fri Open : 11:00 - 19:00</p>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_main_header">
          <div className="container-fluid">
            <div className="cs_main_header_in">
              <div className="cs_main_header_left">
                <Link className="cs_site_branding" to="/">
                  <img src="/assets/img/logo.svg" alt="Logo" />
                </Link>
              </div>
              <div className="cs_main_header_center">
                <div className="cs_nav cs_medium">
                  <ul className="cs_nav_list">
                    <li className="menu-item-has-children">
                      <Link to="/">Home</Link>
                      <ul>
                        <li><Link to="/">Home V1</Link></li>
                        <li><Link to="/home-v2">Home V2</Link></li>
                        <li><Link to="/jewelry">Jewelry</Link></li>
                      </ul>
                    </li>
                    <li className="menu-item-has-children">
                      <Link to="/shop">Product</Link>
                      <ul>
                        <li><Link to="/shop">All Products</Link></li>
                        <li><Link to="/shop?category=Men">Men's Collection</Link></li>
                        <li><Link to="/shop?category=Women">Women's Collection</Link></li>
                      </ul>
                    </li>
                    <li><Link to="/blog">Blog</Link></li>
                    <li className="menu-item-has-children">
                      <a href="#">Pages</a>
                      <ul>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                        <li><Link to="/checkout">Checkout</Link></li>
                        <li><Link to="/success">Order Success</Link></li>
                        <li><Link to="/wishlist">Wishlist</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                      </ul>
                    </li>
                    <li className="menu-item-has-children cs_mega_menu">
                      <Link to="/shop">MegaMenu</Link>
                      <ul className="cs_mega_wrapper">
                        <li>
                          <Link to="/shop?category=Men">Men Collection</Link>
                          <ul>
                            <li><Link to="/shop?category=Men">T-Shirts</Link></li>
                            <li><Link to="/shop?category=Men">Shirts</Link></li>
                            <li><Link to="/shop?category=Men">Suits</Link></li>
                            <li><Link to="/shop?category=Men">Jeans</Link></li>
                          </ul>
                        </li>
                        <li>
                          <Link to="/shop?category=Women">Women Collection</Link>
                          <ul>
                            <li><Link to="/shop?category=Women">Dresses</Link></li>
                            <li><Link to="/shop?category=Women">Tops</Link></li>
                            <li><Link to="/shop?category=Women">Accessories</Link></li>
                            <li><Link to="/shop?category=Women">Leggings</Link></li>
                          </ul>
                        </li>
                        <li>
                          <Link to="#">Quick Links</Link>
                          <ul>
                            <li><Link to="/cart">Shopping Cart</Link></li>
                            <li><Link to="/wishlist">My Wishlist</Link></li>
                            <li><Link to="/checkout">Checkout</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                          </ul>
                        </li>
                        <li>
                          <Link to="#">Promo</Link>
                          <div className="cs_mega_menu_img">
                            <img src="/assets/img/product1.png" alt="Promo" />
                          </div>
                        </li>
                      </ul>
                    </li>
                    <li><Link to="/contact">Contact</Link></li>
                  </ul>
                </div>
              </div>
              <div className="cs_main_header_right">
                <div className="cs_header_action">
                  <button type="button" className="cs_action_icon cs_header_search_btn">
                    <i className="fa-solid fa-magnifying-glass" />
                  </button>
                  <Link to="/wishlist" className="cs_action_icon">
                    <i className="fa-regular fa-heart" />
                  </Link>
                  <Link to="/cart" className="cs_action_icon position-relative">
                    <span>
                      <svg width={18} height={18} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_395_1018)">
                          <path d="M17.0347 3.05775C16.8238 2.80458 16.5597 2.60096 16.2612 2.46136C15.9626 2.32176 15.637 2.2496 15.3075 2.25H3.1815L3.15 1.98675C3.08554 1.43956 2.82254 0.935049 2.41087 0.568858C1.9992 0.202667 1.46747 0.000256345 0.9165 0L0.75 0C0.551088 0 0.360322 0.0790176 0.21967 0.21967C0.0790176 0.360322 0 0.551088 0 0.75C0 0.948912 0.0790176 1.13968 0.21967 1.28033C0.360322 1.42098 0.551088 1.5 0.75 1.5H0.9165C1.1002 1.50002 1.2775 1.56747 1.41478 1.68954C1.55206 1.81161 1.63976 1.97981 1.66125 2.16225L2.69325 10.9373C2.80039 11.8498 3.23886 12.6913 3.92543 13.302C4.612 13.9127 5.49889 14.25 6.41775 14.25H14.25C14.4489 14.25 14.6397 14.171 14.7803 14.0303C14.921 13.8897 15 13.6989 15 13.5C15 13.3011 14.921 13.1103 14.7803 12.9697C14.6397 12.829 14.4489 12.75 14.25 12.75H6.41775C5.95354 12.7487 5.5011 12.6038 5.12245 12.3353C4.7438 12.0668 4.45748 11.6877 4.30275 11.25H13.2428C14.122 11.2501 14.9733 10.9412 15.6479 10.3773C16.3225 9.81348 16.7775 9.03052 16.9335 8.16525L17.5223 4.89975C17.581 4.57576 17.5678 4.2428 17.4836 3.92448C17.3993 3.60616 17.2461 3.31026 17.0347 3.05775ZM16.05 4.6335L15.4605 7.899C15.3668 8.41875 15.0934 8.889 14.6879 9.2274C14.2824 9.5658 13.7709 9.7508 13.2428 9.75H4.06425L3.3585 3.75H15.3075C15.4177 3.74934 15.5266 3.77297 15.6267 3.81919C15.7267 3.86542 15.8153 3.93311 15.8861 4.01746C15.957 4.1018 16.0085 4.20073 16.0368 4.3072C16.0651 4.41368 16.0696 4.52508 16.05 4.6335Z" fill="currentColor" />
                          <path d="M5.25 18C6.07843 18 6.75 17.3284 6.75 16.5C6.75 15.6716 6.07843 15 5.25 15C4.42157 15 3.75 15.6716 3.75 16.5C3.75 17.3284 4.42157 18 5.25 18Z" fill="currentColor" />
                          <path d="M12.75 18C13.5784 18 14.25 17.3284 14.25 16.5C14.25 15.6716 13.5784 15 12.75 15C11.9216 15 11.25 15.6716 11.25 16.5C11.25 17.3284 11.9216 18 12.75 18Z" fill="currentColor" />
                        </g>
                        <defs>
                          <clipPath id="clip0_395_1018">
                            <rect width={18} height={18} fill="currentColor" />
                          </clipPath>
                        </defs>
                      </svg>
                    </span>
                    {cartCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '10px' }}>
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_header_search_wrap">
          <div className="container">
            <div className="cs_header_search_in">
              <div className="cs_hero_search_heading">
                <h3>What are you looking for?</h3>
                <button className="cs_header_search_close" type="button"><i className="fa-solid fa-xmark" /></button>
              </div>
              <form action="#" className="cs_header_search_form">
                <input type="text" placeholder="Search..." />
                <button type="submit">
                  <i className="fa-solid fa-magnifying-glass" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>
      <div className="cs_height_140 cs_height_lg_80" />
      {/* End header */}
    </div>
  );
}

export default Header;
