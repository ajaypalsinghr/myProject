import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("myOrders") || "[]");
    setOrders(savedOrders);
  }, []);

  return (
    <div className="min-h-screen p-10 bg-[var(--main-bg)] 
    text-[var(--main-text)]">
      <button onClick={() => navigate("/")} className="mb-6 text-blue-400">← Back to Dashboard</button>
      <h1 className="text-3xl font-bold mb-8">My Orders History 📦</h1>

      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.orderId} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg">
              <div className="flex justify-between border-b border-gray-700 pb-3 mb-4">
                <span className="text-gray-400 text-sm font-medium">Order ID: #{order.orderId}</span>
                <span className="text-blue-400 font-bold">${order.total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mb-4 italic">Date: {order.date}</p>
              
              <div className="flex gap-4 overflow-x-auto pb-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex-shrink-0 text-center">
                    <img src={item.thumbnail} alt="" className="w-16 h-16 object-cover rounded-lg border border-gray-600" />
                    <p className="text-[10px] mt-1 text-gray-400 truncate w-16">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-800 rounded-3xl border border-dashed border-gray-600">
          <p className="text-xl text-gray-500">Abhi tak koi order nahi kiya hai! 🛍️</p>
        </div>
      )}
    </div>
  );
}

export default OrdersPage;