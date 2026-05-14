import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams(); // URL se ID nikalne ke liye
  const navigate = useNavigate();
  const { addToCart, addToWishlist, wishlist } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    // DummyJSON se single product fetch karna
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setMainImage(data.thumbnail);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-white text-2xl font-bold">
      Loading Details...
    </div>
  );

  const isFavorite = wishlist?.some(w => w.id === product.id);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-12">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition"
      >
        ← Back to Dashboard
      </button>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Left Side: Images Section */}
        <div className="space-y-4">
          <div className="bg-gray-800 rounded-3xl overflow-hidden border border-gray-700 h-[400px] flex items-center justify-center">
            <img src={mainImage} alt={product.title} className="max-h-full object-contain p-4 transition-all duration-500 hover:scale-105" />
          </div>
          {/* Sub Images Gallery */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((img, index) => (
              <img 
                key={index}
                src={img}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 transition-all ${mainImage === img ? 'border-blue-500' : 'border-gray-700 opacity-60 hover:opacity-100'}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Info Section */}
        <div className="flex flex-col">
          <span className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2">{product.category}</span>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          
          {/* Rating & Reviews */}
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
              ⭐ {product.rating}
            </div>
            <span className="text-gray-500 text-sm">|</span>
            <span className="text-gray-400 text-sm">{product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}</span>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="text-4xl font-extrabold text-white mb-10">
            ${product.price}
            {product.discountPercentage && (
              <span className="text-sm text-green-500 ml-3 bg-green-500/10 px-2 py-1 rounded-lg">
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-auto">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-bold text-lg transition shadow-xl shadow-blue-900/20 active:scale-95"
            >
              Add to Cart
            </button>
            <button 
              onClick={() => isFavorite ? null : addToWishlist(product)}
              className={`p-4 rounded-2xl border-2 transition-all ${isFavorite ? 'bg-red-500/10 border-red-500 text-red-500' : 'border-gray-700 text-gray-400 hover:border-red-500 hover:text-red-500'}`}
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;