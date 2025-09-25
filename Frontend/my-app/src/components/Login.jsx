import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

     const checkResponse = await axios.post("http://localhost:5000/check-email", {
        email: form.email
      });
      if(checkResponse.data.message==="fail"){
        alert("You Don't Have Acoount!!")
      }
      else{
           alert("Login Successful!!");
    navigate("/");
      }
   
  };

  return (
    
    <div className="login-container">
      <div className="login-image-section">
        <img
          src="https://images.pexels.com/photos/15951942/pexels-photo-15951942.jpeg"
          alt="login"
        />
      </div>

      <div className="login-form-section">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Sign in to your account</p>

          <div className="form-group">
            <label>Email address:</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="login-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#forgot" className="forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="login-button">Login</button>
          
          <div className="signup-link">
            Don't have an account? <a href="/sign-up">Sign up</a>
          </div>
        </form>
      </div>
    </div>
  );
}