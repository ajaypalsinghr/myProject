import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // --- 1. Initial State: Pehle dekho LocalStorage mein kuch hai kya ---
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("myCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // NAYA: Wishlist ki initial state
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("myWishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // --- 2. Save to LocalStorage: Jab bhi cart ya wishlist change ho ---
  useEffect(() => {
    localStorage.setItem("myCart", JSON.stringify(cart));
  }, [cart]);

  // NAYA: Wishlist ko save karne ke liye
  useEffect(() => {
    localStorage.setItem("myWishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // --- 3. Cart Functions (Aapka Purana Code) ---
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    // Alert ki jagah ab aap chaho toh toast notification bhi laga sakte ho aage
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // --- 4. NAYA Wishlist Logic ---
  const addToWishlist = (product) => {
    // Check karo kahi item pehle se toh nahi hai
    if (!wishlist.find((item) => item.id === product.id)) {
      setWishlist((prev) => [...prev, product]);
    }
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        setCart, 
        addToCart, 
        removeFromCart, 
        wishlist,           // Naya
        addToWishlist,      // Naya
        removeFromWishlist  // Naya
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);