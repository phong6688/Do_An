import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Pass user info to success page
    const orderInfo = {
      name: `${formData.firstName} ${formData.lastName}`,
      phone: formData.phone
    };

    // Clear cart and redirect
    clearCart();
    navigate('/success', { state: orderInfo });
  };

  if (cart.length === 0) {
    return (
      <div className="container text-center py-5">
        <h2>Your cart is empty.</h2>
        <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium mt-4">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="cs_fs_50 cs_bold text-center mb-5">Checkout</h1>
      <form onSubmit={handlePlaceOrder} className="row">
        <div className="col-lg-7">
          <div className="p-4 border rounded mb-4">
            <h3 className="mb-4">Billing Details</h3>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">First Name *</label>
                <input type="text" name="firstName" className="form-control" value={formData.firstName} onChange={handleInputChange} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Last Name *</label>
                <input type="text" name="lastName" className="form-control" value={formData.lastName} onChange={handleInputChange} required />
              </div>
              <div className="col-12">
                <label className="form-label">Email Address *</label>
                <input type="email" name="email" className="form-control" value={formData.email} onChange={handleInputChange} required />
              </div>
              <div className="col-12">
                <label className="form-label">Phone *</label>
                <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleInputChange} required />
              </div>
              <div className="col-12">
                <label className="form-label">Address *</label>
                <input type="text" name="address" className="form-control" value={formData.address} onChange={handleInputChange} required />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="p-4 border rounded bg-light">
            <h3 className="mb-4">Your Order</h3>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th className="text-end">Total</th>
                </tr>
              </thead>
              <tbody>
                {cart.map(item => (
                  <tr key={item.id}>
                    <td>{item.name} x {item.quantity}</td>
                    <td className="text-end">${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th className="cs_fs_21">Total</th>
                  <th className="text-end cs_fs_21 cs_accent_color">${cartTotal.toFixed(2)}</th>
                </tr>
              </tfoot>
            </table>
            <button type="submit" className="cs_btn cs_style_1 cs_fs_16 cs_medium w-100 mt-4 border-0">Place Order</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
