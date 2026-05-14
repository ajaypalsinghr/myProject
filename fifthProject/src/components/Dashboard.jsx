import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  
  // --- NAYA STATE SIDEBAR KE LIYE ---
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigate = useNavigate();
  const { wishlist, addToWishlist, removeFromWishlist, addToCart } = useCart();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const userRes = await fetch("https://dummyjson.com/auth/me", {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });
        const userData = await userRes.json();
        setUser(userData);

        const catRes = await fetch("https://dummyjson.com/products/categories");
        const catData = await catRes.json();
        setCategories(catData.slice(0, 10));

        
        setLoading(false);
      } catch (err) {
        console.error("Error:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  useEffect(() => {
    let url = "https://dummyjson.com/products?limit=10";
    if (searchTerm) {
      url = `https://dummyjson.com/products/search?q=${searchTerm}`;
    } else if (selectedCategory) {
      url = `https://dummyjson.com/products/category/${selectedCategory}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, [searchTerm, selectedCategory]);

  if (loading) return <div className="h-screen flex items-center justify-center text-white bg-gray-900">Loading...</div>;

  return (
    <div className="min-h-screen text-white p-6 bg-gray-900">
      
      {/* Header Section */}
      <div className="flex justify-between items-center bg-gray-800 p-4 rounded-xl mb-8 border border-gray-700">
        <div className="flex items-center gap-4">
          {/* --- SIDEBAR KHOLNE KA BUTTON --- */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className={`p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition ${isSidebarOpen ? 'hidden' : 'block'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/profile")}>
            <img src={user?.image} alt="profile" className="w-10 h-10 rounded-full border border-blue-500" />
            <span className="hidden sm:block font-bold">{user?.firstName}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/wishlist")} className="bg-gray-700 p-2 rounded-lg relative">
            ❤️ {wishlist?.length > 0 && <span className="absolute -top-2 -right-2 bg-red-600 text-[10px] px-1.5 rounded-full">{wishlist.length}</span>}
          </button>
          <button onClick={() => {localStorage.removeItem("userToken"); navigate("/login");}} className="bg-red-500 px-4 py-2 rounded-lg text-sm font-bold">Logout</button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 relative">
        
        {/* --- SIDEBAR (BAND/CHALU LOGIC) --- */}
        {isSidebarOpen && (
          <aside className="w-full md:w-64 bg-gray-800 p-5 rounded-2xl h-fit border border-gray-700 shadow-xl transition-all animate-in slide-in-from-left">
            <div className="flex justify-between items-center mb-5 border-b border-gray-700 pb-3">
              <h2 className="text-xl font-bold text-blue-400">Categories</h2>
              {/* --- SIDEBAR BAND KARNE KA BUTTON --- */}
              <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-white text-xl">✕</button>
            </div>
            <ul className="space-y-2">
              <li 
                onClick={() => setSelectedCategory("")}
                className={`cursor-pointer p-3 rounded-xl transition ${!selectedCategory ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
              >
                All Products
              </li>
              {categories.map((cat) => (
                <li 
                  key={cat.slug} 
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`cursor-pointer p-3 rounded-xl capitalize transition ${selectedCategory === cat.slug ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
                >
                  {cat.name}
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Featured Products</h1>
            <input 
              type="text" 
              placeholder="Search..." 
              className="p-2 rounded-lg bg-gray-800 border border-gray-700 text-sm focus:outline-none"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item) => (
              <div key={item.id} onClick={()=>navigate(`/product/${item.id}`)} className="bg-gray-800 p-4 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all group">
                <div className="h-40 overflow-hidden rounded-xl mb-3">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                </div>
                <h3 className="font-bold text-sm truncate">{item.title}</h3>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-blue-400 font-bold">${item.price}</span>
                  <div className="flex gap-2">
                    <button onClick={() => wishlist?.some(w => w.id === item.id) ? removeFromWishlist(item.id) : addToWishlist(item)} className="p-2 bg-gray-700 rounded-lg">
                      <svg className={`w-4 h-4 ${wishlist?.some(w => w.id === item.id) ? 'fill-red-500 stroke-red-500' : 'stroke-gray-400'}`} viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
                    </button>
                    <button onClick={() => addToCart(item)} className="bg-gray-700 p-2 rounded-lg hover:bg-blue-600">+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;