import React from 'react';

const Contact: React.FC = () => {
  return (
    <div>
      {/* Start Page Heading */}
      <section className="cs_page_heading text-center position-relative cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/shop_bg.jpg)', padding: '60px 0' }}>
        <div className="cs_hero_overlay position-absolute" style={{ backgroundColor: 'rgba(0,0,0,0.5)', top: 0, left: 0, right: 0, bottom: 0 }} />
        <div className="container position-relative">
          <h2 className="cs_fs_50 cs_bold cs_white_color mb-0">Contact Us</h2>
        </div>
      </section>

      {/* Start contact */}
      <section className="container py-5 mt-5">
        <div className="row cs_gap_y_50 align-items-center">
          <div className="col-xl-5 col-lg-6">
            <h2 className="cs_section_title cs_fs_50 cs_bold mb-0">Reach out to us</h2>
            <div className="cs_height_16 cs_height_lg_16" />
            <p className="cs_section_subtitle mb-0">We're here to assist you in every way possible. If you have questions, concerns, or feedback, don't hesitate to get in touch with our dedicated team. We strive to provide you with the best service possible.</p>
            <div className="cs_height_63 cs_height_lg_35" />
            
            <div className="cs_iconbox cs_style_3 d-flex align-items-center mb-4">
              <div className="cs_iconbox_icon cs_primary_color me-4" style={{ fontSize: '32px' }}>
                <i className="fa-solid fa-location-dot" />
              </div>
              <div className="cs_iconbox_info">
                <h3 className="cs_iconbox_title cs_fs_21 cs_semibold mb-1">Offline store</h3>
                <p className="cs_iconbox_subtitle mb-0">452 15h Street, Office 741, Ohio, De 47754, USA</p>
              </div>
            </div>

            <div className="cs_iconbox cs_style_3 d-flex align-items-center mb-4">
              <div className="cs_iconbox_icon cs_primary_color me-4" style={{ fontSize: '32px' }}>
                <i className="fa-solid fa-envelope" />
              </div>
              <div className="cs_iconbox_info">
                <h3 className="cs_iconbox_title cs_fs_21 cs_semibold mb-1">Email address</h3>
                <p className="cs_iconbox_subtitle mb-0">support@sattiyas.com</p>
              </div>
            </div>

            <div className="cs_iconbox cs_style_3 d-flex align-items-center">
              <div className="cs_iconbox_icon cs_primary_color me-4" style={{ fontSize: '32px' }}>
                <i className="fa-solid fa-phone" />
              </div>
              <div className="cs_iconbox_info">
                <h3 className="cs_iconbox_title cs_fs_21 cs_semibold mb-1">Live support</h3>
                <p className="cs_iconbox_subtitle mb-0">+21 454 451 2009</p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-6 offset-xl-1">
            <div className="cs_location_map border rounded overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528001631!2d-74.14448723354508!3d40.69763123329699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1698656897982!5m2!1sen!2sbd" 
                width="100%" 
                height="450" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                title="Google Maps"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="cs_height_100 cs_height_lg_60" />
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="cs_contact_form_wrap p-5 border rounded bg-light">
              <h2 className="cs_fs_40 cs_bold mb-4 text-center">Send us a message</h2>
              <form className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">Name *</label>
                  <input type="text" className="form-control" placeholder="Your name" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email *</label>
                  <input type="email" className="form-control" placeholder="Your email" required />
                </div>
                <div className="col-12">
                  <label className="form-label">Subject</label>
                  <input type="text" className="form-control" placeholder="Subject" />
                </div>
                <div className="col-12">
                  <label className="form-label">Message *</label>
                  <textarea className="form-control" rows={5} placeholder="Your message" required />
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="cs_btn cs_style_1 cs_fs_16 cs_medium px-5 border-0">Submit Now</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default Contact;
