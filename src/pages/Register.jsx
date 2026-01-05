// Register.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    contact: "",
    gender: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const id = "register-page-styles";
    if (document.getElementById(id)) return;
    const css = `
      :root{--accent:#0066ff;--accent-2:#0b84ff;--muted:#6b7280;--bg:#f6f8fb;--card:#ffffff}
      *{box-sizing:border-box}
      body{font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;}
      .rp-viewport{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg, #eef6ff 0%, #f6f8fb 100%)}
      .rp-card{width:100%;max-width:980px;background:var(--card);border-radius:14px;box-shadow:0 10px 30px rgba(13,38,76,0.08);display:grid;grid-template-columns:1fr 420px;overflow:hidden}
      .rp-info{padding:48px 40px;background:linear-gradient(180deg, rgba(11,132,255,0.06), rgba(6,34,75,0.02));display:flex;flex-direction:column;gap:18px}
      .rp-brand{display:flex;align-items:center;gap:12px}
      .rp-logo{width:48px;height:48px;border-radius:10px;background:linear-gradient(135deg,var(--accent),var(--accent-2));display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700}
      .rp-h1{font-size:22px;font-weight:700;color:#08326a;margin:6px 0}
      .rp-sub{color:var(--muted);line-height:1.5}
      .rp-features{display:flex;flex-direction:column;gap:12px;margin-top:18px}
      .rp-feature{display:flex;gap:12px;align-items:center}
      .rp-feature .dot{width:12px;height:12px;border-radius:50%;background:var(--accent)}
      .rp-formwrap{padding:36px 36px;background:transparent;display:flex;align-items:center;justify-content:center}
      .rp-form{width:100%;max-width:360px}
      .rp-title{font-size:20px;font-weight:700;color:#06244b;margin-bottom:6px}
      .rp-lead{color:var(--muted);font-size:14px;margin-bottom:18px}
      .rp-input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid #e6e9ef;font-size:14px;background:#fff;outline:none;transition:box-shadow .15s, border-color .15s;margin-top:12px;}
      .rp-input:focus{border-color:var(--accent);box-shadow:0 6px 18px rgba(11,132,255,0.08)}
      .rp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px 14px;border-radius:10px;border:none;background:linear-gradient(90deg,var(--accent),var(--accent-2));color:#fff;font-weight:600;cursor:pointer;font-size:15px;box-shadow:0 8px 20px rgba(11,132,255,0.12);margin-top:16px;}
      .rp-btn:disabled{opacity:.65;cursor:not-allowed}
      .rp-error{background:#fff6f6;border:1px solid #ffd6d6;color:#7f1d1d;padding:10px;border-radius:8px;font-size:13px;margin-bottom:12px;margin-top:12px;}
      .rp-note{font-size:13px;color:var(--muted);margin-top:14px;text-align:center}
      .rp-links{display:flex;justify-content:center;gap:6px;margin-top:6px}
      .rp-links a{color:var(--accent);text-decoration:none;font-weight:600}
      @media (max-width:880px){
        .rp-card{grid-template-columns:1fr;padding:0}
        .rp-info{display:none}
        .rp-card{border-radius:12px}
      }
    `;
    const style = document.createElement("style");
    style.id = id;
    style.innerHTML = css;
    document.head.appendChild(style);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    setError("");
    if (!form.username.trim()) return setError("Username is required") || false;
    if (!form.email.trim()) return setError("Email is required") || false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(form.email)) return setError("Please enter a valid email address") || false;
    if (!form.password) return setError("Password is required") || false;
    if (form.password.length < 6) return setError("Password must be at least 6 characters") || false;
    if (!form.contact.trim()) return setError("Contact is required") || false;
    if (!form.gender) return setError("Please select gender") || false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setError("");
      const res = await axios.post("http://localhost:5000/api/register", form);
      alert(res.data.message || "Registered successfully!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rp-viewport">
      <div className="rp-card">
        <div className="rp-info" aria-hidden>
          <div className="rp-brand">
            <div className="rp-logo">LM</div>
            <div>
              <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>Your Company</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Secure registration</div>
            </div>
          </div>
          <h3 className="rp-h1">Join us today!</h3>
          <p className="rp-sub">Create your account to access your dashboard, manage projects, and collaborate securely.</p>
          <div className="rp-features">
            <div className="rp-feature"><div className="dot"/> <div style={{color:"#0b274d",fontWeight:600}}>Secure by default</div></div>
            <div className="rp-feature"><div className="dot"/> <div style={{color:"#0b274d",fontWeight:600}}>Fast access</div></div>
            <div className="rp-feature"><div className="dot"/> <div style={{color:"#0b274d",fontWeight:600}}>24/7 support</div></div>
          </div>
        </div>

        <div className="rp-formwrap">
          <form className="rp-form" onSubmit={handleSubmit} noValidate>
            <div className="rp-title">Create an account</div>
            <div className="rp-lead">Fill in your details to get started.</div>

            {error && <div className="rp-error" role="alert">{error}</div>}

            <input className="rp-input" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
            <input className="rp-input" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            
            <div style={{position:"relative"}}>
              <input className="rp-input" name="password" type={showPassword ? "text" : "password"} placeholder="Password" value={form.password} onChange={handleChange} required />
              <button type="button" onClick={() => setShowPassword(s => !s)} style={{position:"absolute",right:10,top:8,border:"none",background:"transparent",cursor:"pointer"}}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <input className="rp-input" name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required />
            <select className="rp-input" name="gender" value={form.gender} onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <select className="rp-input" name="role" value={form.role} onChange={handleChange} required>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button className="rp-btn" type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>

            <div className="rp-note">Already have an account?</div>
            <div className="rp-links"><Link to="/login">Sign in</Link></div>
          </form>
        </div>
      </div>
    </div>
  );
}
