import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
   import { useState, useEffect } from "react";
const Navbar = () => {
  const {cart}=useCart()
  
    const navigate = useNavigate();


 

// Dashboard component ke andar:
const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme(theme === "dark" ? "light" : "dark");
};


  return (
    <nav className="bg-blue-950 p-4 text-white shadow-lg flex justify-between items-center
     sticky top-0 z-50">
      <h1 className="text-xl font-bold uppercase tracking-wider">TofoWeb</h1>
      <div className="space-x-4">

<button 
  onClick={toggleTheme}
  className="p-2 rounded-lg bg-gray-700 dark:bg-gray-200 text-yellow-400 dark:text-gray-800 transition-all shadow-md"
>
  {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
</button>

 <button 
  onClick={() => navigate("/cart")}
  className="relative bg-gray-700 p-3 rounded-full hover:bg-gray-600 transition"
>
  🛒
  {cart.length > 0 && (
    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
      {cart.length}
    </span>
  )}
</button>
      </div>

      
    </nav>
  );
};
export default Navbar;





// UI mein kahin bhi:
