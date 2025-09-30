import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [captchaImage, setCaptchaImage] = useState("");
  const [captchaText, setCaptchaText] = useState("");

  const fetchCaptcha = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/captcha", {
        responseType: "text",
        withCredentials: true, 
      });
      console.log("Captcha API response:", res);
      setCaptchaImage(res.data);
    } catch (error) {
      console.error("Error fetching captcha:", error);
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting Forgot Password", { email, captcha: captchaText });
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email, captcha: captchaText },
        { withCredentials: true } 
      );
      setMsg(res.data.message);
    } catch (err) {
      console.error("Forgot Password Error:", err);
      setMsg(err.response?.data?.message || "Error occurred");
    }
  };

  return (
   <div className="forgot-password-container">
  <h2>Forgot Password</h2>
  <form onSubmit={handleSubmit} className="forgot-password-form">
    <input
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />

    <div className="captcha-section">
      <input
        type="text"
        placeholder="Enter Captcha"
        value={captchaText}
        onChange={(e) => setCaptchaText(e.target.value)}
      />
      <div className="captcha-image" dangerouslySetInnerHTML={{ __html: captchaImage }} />
      <button type="button" className="refresh-btn" onClick={fetchCaptcha}>
        Refresh Captcha
      </button>
    </div>

    <button type="submit" className="submit-btn">Send Reset Link</button>
  </form>
  <p className="message">{msg}</p>
</div>

  );
}
