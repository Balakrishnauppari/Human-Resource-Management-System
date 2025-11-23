import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { name: orgName, email, password });
      nav('/login');
    } catch (err) {
      setErr(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: "url('/bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        width: "350px",
        padding: "40px",
        background: "rgba(0, 0, 0, 0.45)",
        borderRadius: "14px",
        border: "1px solid rgba(0, 200, 255, 0.6)",
        boxShadow: "0 0 20px rgba(0, 200, 255, 0.4)",
        backdropFilter: "blur(8px)",
        textAlign: "center",
        color: "#00eaff"
      }}>
        <h2 style={{ marginBottom: "25px" }}>Register</h2>

        <form onSubmit={onSubmit}>
          <input
            placeholder="Organisation Name"
            value={orgName}
            onChange={e => setOrgName(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Register
          </button>
        </form>

        {err && <p style={{ color: "red", marginTop: "15px" }}>{err}</p>}

        <p style={{ marginTop: "20px", color: "#fff" }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#00eaff", fontWeight: "bold" }}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "18px",
  borderRadius: "8px",
  border: "1px solid rgba(0, 200, 255, 0.4)",
  background: "rgba(255,255,255,0.1)",
  color: "#00eaff",
  fontSize: "14px",
  outline: "none"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "rgba(0, 200, 255, 0.8)",
  color: "black",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px",
  boxShadow: "0 0 12px rgba(0, 200, 255, 0.7)",
};
