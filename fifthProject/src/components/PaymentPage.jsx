import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function PaymentPage() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleFinalPayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulated Processing (2.5 seconds ka wait)
    setTimeout(() => {
      setIsProcessing(false);

      // --- NAYA LOGIC: Order Details Create Karna ---
      const orderId = Math.floor(Math.random() * 1000000);
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleString(),
        items: cart,
        total: totalPrice,
        status: "Delivered"
      };

      // 1. Purane orders nikaalo LocalStorage se
      const existingOrders = JSON.parse(localStorage.getItem("myOrders") || "[]");
      
      // 2. Naya order sabse upar add karo
      const updatedOrders = [newOrder, ...existingOrders];
      
      // 3. Wapas LocalStorage mein save karo
      localStorage.setItem("myOrders", JSON.stringify(updatedOrders));

      // User ko success message dikhao
      alert(`Payment Successful! 🎉 Order ID: #${orderId}`);

      // Cleanup
      setCart([]); 
      localStorage.removeItem("myCart");
      
      // Orders page par redirect
      navigate("/orders");
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      {/* Aapka Card Design */}
      <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Secure Checkout</h2>
        
        <div className="bg-gray-700 p-4 rounded-xl mb-6 flex justify-between items-center">
          <span className="text-gray-300">Amount to Pay:</span>
          <span className="text-green-400 font-bold text-xl">${totalPrice.toFixed(2)}</span>
        </div>

        <form onSubmit={handleFinalPayment} className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 block mb-1">Card Holder Name</label>
            <input 
              required 
              type="text" 
              className="w-full bg-gray-900 border border-gray-600 p-3 rounded-lg outline-none focus:border-blue-500 transition-all" 
              placeholder="John Doe" 
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 block mb-1">Card Number</label>
            <input 
              required 
              type="text" 
              maxLength="16" 
              className="w-full bg-gray-900 border border-gray-600 p-3 rounded-lg outline-none focus:border-blue-500 transition-all" 
              placeholder="xxxx xxxx xxxx xxxx" 
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">Expiry</label>
              <input 
                required 
                type="text" 
                placeholder="MM/YY" 
                className="w-full bg-gray-900 border border-gray-600 p-3 rounded-lg outline-none focus:border-blue-500 transition-all" 
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">CVV</label>
              <input 
                required 
                type="password" 
                maxLength="3" 
                placeholder="***" 
                className="w-full bg-gray-900 border border-gray-600 p-3 rounded-lg outline-none focus:border-blue-500 transition-all" 
              />
            </div>
          </div>

          <button 
            disabled={isProcessing}
            className={`w-full py-4 rounded-xl font-bold mt-4 transition-all ${
              isProcessing ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
            }`}
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                Processing Payment...
              </span>
            ) : `Pay $${totalPrice.toFixed(2)}`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PaymentPage;