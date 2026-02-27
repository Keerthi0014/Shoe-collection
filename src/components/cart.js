import React, { useContext, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from './CartContext';
import './CartPage.css';
import { QRCodeCanvas } from 'qrcode.react';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const [showLocation, setShowLocation] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [locationDetails, setLocationDetails] = useState({
    name: '',
    phoneNo: '',
    country: '',
    state: '',
    city: '',
    streetName: '',
    dNo: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const formRef = useRef(null);

  const countryStateMap = {
    USA: ['California', 'Texas', 'New York', 'Florida'],
    India: ['Andhra Pradesh', 'Telangana', 'Maharashtra', 'Tamil Nadu', 'Kerala', 'Uttar Pradesh'],
    UK: ['England', 'Scotland', 'Wales', 'Northern Ireland'],
    Canada: ['Ontario', 'Quebec', 'British Columbia', 'Alberta'],
  };

  const handleRemove = (id, size) => {
    removeFromCart(id, size);
  };

  const handleDecrease = (id, size) => {
    const item = cart.find((item) => item.id === id && item.size === size);
    if (item && item.quantity > 1) {
      updateQuantity(id, size, item.quantity - 1);
    } else {
      removeFromCart(id, size);
    }
  };

  const handleIncrease = (id, size) => {
    const item = cart.find((item) => item.id === id && item.size === size);
    if (item) {
      updateQuantity(id, size, item.quantity + 1);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  const handleBuyClick = () => {
    setShowLocation(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLocationDetails((prev) => ({ ...prev, [name]: value }));
    if (name === 'country') {
      setLocationDetails((prev) => ({ ...prev, state: '' }));
    }
  };

  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value);
  };

  const handleTransactionIdChange = (e) => {
    setTransactionId(e.target.value);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const requiredFields = ['name', 'phoneNo', 'country', 'state', 'city', 'streetName', 'dNo', 'pincode'];
    const isValid = requiredFields.every((field) => locationDetails[field].trim() !== '');
    if (!isValid || !paymentMethod) {
      if (formRef.current) {
        formRef.current.reportValidity();
      }
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty. Please add items before placing an order.');
      return;
    }

    if (paymentMethod === 'online' && !transactionId.trim()) {
      alert('Please enter the transaction ID.');
      if (formRef.current) {
        formRef.current.reportValidity();
      }
      return;
    }

    const formData = new FormData();
    formData.append('access_key', '42bedf81-5c1e-4496-9b34-28112249353a');
    formData.append('subject', 'New Order Placed');
    formData.append('from_name', 'E-commerce Platform Order');
    formData.append('email', 'ponamandiprashanth445@gmail.com'); 
    formData.append('name', locationDetails.name);

    // Combine all details into a message field, including transaction ID
    const message = `
    
      Order Details:
      -------------------------------------------
      Name: ${locationDetails.name}
      Phone: ${locationDetails.phoneNo}
      Country: ${locationDetails.country}
      State: ${locationDetails.state}
      City: ${locationDetails.city}
      Street: ${locationDetails.streetName}
      Door No: ${locationDetails.dNo}
      Pincode: ${locationDetails.pincode}
      
      Cart Items:
       -------------------------------------------
      ${cart
      .map(
        (item, index) =>
        `${index + 1}. ${item.name} (Size: ${item.size}, Qty: ${item.quantity}, Price: ₹${item.price.toFixed(
          2
        )}, Total: ₹${(item.price * item.quantity).toFixed(2)})`
      )
      .join('\n')}
      
      Total Amount: ₹${total}
      Payment Method: ${paymentMethod}
      ${paymentMethod === 'online' ? `Transaction ID: ${transactionId}` : ''}
    `;
    formData.append('message', message);

    // Log FormData entries for debugging
    for (let [key, value] of formData.entries()) {
      console.log(`FormData: ${key} = ${value}`);
    }

    try {
      const web3Response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const responseData = await web3Response.json();
      console.log('Web3Forms Response:', responseData);

      if (web3Response.ok && responseData.success) {
        setShowSuccessAlert(true);
        cart.forEach((item) => removeFromCart(item.id, item.size));
        setShowLocation(false);
        setLocationDetails({
          name: '',
          phoneNo: '',
          country: '',
          state: '',
          city: '',
          streetName: '',
          dNo: '',
          pincode: '',
        });
        setPaymentMethod('');
        setTransactionId('');
      } else {
        alert(`Failed to submit order: ${responseData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred while submitting the form. Please try again later.');
    }
  };

  const handleCloseAlert = () => {
    setShowSuccessAlert(false);
  };

  const upiId = '9492974445@axl'; // Replace with your actual UPI ID
  const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=Your%20Store%20Name&am=${total}&cu=INR`;

  return (
    <div className="cart-container">
      <Link to="/hero-section" className="continue-shopping">
        ← Continue shopping
      </Link>
      <div className="cart-content">
        <div className="cart-items">
          <h1>
            Shopping cart <span>{cart.length} items</span>
          </h1>
          {cart.map((item) => (
            <div key={`${item.id}-${item.size}`} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <span>{item.name}</span>
                <span>Size:{item.size}</span>
                <div className="quantity-controls">
                  <button className="quantity-btn" onClick={() => handleDecrease(item.id, item.size)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button className="quantity-btn" onClick={() => handleIncrease(item.id, item.size)}>
                    +
                  </button>
                </div>
              </div>
              <span className="item-price">₹{item.price.toFixed(2)}</span>
              <button className="remove-btn" onClick={() => handleRemove(item.id, item.size)}>
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="order-summary">
          <h2>ORDER SUMMARY:</h2>
          <div className="summary-item">
            <span>{cart.length} PRODUCT{cart.length > 1 ? 'S' : ''}</span>
            {cart.map((item, index) => (
              <div key={`${item.id}-${item.size}`} className="product-detail">
                <span>
                  {index + 1}. {item.name} (Size:{item.size},Qty:{item.quantity})
                </span>
                <span>:₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-item"></div>
          <div className="summary-item">
            <span>Delivery</span>
            <span>FREE</span>
          </div>
          <div className="summary-item total">
            <h3>Total</h3>
            <h3>₹{total}</h3>
          </div>
          {!showLocation ? (
            <button className="buy-btn" onClick={handleBuyClick}>
              BUY
            </button>
          ) : (
            <form ref={formRef} className="location-details" onSubmit={handlePlaceOrder}>
              <h3>Enter Location Details</h3>
              <input
                type="text"
                name="name"
                value={locationDetails.name}
                onChange={handleInputChange}
                placeholder="Name"
                required
              />
              <input
                type="text"
                name="phoneNo"
                value={locationDetails.phoneNo}
                onChange={handleInputChange}
                placeholder="Phone Number"
                required
              />
              <div className="dropdown-group">
                <select
                  name="country"
                  value={locationDetails.country}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Country</option>
                  {Object.keys(countryStateMap).map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
              <div className="dropdown-group">
                <select
                  name="state"
                  value={locationDetails.state}
                  onChange={handleInputChange}
                  required
                  disabled={!locationDetails.country}
                >
                  <option value="">Select State</option>
                  {locationDetails.country &&
                    countryStateMap[locationDetails.country].map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                </select>
              </div>
              <input
                type="text"
                name="city"
                value={locationDetails.city}
                onChange={handleInputChange}
                placeholder="City"
                required
              />
              <input
                type="text"
                name="streetName"
                value={locationDetails.streetName}
                onChange={handleInputChange}
                placeholder="Street Name"
                required
              />
              <input
                type="text"
                name="pincode"
                value={locationDetails.pincode}
                onChange={handleInputChange}
                placeholder="Pincode"
                required
              />
              <input
                type="text"
                name="dNo"
                value={locationDetails.dNo}
                onChange={handleInputChange}
                placeholder="Door Number"
                required
              />
              <div className="payment-method">
                <label htmlFor="payment">Payment Method:</label>
                <select
                  id="payment"
                  value={paymentMethod}
                  onChange={handlePaymentChange}
                  required
                >
                  <option value="">Select Payment Method</option>
                  <option value="cash">Cash on Delivery</option>
                  <option value="online">Online payment</option>
                </select>
              </div>
              {paymentMethod === 'online' && (
                <div className="qr-scanner">
                  {total > 0 ? (
                    <>
                      <QRCodeCanvas
                        value={upiUrl}
                        size={256}
                        style={{ width: '100%', height: 'auto', maxWidth: '300px', marginBottom: '10px' }}
                      />
                      <p style={{ fontSize: '0.9em', color: '#333', marginBottom: '10px' }}>
                        Scan the QR code to pay ₹{total} to {upiId} using any UPI app.
                      </p>
                    </>
                  ) : (
                    <p style={{ color: '#ff0000', marginBottom: '10px' }}>
                      Please add items to the cart to generate a payment QR code.
                    </p>
                  )}
                  <label htmlFor="transaction-id" style={{ display: 'block', marginBottom: '5px', marginTop: '10px' }}>
                    Transaction ID:
                  </label>
                  <input
                    type="text"
                    id="transaction-id"
                    value={transactionId}
                    onChange={handleTransactionIdChange}
                    placeholder="Enter Transaction ID"
                    required
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                  />
                  <p style={{ fontSize: '0.8em', color: '#777', marginTop: '5px' }}>
                    Please enter the transaction ID from your online payment.
                  </p>
                </div>
              )}
              <button className="place-order-btn" type="submit">
                Place Order
              </button>
            </form>
          )}
        </div>
      </div>
      {showSuccessAlert && (
        <div
          className="success-alert"
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'linear-gradient(135deg, #4CAF50, #45a049)',
            color: 'white',
            padding: '30px 50px',
            borderRadius: '12px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            animation: 'fadeIn 0.5s ease-in-out',
            maxWidth: '400px',
            width: '90%',
            fontFamily: "'Arial', sans-serif",
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '24px', lineHeight: '1', color: '#ffffff' }}>
              ✅
            </span>
            <span style={{ fontSize: '18px', fontWeight: '600', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
              Order Placed Successfully!
            </span>
          </div>
          <button
            onClick={handleCloseAlert}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              fontSize: '18px',
              cursor: 'pointer',
              padding: '5px 10px',
              borderRadius: '50%',
              transition: 'background 0.2s',
            }}
            onMouseOver={(e) => (e.target.style.background = 'rgba(255,255,255,0.3)')}
            onMouseOut={(e) => (e.target.style.background = 'rgba(255,255,255,0.2)')}
          >
            ×
          </button>
          <style>
            {`
              @keyframes fadeIn {
                from { opacity: 0; transform: translate(-50%, -60%); }
                to { opacity: 1; transform: translate(-50%, -50%); }
              }
            `}
          </style>
        </div>
      )}
    </div>
  );
};

export default CartPage;