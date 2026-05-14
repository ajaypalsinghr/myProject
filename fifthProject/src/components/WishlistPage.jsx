import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            My Wishlist <span className="text-red-500">❤️</span>
          </h1>
          <button 
            onClick={() => navigate("/")}
            className="text-blue-400 hover:underline text-sm font-medium"
          >
            ← Back to Shopping
          </button>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <div 
                key={item.id} 
                className="bg-gray-800 p-4 rounded-2xl border border-gray-700 hover:border-red-500/50 transition-all group"
              >
                {/* Product Image */}
                <div className="overflow-hidden rounded-xl mb-4 h-48">
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                  />
                </div>

                {/* Product Info */}
                <h3 className="font-semibold text-lg truncate mb-1">{item.title}</h3>
                <p className="text-blue-400 font-bold text-xl mb-4">${item.price}</p>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      addToCart(item);
                      removeFromWishlist(item.id);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl text-sm font-bold transition-colors shadow-lg active:scale-95"
                  >
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-3 bg-gray-700 hover:bg-red-500/20 rounded-xl text-red-500 transition-all border border-gray-600"
                    title="Remove from wishlist"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State Design */
          <div className="flex flex-col items-center justify-center py-24 bg-gray-800/50 rounded-3xl border border-dashed border-gray-700">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-400">Wishlist Khali Hai!</h2>
            <p className="text-gray-500 mt-2 mb-8">Apne manpasand items ko yahan save karein.</p>
            <button 
              onClick={() => navigate("/")}
              className="bg-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-xl"
            >
              Start Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default WishlistPage;