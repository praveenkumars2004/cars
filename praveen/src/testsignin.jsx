import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "./assets/cars8.jpg"; // Import local image
import "./testsignin.css";

export default function SignInPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([
    { id: 1, name: "User One", email: "user1@example.com", city: "Chennai", password: "1234" },
    { id: 2, name: "User Two", email: "user2@example.com", city: "Bangalore", password: "abcd" },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(false);

  const handleSignIn = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setIsSignedIn(true);
      setName(user.name);
      setCity(user.city);
      setMessage("");
      alert("Successfully signed in");
      navigate("/");
    } else {
      setMessage("Invalid email or password.");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !city || !password) {
      setMessage("Please fill all fields.");
      return;
    }

    const userExists = users.some((u) => u.email === email);

    if (userExists) {
      setMessage("User already exists, try signing in.");
    } else {
      const newUser = {
        id: users.length + 1,
        name,
        email,
        city,
        password,
      };
      setUsers([...users, newUser]);
      setMessage("Registration successful! You can now sign in.");
      setName("");
      setEmail("");
      setCity("");
      setPassword("");
    }
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
    setName("");
    setEmail("");
    setCity("");
    setPassword("");
    setMessage("");
  };

  const handleBack = () => {
    navigate("/");
  };

  if (isSignedIn) {
    return (
      <div
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          paddingTop: "50px",
        }}
      >
        <div className="signin-container">
          <h2>Welcome, {name}!</h2>
          <p>Email: {email}</p>
          <p>City: {city}</p>
          <button onClick={handleSignOut}>Sign Out</button>
          <button onClick={handleBack} style={{ marginLeft: 10 }}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        paddingTop: "50px",
      }}
    >
      <div className="signin-container">
        <h2>Sign In / Register</h2>
        <form>
          <div>
            <label>Name</label><br />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          <div style={{ marginTop: 10 }}>
            <label>Email</label><br />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div style={{ marginTop: 10 }}>
            <label>City</label><br />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter your city"
            />
          </div>
          <div style={{ marginTop: 10 }}>
            <label>Password</label><br />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
        <div className="button-row">
  <button onClick={handleSignIn}>Sign In</button>
  <button onClick={handleRegister}>Register</button>
  <button onClick={handleBack}>Back to Home</button>
</div>
</form>


        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
