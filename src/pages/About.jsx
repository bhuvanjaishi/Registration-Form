import React from 'react';

const About = () => {
  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <section style={heroStyle}>
        <h1 style={heroTitle}>About NCIT Private College</h1>
        <p style={heroSubtitle}>
          Committed to excellence in education and empowering students to achieve their dreams.
        </p>
      </section>

      {/* College History Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Our History</h2>
        <p style={sectionText}>
          Established in 2005, ABC Private College has been a pioneer in providing quality education in Nepal. 
          Over the years, we have nurtured thousands of students to succeed in various fields including Science, 
          Commerce, and Arts.
        </p>
      </section>

      {/* Vision and Mission Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Vision & Mission</h2>
        <p style={sectionText}><strong>Vision:</strong> To be a leading college in Nepal providing world-class education.</p>
        <p style={sectionText}><strong>Mission:</strong> To develop knowledgeable, skilled, and ethical professionals ready to contribute to society.</p>
      </section>

      {/* Facilities Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Our Facilities</h2>
        <ul style={facilityList}>
          <li>Well-equipped classrooms and laboratories</li>
          <li>Library with thousands of reference books</li>
          <li>Computer labs with modern technology</li>
          <li>Sports and extracurricular activities</li>
          <li>Experienced and dedicated faculty</li>
        </ul>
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

const sectionStyle = {
  padding: '50px 20px',
  maxWidth: '900px',
  margin: '0 auto',
  textAlign: 'center'
};

const sectionTitle = {
  fontSize: '28px',
  marginBottom: '20px',
  color: '#004080'
};

const sectionText = {
  fontSize: '16px',
  marginBottom: '15px'
};

const facilityList = {
  textAlign: 'left',
  display: 'inline-block',
  listStyleType: 'disc',
  marginTop: '15px',
  paddingLeft: '20px'
};

export default About;
