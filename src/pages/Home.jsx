import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <section style={heroStyle}>
        <h1 style={heroTitle}>Welcome to NCIT Private College</h1>
        <p style={heroSubtitle}>
          Providing quality education in Nepal since 2005. Join us to build your future!
        </p>
        {/* Link button to Registration page */}
        <Link to="/admission" style={heroButtonLink}>Apply Now</Link>
      </section>

      {/* About Section */}
      <section style={aboutSection}>
        <h2 style={sectionTitle}>About Us</h2>
        <p style={sectionText}>
          ABC Private College is one of the leading colleges in Nepal, offering +2 and Bachelor's programs in Science, Commerce, and Arts.
          We are committed to providing a friendly environment, skilled faculty, and excellent learning resources to our students.
        </p>
      </section>

      {/* Courses Section */}
      <section style={coursesSection}>
        <h2 style={sectionTitle}>Our Popular Courses</h2>
        <div style={courseCards}>
          <div style={cardStyle}>
            <h3>Bachelor of Computer Applications</h3>
            <p>Learn software development, networking, and modern computing skills.</p>
          </div>
          <div style={cardStyle}>
            <h3>+2 Science</h3>
            <p>Prepare for engineering, medical, and science-related careers.</p>
          </div>
          <div style={cardStyle}>
            <h3>+2 Commerce</h3>
            <p>Gain knowledge in accounting, finance, and business management.</p>
          </div>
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
  padding: '80px 20px'
};

const heroTitle = {
  fontSize: '36px',
  marginBottom: '20px'
};

const heroSubtitle = {
  fontSize: '18px',
  maxWidth: '600px',
  margin: '0 auto 30px auto'
};

// Style for Link as button
const heroButtonLink = {
  display: 'inline-block',
  padding: '12px 30px',
  fontSize: '18px',
  color: '#060606ff',
  backgroundColor: 'yellow',
  borderRadius: '5px',
  textDecoration: 'none',
  fontWeight: '500'
};

const aboutSection = {
  padding: '60px 20px',
  backgroundColor: '#f8f8f8',
  textAlign: 'center'
};

const coursesSection = {
  padding: '60px 20px',
  textAlign: 'center'
};

const sectionTitle = {
  fontSize: '28px',
  marginBottom: '20px',
  color: '#004080'
};

const sectionText = {
  fontSize: '16px',
  maxWidth: '700px',
  margin: '0 auto'
};

const courseCards = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '20px',
  marginTop: '30px'
};

const cardStyle = {
  backgroundColor: 'white',
  padding: '20px',
  width: '250px',
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  textAlign: 'left'
};

export default Home;
