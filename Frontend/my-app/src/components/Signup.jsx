import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css"

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async(e) => {
    try{
      e.preventDefault();
     
      const result = await axios.post("http://localhost:5000/Signupdata", form);
      console.log(result.data)
      alert(result.data.message)
      
      
     
    } catch(e) {
      console.log(e);
    }
  };

    const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="signup-container">
      <div className="signup-form-section">
        <form className="signup-form" onSubmit={handleSubmit}>
          <h2>Get Started Now</h2>

          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>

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

          <button type="submit" className="signup-button">Sign Up</button>
      <div className="login-redirect">
            <p>Already have an account? <span onClick={goToLogin} className="login-link">Login here</span></p>
          </div>
          
        </form>
      </div>

      <div className="signup-image-section">
        <img
          src="https://images.pexels.com/photos/15951942/pexels-photo-15951942.jpeg"
          alt="signup"
        />
      </div>
    </div>
  );
}