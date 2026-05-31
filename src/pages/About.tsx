import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div>
      <section className="cs_page_heading text-center position-relative cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/about_bg.jpg)', padding: '100px 0' }}>
        <div className="cs_hero_overlay position-absolute" style={{ backgroundColor: 'rgba(0,0,0,0.5)', top: 0, left: 0, right: 0, bottom: 0 }} />
        <div className="container position-relative">
          <h2 className="cs_fs_50 cs_bold cs_white_color mb-0">About Us</h2>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <img src="/assets/img/about_bg.jpg" alt="About" className="img-fluid rounded shadow" />
          </div>
          <div className="col-lg-6 ps-lg-5">
            <h2 className="cs_fs_40 cs_bold mb-4">Our Story</h2>
            <p className="cs_fs_18">We are more than just an online shopping destination; we're your personal gateway to a world of fashion, trendsetting styles, and unparalleled convenience. We believe that fashion is a reflection of your individuality, and our mission is to make every shopping experience with us exceptional.</p>
            <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium mt-4">Discover Our Collection</Link>
          </div>
        </div>
      </section>
      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default About;
