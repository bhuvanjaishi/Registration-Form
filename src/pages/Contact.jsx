import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={containerStyle}>
      <section style={heroStyle}>
        <h1 style={heroTitle}>Contact NCIT Private College</h1>
        <p style={heroSubtitle}>We’d love to hear from you. Reach out for any queries or admission details.</p>
      </section>

      <section style={contactSection}>
        <div style={infoStyle}>
          <h2 style={sectionTitle}>College Information</h2>
          <p><strong>Address:</strong> Thapathali, Kathmandu, Nepal</p>
          <p><strong>Phone:</strong> +977 01-1234567</p>
          <p><strong>Email:</strong> info@abcprivatecollege.edu.np</p>
          <p><strong>Website:</strong> www.abcprivatecollege.edu.np</p>
        </div>

        <div style={formStyle}>
          <h2 style={sectionTitle}>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              style={inputStyle}
            />
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              style={textareaStyle}
              required
            />
            <button type="submit" style={submitButton}>Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
};

// ===== Inline CSS =====
const containerStyle = {
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  color: '#333',
  lineHeight: '1.6'
};

const heroStyle = {
  backgroundColor: '#004080',
  color: 'white',
  textAlign: 'center',
  padding: '60px 20px'
};

const heroTitle = {
  fontSize: '36px',
  marginBottom: '15px'
};

const heroSubtitle = {
  fontSize: '18px',
  maxWidth: '600px',
  margin: '0 auto'
};

const contactSection = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-around',
  padding: '50px 20px'
};

const infoStyle = {
  flex: '1',
  minWidth: '300px',
  marginBottom: '30px'
};

const formStyle = {
  flex: '1',
  minWidth: '300px'
};

const sectionTitle = {
  fontSize: '28px',
  marginBottom: '20px',
  color: '#004080',
  textAlign: 'center'
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginBottom: '15px',
  borderRadius: '5px',
  border: '1px solid #ccc',
  fontSize: '14px'
};

const textareaStyle = {
  width: '100%',
  padding: '12px',
  height: '120px',
  marginBottom: '15px',
  borderRadius: '5px',
  border: '1px solid #ccc',
  fontSize: '14px'
};

const submitButton = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#004080',
  color: 'white',
  fontSize: '16px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default Contact;
