
 import React, { useState, useEffect } from "react";
 import { useNavigate } from "react-router-dom";
 
 const LoginPage = () => {
   const navigate = useNavigate();
   const [email, setEmail] = useState("eve.holt@reqres.in");
   const [password, setPassword] = useState("");
   const [error, setError] = useState("");
 
   useEffect(() => {
     if (localStorage.getItem("token")) {
       navigate("/");
     }
   }, [navigate]);
 
   const handleSubmit = async (e) => {
   e.preventDefault();
   setError("");
   try {
     const res = await fetch("https://reqres.in/api/login", {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
         "x-api-key": "reqres-free-v1"
       },
       body: JSON.stringify({ email, password }),
     });
     const data = await res.json();
     
     // Check if token exists (successful login)
     if (res.ok && data.token) {
       localStorage.setItem("token", data.token);
       navigate("/");
     } else {
       setError(data.error || "Invalid credentials");
     }
   } catch {
     setError("Network error");
   }
 };
   
 
   return (
     <div className="login-container">
       <h2>Login</h2>
       <form onSubmit={handleSubmit} className="form">
         <label>
           Email
           <input
             type="email"
             value={email}
             onChange={(e) => setEmail(e.target.value)}
             required
             placeholder="eve.holt@reqres.in"
           />
         </label>
         <label>
           Password
           <input
             type="password"
             value={password}
             onChange={(e) => setPassword(e.target.value)}
             required
             placeholder="tailwind"
           />
         </label>
         {error && <div className="error">{error}</div>}
         <button type="submit">Login</button>
       </form>
     </div>
   );
 };
 
 export default LoginPage;
