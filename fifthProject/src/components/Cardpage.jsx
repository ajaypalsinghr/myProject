import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartPage() {
  // 1. Context se setCart bhi nikal lijiye (Iske liye CartContext mein setCart export hona chahiye)
  const { cart, removeFromCart, setCart } = useCart(); 
  const navigate = useNavigate();

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  // 2. Checkout Function
  const handleCheckout = () => {
    if (cart.length === 0) return;

  navigate("/payment")
    
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <button onClick={() => navigate(-1)} className="mb-6 text-blue-400 font-bold">
        ← Back to Shopping
      </button>
      
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart ({cart.length})</h1>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* List of Products (Aapka map loop yahan rahega) */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-800 p-4 rounded-xl border border-gray-700">
                <div className="flex items-center gap-4">
                  <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-blue-400 font-bold">${item.price}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-2 rounded-lg transition px-4"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Summary Section */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 h-fit shadow-xl">
            <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Order Summary</h2>
            <div className="flex justify-between mb-4">
              <span className="text-gray-400">Items:</span>
              <span className="font-bold">{cart.length}</span>
            </div>
            <div className="flex justify-between text-2xl font-bold border-t border-gray-700 pt-4">
              <span>Total:</span>
              <span className="text-green-400">${totalPrice.toFixed(2)}</span>
            </div>
            
            {/* --- CHECKOUT BUTTON MEIN handleCheckout LAGAYA --- */}
            <button 
              onClick={handleCheckout}
              className="w-full bg-blue-600 mt-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-900/20"
            >
              Checkout Now
            </button>
          </div>
        </div>
      ) : (
        /* Empty Cart Section - Jaisa aapki photo mein tha */
        <div className="text-center py-24 bg-gray-800 rounded-3xl border border-dashed border-gray-600">
          <div className="text-6xl mb-6">🛒</div>
          <p className="text-2xl text-gray-400 mb-8 font-semibold">Aapka cart khali hai! 😅</p>
          <button 
            onClick={() => navigate("/")}
            className="bg-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      )}
    </div>
  );
}

export default CartPage;