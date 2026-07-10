import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import { auth } from "../firebase";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [showOTP, setShowOTP] = useState(false);

  const loginWithEmail = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful ☕");

      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  const sendOTP = async () => {
    try {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier =
          new RecaptchaVerifier(
            auth,
            "recaptcha-container",
            {}
          );
      }

      const confirmationResult =
        await signInWithPhoneNumber(
          auth,
          phone,
          window.recaptchaVerifier
        );

      window.confirmationResult =
        confirmationResult;

      setShowOTP(true);

      alert("OTP Sent");
    } catch (error) {
      alert(error.message);
    }
  };

  const verifyOTP = async () => {
    try {
      await window.confirmationResult.confirm(
        otp
      );

      alert("Login Successful");

      navigate("/dashboard");
    } catch {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>☕ Adi's Cafe</h1>

        <p>
          Login to Order Food & Reserve Tables
        </p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button onClick={loginWithEmail}>
          Login with Email
        </button>

        <div className="divider">
          OR
        </div>

        {!showOTP ? (
          <>
            <input
              type="tel"
              placeholder="+919876543210"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
            />

            <button onClick={sendOTP}>
              Send OTP
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
            />

            <button onClick={verifyOTP}>
              Verify OTP
            </button>
          </>
        )}

        <div id="recaptcha-container"></div>

        <p className="register-link">
          New Customer?
          <Link to="/register">
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;