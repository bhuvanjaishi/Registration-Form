// LoginPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Inject component-scoped CSS
  useEffect(() => {
    const id = "login-page-styles";
    if (document.getElementById(id)) return;
    const css = `
      :root{--accent:#0066ff;--accent-2:#0b84ff;--muted:#6b7280;--bg:#f6f8fb;--card:#ffffff}
      *{box-sizing:border-box}
      body{font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;}
      .lp-viewport{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg, #eef6ff 0%, #f6f8fb 100%)}
      .lp-card{width:100%;max-width:980px;background:var(--card);border-radius:14px;box-shadow:0 10px 30px rgba(13,38,76,0.08);display:grid;grid-template-columns:1fr 420px;overflow:hidden}
      .lp-info{padding:48px 40px;background:linear-gradient(180deg, rgba(11,132,255,0.06), rgba(6,34,75,0.02));display:flex;flex-direction:column;gap:18px}
      .lp-brand{display:flex;align-items:center;gap:12px}
      .lp-logo{width:48px;height:48px;border-radius:10px;background:linear-gradient(135deg,var(--accent),var(--accent-2));display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700}
      .lp-h1{font-size:22px;font-weight:700;color:#08326a;margin:6px 0}
      .lp-sub{color:var(--muted);line-height:1.5}
      .lp-features{display:flex;flex-direction:column;gap:12px;margin-top:18px}
      .lp-feature{display:flex;gap:12px;align-items:center}
      .lp-feature .dot{width:12px;height:12px;border-radius:50%;background:var(--accent)}
      .lp-formwrap{padding:36px 36px;background:transparent;display:flex;align-items:center;justify-content:center}
      .lp-form{width:100%;max-width:360px}
      .lp-title{font-size:20px;font-weight:700;color:#06244b;margin-bottom:6px}
      .lp-lead{color:var(--muted);font-size:14px;margin-bottom:18px}
      .lp-input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid #e6e9ef;font-size:14px;background:#fff;outline:none;transition:box-shadow .15s, border-color .15s}
      .lp-input:focus{border-color:var(--accent);box-shadow:0 6px 18px rgba(11,132,255,0.08)}
      .lp-row{display:flex;gap:12px}
      .lp-aux{display:flex;justify-content:space-between;align-items:center;margin:10px 0 18px}
      .lp-aux a{color:var(--accent);text-decoration:none;font-size:14px}
      .lp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px 14px;border-radius:10px;border:none;background:linear-gradient(90deg,var(--accent),var(--accent-2));color:#fff;font-weight:600;cursor:pointer;font-size:15px;box-shadow:0 8px 20px rgba(11,132,255,0.12);}
      .lp-btn:disabled{opacity:.65;cursor:not-allowed}
      .lp-or{display:flex;align-items:center;gap:10px;margin:16px 0;color:var(--muted);font-size:13px}
      .lp-or:before,.lp-or:after{content:"";flex:1;height:1px;background:#eef2f6;border-radius:6px}
      .lp-socials{display:flex;gap:10px}
      .lp-social{flex:1;border-radius:10px;border:1px solid #e8eef9;background:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
      .lp-note{font-size:13px;color:var(--muted);margin-top:14px;text-align:center}
      .lp-links{display:flex;justify-content:center;gap:6px;margin-top:12px}
      .lp-links a{color:var(--accent);text-decoration:none;font-weight:600}
      .lp-error{background:#fff6f6;border:1px solid #ffd6d6;color:#7f1d1d;border-radius:8px;font-size:13px;margin-bottom:12px}
      @media (max-width:880px){.lp-card{grid-template-columns:1fr;padding:0}.lp-info{display:none}.lp-card{border-radius:12px}}
    `;
    const style = document.createElement("style");
    style.id = id;
    style.innerHTML = css;
    document.head.appendChild(style);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    setError("");
    if (!form.email.trim()) return setError("Email is required") || false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(form.email)) return setError("Please enter a valid email address") || false;
    if (!form.password) return setError("Password is required") || false;
    if (form.password.length < 6) return setError("Password must be at least 6 characters") || false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      setError("");
      const res = await axios.post("http://localhost:5000/api/user/login", {
        email: form.email,
        password: form.password,
      });
      if (res.data?.token) {
        if (form.remember) localStorage.setItem("token", res.data.token);
        else sessionStorage.setItem("token", res.data.token);
      }
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Login failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lp-viewport">
      <div className="lp-card">
        <div className="lp-info" aria-hidden>
          <div className="lp-brand">
            <div className="lp-logo">LM</div>
            <div>
              <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>Your Company</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Secure sign in</div>
            </div>
          </div>
          <h3 className="lp-h1">Welcome back — great to see you.</h3>
          <p className="lp-sub">Sign in to access your dashboard, manage projects, and collaborate with your team. We use industry-standard encryption to keep your account safe.</p>
          <div className="lp-features">
            <div className="lp-feature"><div className="dot"/> <div style={{ color: "#0b274d", fontWeight: 600 }}>Secure by default</div></div>
            <div className="lp-feature"><div className="dot"/> <div style={{ color: "#0b274d", fontWeight: 600 }}>Quick access</div></div>
            <div className="lp-feature"><div className="dot"/> <div style={{ color: "#0b274d", fontWeight: 600 }}>24/7 support</div></div>
          </div>
        </div>

        <div className="lp-formwrap">
          <form className="lp-form" onSubmit={handleSubmit} noValidate>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="lp-title">Sign in to your account</div>
                <div className="lp-lead">Enter your credentials below to continue.</div>
              </div>
            </div>

            {error && <div className="lp-error" role="alert">{error}</div>}

            <label style={{ display: "block", marginBottom: 8, fontSize: 13, color: "#334155" }}>Email</label>
            <input className="lp-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required />

            <div style={{ marginTop: 12 }}>
              <label style={{ display: "block", marginBottom: 8, fontSize: 13, color: "#334155" }}>Password</label>
              <div style={{ position: "relative" }}>
                <input className="lp-input" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Your password" required />
                <button type="button" onClick={() => setShowPassword(s => !s)} style={{ position: "absolute", right: 10, top: 8, border: "none", background: "transparent", cursor: "pointer" }}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="lp-aux">
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} /> Remember me
              </label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button className="lp-btn" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>

            <div className="lp-or">OR</div>

            <div className="lp-socials">
              <button type="button" className="lp-social" onClick={() => alert('Google login placeholder')}>Google</button>
              <button type="button" className="lp-social" onClick={() => alert('GitHub login placeholder')}>GitHub</button>
            </div>

            <div className="lp-note">Don't have an account?</div>
            <div className="lp-links">
              <Link to="/register">Create account</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
