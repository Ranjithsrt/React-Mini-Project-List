import React from "react";

const OrderHistory = ({ Orders,onClose ,onPrint}) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className=" w-full max-w-lg bg-white rounded-2xl p-4 ">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Order History</h1>
          <button className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center" onClick={onClose}>
            x
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {Orders.length === 0 ? (
            // ✅ Empty Cart UI
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <Clock size={48} />
              <p className="mt-2">No orders found!</p>
            </div>
          ) : (
             <div>
               {Orders.reverse().map((order) => (
                 <div
                   key={order.id}
                   className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all cursor-pointer group active:scale-95"
                   onClick={() => onPrint(order)}
                 >
                   <div className="flex items-center justify-between">
                     <div>
                       <p className="text-lg font-semibold">{order.date}</p>
                       <p className="text-sm text-slate-500">{order.id}</p>
                     </div>
                     <p className="text-lg font-semibold">${order.total}</p>
                   </div>
                 </div>
               ))}
             </div>
          )}
        </div>
        <div className="text-sm text-slate-500">
            showing last {Orders}
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
