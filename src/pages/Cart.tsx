import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useShop();

  return (
    <div>
      {/* Start Cart Page Heading */}
      <section>
        <div className="container">
          <div className="cs_height_80 cs_height_lg_60" />
          <div className="cs_shop_page_heading text-center">
            <h1 className="cs_fs_50 cs_bold">Shopping Cart</h1>
            <div className="cs_shop_breadcamp cs_medium">
              <Link to="/">Home</Link>
              <svg width={17} height={8} viewBox="0 0 17 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.3536 4.35355C16.5488 4.15829 16.5488 3.84171 16.3536 3.64645L13.1716 0.464467C12.9763 0.269205 12.6597 0.269205 12.4645 0.464467C12.2692 0.659729 12.2692 0.976312 12.4645 1.17157L15.2929 4L12.4645 6.82843C12.2692 7.02369 12.2692 7.34027 12.4645 7.53553C12.6597 7.7308 12.9763 7.7308 13.1716 7.53554L16.3536 4.35355ZM-4.37114e-08 4.5L16 4.5L16 3.5L4.37114e-08 3.5L-4.37114e-08 4.5Z" fill="#5E5E5E" />
              </svg>            
              <span>Cart</span>
            </div>
          </div>
          <div className="cs_height_80 cs_height_lg_60" />
        </div>
      </section>

      {/* Start Cart */}
      <div className="container">
        {cart.length > 0 ? (
          <div className="row">
            <div className="col-xl-8">
              <div className="table-responsive">
                <table className="cs_cart_table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="cs_cart_table_media">
                            <img src={item.image} alt={item.name} style={{ width: '80px', borderRadius: '8px' }} />
                            <h3>{item.name}</h3>
                          </div>
                        </td>
                        <td>${item.price.toFixed(2)}</td>
                        <td>
                          <div className="cs_quantity d-flex align-items-center">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="cs_quantity_btn"><i className="fa-solid fa-minus" /></button>
                            <span className="cs_quantity_input mx-2">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="cs_quantity_btn"><i className="fa-solid fa-plus" /></button>
                          </div>
                        </td>
                        <td>${(item.price * item.quantity).toFixed(2)}</td>
                        <td className="text-center">
                          <button onClick={() => removeFromCart(item.id)} className="cs_cart-table-close border-0 bg-transparent text-danger">
                            <i className="fa-solid fa-xmark" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="col-xl-4">
              <div className="cs_shop-side-spacing">
                <div className="cs_shop-card p-4 border rounded">
                  <h2 className="cs_fs_21 cs_medium mb-3">Cart Totals</h2>
                  <table className="table">
                    <tbody>
                      <tr>
                        <td>Subtotal</td>
                        <td className="text-end">${cartTotal.toFixed(2)}</td>
                      </tr>
                      <tr>
                        <td className="fw-bold">Total</td>
                        <td className="text-end fw-bold">${cartTotal.toFixed(2)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="cs_height_30" />
                  <Link to="/checkout" className="cs_btn cs_style_1 cs_fs_16 cs_medium w-100 text-center">Proceed To Checkout</Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-5">
            <h2 className="mb-4">Your cart is empty</h2>
            <Link to="/shop" className="cs_btn cs_style_1 cs_fs_16 cs_medium">Return To Shop</Link>
          </div>
        )}
      </div>
      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default Cart;
