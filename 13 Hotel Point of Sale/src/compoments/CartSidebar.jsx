import React from "react";
import { Trash2, ShoppingBasket, Minus, Plus,Printer } from "lucide-react";

const CartSidebar = ({ cart, onClear, onUpdate, onPrint }) => {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const taxRate = 0.05;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <div className="h-full flex flex-col bg-white border-l border-slate-200 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold">New Order</h2>
        <button
          className="text-red-500 hover:text-red-600 flex items-center gap-1"
          onClick={onClear}
        >
          <Trash2 size={18} /> Clear all
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {cart.length === 0 ? (
          // ✅ Empty Cart UI
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <ShoppingBasket size={48} />
            <p className="mt-2">Your cart is empty!</p>
          </div>
        ) : (
          // ✅ Render cart items ONCE
          cart.map((item) => (
            <div
              key={item.id}
              className="p-4 border-b border-slate-200 flex items-center justify-between group"
            >
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-sm text-slate-500">{item.category}</p>
              <p className="text-sm font-semibold">${item.price}</p>

              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => onUpdate(item, -1)}
                  className="p-1 border rounded"
                >
                  <Minus size={16} />
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => onUpdate(item, 1)}
                  className="p-1 border rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Subtotal:</p>
          <p className="text-sm font-semibold">${subtotal.toFixed(2)}</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-sm font-semibold">Tax:</p>
          <p className="text-sm font-semibold">${tax.toFixed(2)}</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <p className="text-lg font-semibold">Total:</p>
          <p className="text-lg font-semibold">${total.toFixed(2)}</p>
        </div>
        <button className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2" onClick={onPrint} disabled={cart.length === 0}>
          <Printer size={24} /> print receipt
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;
