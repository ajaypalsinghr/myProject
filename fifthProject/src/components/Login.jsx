
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgimage from '../assets/mySecondImg.jpg'
import mybgimage from '../assets/myThirdImg.jpg';
function Login()
{
  const [username,setUserName]=useState("");
  const [password,setPassword]=useState("")
  const navigate=useNavigate()

const handleLogin = async () => {
    console.log("Button Clicked!"); // Check karne ke liye ki button kaam kar raha hai
    
    try {
        const response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: username,    // Direct value daal di testing ke liye
                password: password,
                expiresInMinute:30,
            }),
              credentials: 'include'
        });
        
        const data = await response.json();
        console.log("Server Response:", data);

        if (response.ok) { // Check ki status 200 hai ya nahi
            console.log("TOKEN MIL GAYA:", data.accessToken);
            localStorage.setItem('userToken', data.accessToken);
            alert("SUCCESS! Token console mein dekho.");
            navigate("/")
        } else {
            console.log("SERVER NE MANA KIYA:", data.message);
            alert("FAILED: " + data.message);
        }
    } catch (err) {
        console.log("NETWORK ERROR:", err);
    }
};
  return(
    <div className=" flex flex-col md:flex-row items-center text-center md:justify-center h-screen bg-cover" 
    style={{backgroundImage:`url(${bgimage}) `,"background":"cover" }}>
      
<div className=" rounded-2xl mt-2"  style={{backgroundImage:`url(${mybgimage}) `,"background":"cover" }} >
  <h1 className="text-center font-bold text-3xl">Login Page</h1>
<div className="p-2 m-2 flex items-center">
  <label htmlFor="name" className="mr-2 w-24 font-semibold">Name:</label>
  <input type="text"placeholder="enter name" className="flex-1 bg-white w-60 py-1.5 border rounded border border-black  "value={username}
  onChange={(e)=>setUserName(e.target.value)}/>
</div>
<div className="p-2 m-2 flex items-center">
  <label htmlFor="password" className="mr-2 w-24 font-semibold">Password:</label>
  <input type="password"placeholder="enter password" className = "flex-1 bg-white py-1.5  border rounded border border-black " value={password}
  onChange={(e)=>setPassword(e.target.value)}/>
</div>
<button className="bg-black rounded-2xl text-white p-2 hover:bg-amber-700"onClick={handleLogin}>Login</button>
</div>
    </div>
  )
}
export default Login;
