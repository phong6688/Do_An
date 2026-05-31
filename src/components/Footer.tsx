import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="cs_footer cs_style_1">
      <div className="cs_height_130 cs_height_lg_80" />
      <div className="container">
        <div className="cs_footer_main">
          <div className="row">
            <div className="col-xxl-3 col-lg-3">
              <div className="cs_footer_widget cs_text_widget">
                <img src="assets/img/logo_dark.svg" alt="Logo" />
                <p>Discover endless delights your one stop eCommerce destination.</p>
                <img src="assets/img/payment_method.svg" alt="Payment" />
              </div>
            </div>
            <div className="col-xxl-7 offset-xxl-2 offset-lg-1 col-lg-8">
              <div className="row">
                <div className="col-md-4">
                  <div className="cs_footer_widget cs_menu_widget">
                    <h3 className="cs_footer_widget_title cs_fs_21 cs_semibold">Get to know</h3>
                    <ul>
                      <li><Link to="/about">About Us</Link></li>
                      <li><Link to="/shop">Product</Link></li>
                      <li><Link to="/blog">Blog</Link></li>
                      <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="cs_footer_widget cs_menu_widget">
                    <h3 className="cs_footer_widget_title cs_fs_21 cs_semibold">Customer Service</h3>
                    <ul>
                      <li><a href="#">Help Center</a></li>
                      <li><a href="#">Shipping &amp; Delivery</a></li>
                      <li><a href="#">Exchange &amp; Return</a></li>
                      <li><a href="#">Payment Method</a></li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="cs_footer_widget cs_menu_widget">
                    <h3 className="cs_footer_widget_title cs_fs_21 cs_semibold">Contact Information</h3>
                    <ul className="cs_contact_info">
                      <li>Call : +00(244)14-50-774</li>
                      <li>Email : <a href="mailto:support@sattiyas.com">support@sattiyas.com</a></li>
                      <li>Mon – Fri : 11 am – 9 pm</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_footer_bottom">
          <div>
            <p className="cs_copywrite_text mb-0">Copyright &copy; 2023, All rights reserved.</p>
          </div>
          <div>
            <ul className="cs_footer_menu_widget_2">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Legal</a></li>
            </ul>
          </div>
          <div>
            <div className="cs_social_links">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram" /></a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook" /></a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer"><i className="fa-brands fa-x-twitter" /></a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer"><i className="fa-brands fa-youtube" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
