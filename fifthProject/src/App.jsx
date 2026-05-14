
import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/navbar/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ProductDetail from './components/ProductDetail';
import CartPage from './components/Cardpage';
import PaymentPage from './components/PaymentPage';
import OrdersPage from './components/OrderPage';
import ProfilePage from './components/ProfilePage';
import WishlistPage from './components/WishlistPage';
function App()
{
  return(
    <>
     <Navbar></Navbar>
     
     <Routes>
      <Route path="/" element={<Dashboard/>}/>
        <Route path="/Login" element={<Login/>}/>
         <Route path="/product/:id" element={<ProductDetail/>}/>
              <Route path="/cart" element={<CartPage/>}/>
              <Route path="/payment" element={<PaymentPage/>}> </Route>
                  <Route path="/orders" element={<OrdersPage/>}> </Route>
                     <Route path="/profile" element={<ProfilePage/>}> </Route>
                     <Route path="/wishlist" element={<WishlistPage/>}> </Route>

     </Routes>
 
    </>
  )
}
export default App;
