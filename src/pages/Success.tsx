import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface OrderState {
  name: string;
  phone: string;
}

const Success: React.FC = () => {
  const location = useLocation();
  const orderInfo = location.state as OrderState | null;

  return (
    <div>
      {/* Start Page Heading */}
      <section className="cs_page_heading text-center position-relative cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/shop_bg.jpg)', padding: '60px 0' }}>
        <div className="cs_hero_overlay position-absolute" style={{ backgroundColor: 'rgba(0,0,0,0.5)', top: 0, left: 0, right: 0, bottom: 0 }} />
        <div className="container position-relative">
          <h2 className="cs_fs_50 cs_bold cs_white_color mb-0">Order Success</h2>
        </div>
      </section>

      <div className="container text-center py-5">
        <div className="cs_height_80 cs_height_lg_60" />
        <div className="py-5">
          <div className="mb-4">
            <i className="fa-solid fa-circle-check text-success" style={{ fontSize: '100px' }} />
          </div>
          <h1 className="cs_fs_50 cs_bold mb-3">Order Placed Successfully!</h1>
          
          {orderInfo ? (
            <div className="mb-5">
              <h2 className="cs_fs_30 cs_medium mb-2">Thank you, <span className="cs_accent_color">{orderInfo.name}</span>!</h2>
              <p className="cs_fs_18">We have received your order and will contact you soon at: <b>{orderInfo.phone}</b></p>
            </div>
          ) : (
            <div className="mb-5">
              <p className="cs_fs_18">Thank you for your purchase. Your order has been received and is being processed.</p>
            </div>
          )}
          
          <p className="text-muted mb-5">A confirmation email has been sent to your inbox with all order details.</p>
          
          <div className="d-flex justify-content-center gap-3">
            <Link to="/" className="cs_btn cs_style_1 cs_fs_16 cs_medium">Back to Home</Link>
            <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium cs_accent_btn">Continue Shopping</Link>
          </div>
        </div>
        <div className="cs_height_140 cs_height_lg_80" />
      </div>
    </div>
  );
};

export default Success;
