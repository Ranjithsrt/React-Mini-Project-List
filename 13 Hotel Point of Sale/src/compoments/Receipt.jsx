import React from 'react'

const Receipt = ({cart ,orderDetails}) => {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const taxRate = 0.05;
  const tax = subtotal * tax;
  const total = subtotal + tax;
  const date = orderDetails?.date || new Date().toLocaleString("dd-MM-yyyy");
  const orderID = orderDetails?.id || `POS-${Math.floor(Math.random() * 10000)}`;
  return (
    <div id = "receipt-print" className='p-8 bg-white text-slate-600 text-sm font-mono'>
      <h1>GRAND HOTEL</h1>
      <p>123 Main Street, New York, NY 10001</p>
      <p>Phone: 123-456-7890</p>
      <div>
        <p>Date: {date}</p>
        <p>Order ID: {orderID}</p>
      </div>
      <div>
        <div>
          <span>item</span>
          <span>quantity</span>
          <span>price</span>
        </div>
        {cart.map((item) => (
          <div key={item.id}>
            <span>{item.name}</span>
            <span>{item.quantity}</span>
            <span>${item.price}</span>
          </div>
        ))}
      </div>
      <div>
        <div>
          <span>Subtotal:</span>
          <span>${subtotal}</span>
        </div>
        <div>
          <span>Tax:</span>
          <span>${tax}</span>
        </div>
        <div>
          <span>Total:</span>
          <span>${total}</span>
        </div>
      </div>
      <div>
        <p>Thank you for your order!</p>
        <p>Have a nice day!</p>
        <p>GRAND HOTEL</p>
        <p>123 Main Street, New York, NY 10001</p>
        <p>Phone: 123-456-7890</p>
        <p>www.grandhotel.com</p>
        <p>Copyright © 2023 Grand Hotel. All rights reserved.</p>
        <p>visit again</p>
      </div>
    </div>
  )
}

export default Receipt