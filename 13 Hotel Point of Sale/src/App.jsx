import CartSidebar from "./compoments/CartSidebar.jsx";
import OrderHistory from "./compoments/OrderHistory.jsx";
import Receipt from "./compoments/Receipt.jsx";
import { Pizza, Clock, Search} from "lucide-react";
import MenuData from "./data/menu.json";
import MenuTile from "./compoments/MenuTile.jsx";
import { useState, useEffect } from "react";
import "./index.css";

const App = () => {
  const [showHistory, setShowHistory] = useState(true);
  const [printOrder, setPrintOrder] = useState(null);
  // load previous cart item from ls
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem("hotel-pos-cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // load previous order from ls
  const [order, setOrder] = useState(() => {
    const storedOrder = localStorage.getItem("hotel-pos-order");
    return storedOrder ? JSON.parse(storedOrder) : [];
  });

  useEffect(() => {
    localStorage.setItem("hotel-pos-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("hotel-pos-order", JSON.stringify(order));
  }, [order]);

  // update cart item

  const updateCart = (item, quantity) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);

      // If item already exists in cart
      if (existing) {
        const newQty = existing.quantity + quantity;

        // Remove item if quantity becomes 0 or less
        if (newQty <= 0) {
          return prev.filter((i) => i.id !== item.id);
        }

        // Update quantity
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: newQty } : i,
        );
      }

      // If item not in cart and quantity is positive → add item
      if (quantity > 0) {
        return [...prev, { ...item, quantity }];
      }

      // Otherwise, return cart as is
      return prev;
    });
    console.log(cart);
    
  };




  const categories = ["All", ...new Set(MenuData.map((item) => item.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMenu = MenuData.filter((item) => {
    // Filter by category
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    // Filter by search
    const matchSearchTerm = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchSearchTerm && matchCategory;
  });

  //  console.log(filteredMenu);

  // clear cart
  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      setCart([]);
    }
  };

  // print receipt
  const handlePrint = () => {
    const neworder = {
      id: order.length + 1,
      items: cart,
      date: new Date().toLocaleString("dd-MM-yyyy"),
      total : cart.reduce((total, item) => total + item.price * item.quantity, 0),  
    };
    setOrder((prev) => [...prev, neworder]);

    setPrintOrder(neworder);
     
    setTimeout(() => {
      window.print();
      setCart([]);
      setPrintOrder(null);
    }, 100);
  };

  const handleHistoryPrint = (order) => {
    setPrintOrder(order);
    setTimeout(() => {
      window.print();
      setPrintOrder(null);
    }, 100);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden ">
      {/* main content  */}
      <main className="flex-1 flex flex-col  min-w-0 ">
        <header className="bg-white border-b border-slate-200 p-6  flex items-center justify-between  ">
          {/* Brand name */}
          <div className="flex items-center">
            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-4 mb-2 text-orange-500">
                <Pizza className="mr-2" size={32} /> Foodie POS
              </h1>
              <p className="text-sm text-slate-400 font-medium">
                Table #04 - Cashier : Admin
              </p>
            </div>
          </div>
          {/* Header + search */}
          <div className="flex items-center space-x-4">
            <button className="flex items-center gap-2 text-slate-600 hover:text-slate-800 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm transition " onClick={() => setShowHistory(true)}>
              <Clock />
              History
            </button>
            <div className="relative">
              <Search className="absolute top-2.5 left-2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-slate-100 hover:bg-slate-200 focus:ring-2 focus:ring-slate-400 w-64 transition-all text-sm border-0 rounded-xl"
                placeholder="Search for a Food..."
              />
            </div>
          </div>
        </header>
        {/* Categories */}
        <div className="p-6 overflow-x-auto bg-white border-b border-slate-200 no-scrollbar">
          <div className="flex space-x-2">
            <div className="flex items-center gap-4 px-6 py-4">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`
                    px-5 py-2 ${
                      selectedCategory === category
                        ? "bg-slate-900 text-white shadow-lg shadow-slate-200 scale-105"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800"
                    }
                    
                    `}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menuv Tiles */}

        <div className="p-6 overflow-y-auto bg-white border-b border-slate-200 custom-scrollbar ">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filteredMenu.map((item) => (
              <MenuTile key={item.id} item={item} onUpdate={updateCart} />
            ))}
          </div>
        </div>
      </main>

      {/* cart sidebar */}
      <aside className="w-100 shrink-0">
        <CartSidebar cart={cart} onClear={handleClear} onUpdate={updateCart} onPrint={handlePrint} />
      </aside>

      <div id="printable-area" className="hidden">
        <Receipt orderDetails={printOrder} cart={printOrder? printOrder.items : cart}/>
      </div>

      {
        showHistory && (
          <OrderHistory  orders ={order} onClose={() => setShowHistory(false)} onPrint={handleHistoryPrint}/>
        )
      }
    </div>
  );
};

export default App;
