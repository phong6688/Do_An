import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const Home: React.FC = () => {
  const { products } = useShop();

  const trendingProducts = products.filter(p => p.trending).slice(0, 8);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 8);

  return (
    <div>
      {/* 1. Hero Slider */}
      <section className="cs_slider position-relative">
        <div className="cs_slider_container">
          <div className="cs_slider_wrapper">
            <div className="slick_slide_in">
              <div className="cs_hero cs_style_1">
                <div className="cs_hero_text">
                  <h1 className="cs_heto_title cs_fs_67 cs_bold">Winter Collection <br />For Women</h1>
                  <p className="cs_heto_subtitle">We are more than just an online shopping destination; we're your personal gateway to a world of fashion, trendsetting styles, and unparalleled convenience.</p>
                  <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium">Shop Now</Link>
                </div>
                <div 
                  className="cs_hero_thumb cs_bg_filed" 
                  style={{ 
                    backgroundImage: "url('/assets/img/hero1.jpg')",
                    flex: 1,
                    height: '750px' 
                  }} 
                />
              </div>
            </div>
          </div>
        </div>
        <div className="cs_slides_numbers">
          <span className="active">01</span>
          <span className="cs_slide_seperator"> / </span>
          <span className="cs_total_slide">03</span>
        </div>
      </section>

      {/* 2. Services / Iconboxes */}
      <section>
        <div className="container-fluid">
          <div className="cs_height_75 cs_height_lg_75" />
          <div className="row cs_gap_y_24">
            <div className="col-xl-3 col-sm-6">
              <div className="cs_iconbox cs_style_1 position-relative">
                <div className="cs_iconbox_icon cs_primary_color">
                  <svg width={50} height={50} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 10.5054C0.390625 10.2317 0.742188 9.89282 1.15885 9.68427C7.44792 6.51691 13.737 3.37562 20.026 0.208255C20.599 -0.0785019 21.0677 -0.0654675 21.6276 0.208255C28.0729 3.44079 34.5312 6.67332 40.9896 9.89282C41.4453 10.1274 41.6927 10.4663 41.6927 10.9616C41.6927 13.8292 41.6927 16.6968 41.6797 19.5644C41.6797 20.2812 41.3151 20.7244 40.7422 20.7766C40.0521 20.8287 39.5964 20.3725 39.5964 19.5774C39.5833 18.0524 39.5964 16.5143 39.5964 14.9893C39.5964 14.2202 39.5964 13.4643 39.5964 12.6301C39.4141 12.7083 39.2839 12.7474 39.1667 12.8125C33.2812 15.7583 27.3958 18.7041 21.5104 21.6629C21.0417 21.8975 20.638 21.8975 20.1693 21.6629C17.4349 20.2812 14.6745 18.8996 11.9401 17.531C11.8359 17.4789 11.7318 17.4397 11.5885 17.3746C11.5755 17.5831 11.5625 17.7526 11.5625 17.922C11.5625 19.7468 11.5625 21.5717 11.5495 23.3965C11.5495 24.0352 11.1068 24.4523 10.4948 24.4392C9.92188 24.4262 9.51823 24.0091 9.47917 23.4095C9.46615 23.2661 9.47917 23.1228 9.47917 22.9663C9.47917 20.8808 9.49219 18.7953 9.46615 16.7098C9.46615 16.5273 9.33594 16.2536 9.19271 16.1884C6.92708 15.0284 4.63542 13.8944 2.35677 12.7474C2.30469 12.7213 2.23958 12.7083 2.1224 12.6692C2.10938 12.8386 2.08333 12.9689 2.08333 13.0993C2.08333 18.4564 2.08333 23.8136 2.07031 29.1838C2.07031 29.5096 2.17448 29.666 2.46094 29.8224C7.66927 32.703 12.8646 35.6097 18.0599 38.5034C18.8932 38.9726 19.1536 39.52 18.8151 40.1327C18.4766 40.7192 17.8776 40.7974 17.0703 40.3412C11.6406 37.3172 6.21094 34.3063 0.794271 31.2693C0.494792 31.0998 0.260417 30.8131 0 30.5915C0 23.8657 0 17.1791 0 10.5054Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="cs_iconbox_text">
                  <h4 className="cs_iconbox_title cs_fs_21 cs_semibold">Free Shipping</h4>
                  <p className="cs_iconbox_subtitle mb-0">No need to worry about cost</p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="cs_iconbox cs_style_1 position-relative">
                <div className="cs_iconbox_icon cs_primary_color">
                  <i className="fa-solid fa-rotate-left fs-2" />
                </div>
                <div className="cs_iconbox_text">
                  <h4 className="cs_iconbox_title cs_fs_21 cs_semibold">Easy Returns</h4>
                  <p className="cs_iconbox_subtitle mb-0">30-day return policy</p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="cs_iconbox cs_style_1 position-relative">
                <div className="cs_iconbox_icon cs_primary_color">
                  <i className="fa-solid fa-shield-halved fs-2" />
                </div>
                <div className="cs_iconbox_text">
                  <h4 className="cs_iconbox_title cs_fs_21 cs_semibold">Secure Payment</h4>
                  <p className="cs_iconbox_subtitle mb-0">100% secure checkout</p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="cs_iconbox cs_style_1 position-relative">
                <div className="cs_iconbox_icon cs_primary_color">
                  <i className="fa-solid fa-headset fs-2" />
                </div>
                <div className="cs_iconbox_text">
                  <h4 className="cs_iconbox_title cs_fs_21 cs_semibold">24/7 Support</h4>
                  <p className="cs_iconbox_subtitle mb-0">Dedicated support team</p>
                </div>
              </div>
            </div>
          </div>
          <div className="cs_height_75 cs_height_lg_75" />
        </div>
      </section>

      {/* 3. Category Grid */}
      <div className="container-fluid">
        <div className="cs_grid_list cs_style_1">
          <div className="cs_category cs_style_1">
            <Link to="/shop?category=Men" className="cs_category_thumb position-relative">
              <img src="/assets/img/men.jpg" alt="Men" className="w-100" />
              <span className="cs_category_btn">
                <span>Men</span>
                <span><i className="fa-solid fa-arrow-right" /></span>
              </span>
            </Link>
          </div>
          <div className="cs_category cs_style_1">
            <Link to="/shop?category=Women" className="cs_category_thumb position-relative">
              <img src="/assets/img/women.jpg" alt="Women" className="w-100" />
              <span className="cs_category_btn">
                <span>Women</span>
                <span><i className="fa-solid fa-arrow-right" /></span>
              </span>
            </Link>
          </div>
          <div className="cs_category cs_style_1">
            <Link to="/shop?category=Children" className="cs_category_thumb position-relative">
              <img src="/assets/img/children.jpg" alt="Children" className="w-100" />
              <span className="cs_category_btn">
                <span>Children</span>
                <span><i className="fa-solid fa-arrow-right" /></span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4. Featured Items (Trending) */}
      <section>
        <div className="cs_height_120 cs_height_lg_70" />
        <div className="container">
          <div className="cs_section_heading cs_style_1">
            <div className="cs_section_heading_in">
              <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">Featured Items</h2>
            </div>
            <ul className="cs_tab_links cs_style_1 cs_mp0">
              <li className="active"><button className="cs_fs_16 cs_medium border-0 bg-transparent">All Products</button></li>
              <li><button className="cs_fs_16 cs_medium border-0 bg-transparent">T-shirt</button></li>
              <li><button className="cs_fs_16 cs_medium border-0 bg-transparent">Jeans</button></li>
              <li><button className="cs_fs_16 cs_medium border-0 bg-transparent">Suits</button></li>
            </ul>
          </div>
          <div className="cs_height_63 cs_height_lg_35" />
          <div className="row">
            {trendingProducts.map(product => (
              <div key={product.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <div className="cs_height_35 cs_height_lg_30" />
          <div className="text-center">
            <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium">View All Products</Link>
          </div>
        </div>
      </section>

      {/* 5. Moving Ticker Text */}
      <div className="cs_moving_text_wrap cs_primary_bg cs_white_color">
        <div className="cs_moving_text_in">
          <div className="cs_moving_text">Free shipping over $100 &nbsp; - &nbsp; 30% off on first order &nbsp; - &nbsp; New arrivals are here &nbsp; - &nbsp; </div>
          <div className="cs_moving_text">Free shipping over $100 &nbsp; - &nbsp; 30% off on first order &nbsp; - &nbsp; New arrivals are here &nbsp; - &nbsp; </div>
        </div>
      </div>

      {/* 6. Banner / Offer */}
      <section>
        <div className="cs_height_120 cs_height_lg_70" />
        <div className="container">
          <div 
            className="cs_banner cs_style_1 cs_bg_filed" 
            style={{ 
              backgroundImage: "url('/assets/img/banner1.jpg')",
              padding: '120px 50px',
              borderRadius: '15px'
            }}
          >
            <div className="cs_banner_text">
              <h2 className="cs_banner_title cs_fs_50 cs_bold cs_white_color">Great Sale Offer <br />With 50% Off</h2>
              <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium cs_white_color">Shop Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. New Arrival */}
      <section>
        <div className="cs_height_120 cs_height_lg_70" />
        <div className="container">
          <div className="cs_section_heading cs_style_1">
            <div className="cs_section_heading_in">
              <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">New Arrival</h2>
            </div>
            <div className="cs_slider_arrows cs_style_1">
              <div className="cs_left_arrow cs_slider_arrow cs_accent_color">
                <i className="fa-solid fa-chevron-left" />
              </div>
              <div className="cs_right_arrow cs_slider_arrow cs_accent_color">
                <i className="fa-solid fa-chevron-right" />
              </div>
            </div>
          </div>
          <div className="cs_height_63 cs_height_lg_35" />
          <div className="row">
            {newArrivals.map(product => (
              <div key={product.id} className="col-xl-3 col-lg-4 col-sm-6 mb-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Video Block */}
      <section>
        <div className="cs_height_120 cs_height_lg_70" />
        <div className="container">
          <div 
            className="cs_video_block cs_style_1 position-relative cs_bg_filed" 
            style={{ 
              backgroundImage: "url('/assets/img/video.jpg')",
              height: '550px',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <a href="https://www.youtube.com/embed/ScMzIvxBSi4" className="cs_video_open cs_center cs_accent_bg cs_white_color" style={{ width: '100px', height: '100px', borderRadius: '50%' }}>
              <i className="fa-solid fa-play" style={{ fontSize: '30px' }} />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Brands / Partners */}
      <section>
        <div className="cs_height_120 cs_height_lg_70" />
        <div className="container">
          <div className="cs_partner_logo_wrap">
            <div className="row align-items-center justify-content-between">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="col-lg-2 col-md-4 col-6 text-center mb-4">
                  <img src={`/assets/img/brand_${i}.svg`} alt="Brand" style={{ opacity: 0.6, maxWidth: '120px' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Latest Blog */}
      <section>
        <div className="cs_height_120 cs_height_lg_70" />
        <div className="container">
          <div className="cs_section_heading cs_style_1 text-center">
            <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">Latest News</h2>
          </div>
          <div className="cs_height_63 cs_height_lg_35" />
          <div className="row">
            {[1, 2, 3].map(i => (
              <div key={i} className="col-lg-4 mb-4">
                <div className="cs_post cs_style_1 border rounded overflow-hidden">
                  <Link to="/blog" className="cs_post_thumb">
                    <img src={`/assets/img/post${i}.jpg`} alt="Blog" className="w-100" />
                  </Link>
                  <div className="cs_post_info p-4">
                    <div className="cs_post_meta mb-2 text-muted">May 1{i}, 2026</div>
                    <h3 className="cs_post_title cs_fs_21 cs_semibold mb-3">
                      <Link to="/blog">The best jewelry trends for the 2026 season</Link>
                    </h3>
                    <Link to="/blog" className="cs_post_btn cs_medium text-accent">Read More</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Instagram Feed */}
      <section className="mt-5">
        <div className="cs_instagram cs_style_1 d-flex flex-wrap">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <a key={i} href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="position-relative cs_instagram_item" style={{ flex: '1 0 16.66%' }}>
              <div className="cs_instagram_thumb">
                <img src={`/assets/img/instagram_${i}.jpg`} alt="Instagram" className="w-100" />
              </div>
              <div className="cs_instagram_overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 opacity-0 transition">
                <i className="fa-brands fa-instagram text-white fs-1" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 12. Newsletter */}
      <section 
        className="cs_newsletter cs_style_1 cs_bg_filed" 
        style={{ 
          backgroundImage: "url('/assets/img/footer_bg.jpg')",
          padding: '120px 0',
          marginTop: '0' 
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="cs_newsletter_title cs_fs_50 cs_bold cs_white_color mb-0">Subscribe to our <br />Newsletter</h2>
            </div>
            <div className="col-lg-6">
              <form className="cs_newsletter_form position-relative mt-4 mt-lg-0">
                <input type="email" placeholder="Your email address" className="form-control rounded-pill px-4 py-3 border-0 w-100" />
                <button type="submit" className="cs_btn cs_style_1 cs_fs_16 cs_medium position-absolute top-50 end-0 translate-middle-y me-2 rounded-pill px-4 border-0">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default Home;
