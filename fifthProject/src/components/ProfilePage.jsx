import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      navigate("/login");
      return;
    }

    // User ki poori detail fetch karein
    fetch("https://dummyjson.com/auth/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error(err));
  }, [navigate]);

  if (!user) return <div className="h-screen bg-gray-900 text-white flex items-center justify-center">Loading Profile...</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-12">
      <div className="max-w-3xl mx-auto bg-gray-800 rounded-3xl border border-gray-700 overflow-hidden shadow-2xl">
        {/* Top Cover/Header */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        
        <div className="px-8 pb-8">
          {/* Profile Image */}
          <div className="relative -mt-16 mb-6">
            <img 
              src={user.image} 
              alt="profile" 
              className="w-32 h-32 rounded-2xl border-4 border-gray-800 shadow-xl object-cover bg-gray-700"
            />
          </div>

          <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
          <p className="text-blue-400 font-medium mb-8">@{user.username}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                <p className="text-xs text-gray-500 uppercase">Email Address</p>
                <p className="font-semibold">{user.email}</p>
              </div>
              <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                <p className="text-xs text-gray-500 uppercase">Phone Number</p>
                <p className="font-semibold">{user.phone}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                <p className="text-xs text-gray-500 uppercase">Gender</p>
                <p className="font-semibold capitalize">{user.gender}</p>
              </div>
              <div className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                <p className="text-xs text-gray-500 uppercase">Birth Date</p>
                <p className="font-semibold">{user.birthDate}</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate("/")}
            className="w-full mt-10 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-bold transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;