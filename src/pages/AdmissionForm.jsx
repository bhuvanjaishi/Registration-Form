import React, { useState, useEffect } from 'react';
import '../App.css';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    nationality: '',
    dateOfBirthBS: '',
    gender: '',
    province: '',
    district: '',
    address: '',
    guardianName: '',
    guardianPhone: '',
    applyingFor: 'Bachelors',
    seeSchool: '',
    seeBoard: '',
    seeYear: '',
    seeGrade: '',
    plusTwoSchool: '',
    plusTwoBoard: '',
    plusTwoYear: '',
    plusTwoGrade: '',
    programChoice: 'BE Computer',
    referralSource: [],
    photo: null,
    gradeXIFile: null,
    gradeXIIFile: null,
  });

  const [errors, setErrors] = useState({});

  const provinces = [
    { id: 1, name: 'Province 1' },
    { id: 2, name: 'Province 2' },
    { id: 3, name: 'Bagmati Province' },
    { id: 4, name: 'Gandaki Province' },
    { id: 5, name: 'Lumbini Province' },
    { id: 6, name: 'Karnali Province' },
    { id: 7, name: 'Sudurpashchim Province' },
  ];
const districts = {
    1: ['Bhojpur','Dhankuta','Ilam','Jhapa','Khotang','Morang','Okhaldhunga','Panchthar','Sankhuwasabha','Sunsari','Solukhumbu','Taplejung','Terhathum','Udayapur'],
    2: ['Bara','Dhanusha','Mahottari','Parsa','Rautahat','Sarlahi','Saptari','Siraha'],
    3: ['Bhaktapur','Chitwan','Dhading','Dolakha','Kathmandu','Kavrepalanchok','Lalitpur','Makwanpur','Nuwakot','Ramechhap','Rasuwa','Sindhuli','Sindhupalchok'],
    4: ['Baglung','Gorkha','Kaski','Lamjung','Manang','Mustang','Myagdi','Parbat','Syangja','Tanahu','Nawalpur'],
    5: ['Arghakhanchi','Banke','Bardiya','Dang','Gulmi','Kapilvastu','Palpa','Pyuthan','Rolpa','Rupandehi','Parasi','Eastern Rukum'],
    6: ['Dailekh','Dolpa','Jajarkot','Humla', 'Jumla','Kalikot','Mugu','Salyan','Surkhet','Western Rukum'],
    7: ['Achham','Baitadi','Bajhang','Bajura', 'Doti', 'Dadeldhura','Darchula','Kailali','Kanchanpur']
  };


  const programs = [
    'BE Civil',
    'BE IT', 
    'BE Computer',
    'BE Software',
    'BCA',
    'B. Architecture',
    'BBA',
    'BE Information and Communication Engineering'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'checkbox') {
      const currentSelection = [...formData.referralSource];
      if (checked) {
        currentSelection.push(value);
      } else {
        const index = currentSelection.indexOf(value);
        if (index > -1) {
          currentSelection.splice(index, 1);
        }
      }
      setFormData({
        ...formData,
        [name]: currentSelection
      });
    } else if (type === 'file') {
      setFormData({
        ...formData,
        [name]: files[0]
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters';
    }
    
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.nationality.trim()) {
      newErrors.nationality = 'Nationality is required';
    }
    
    if (!formData.dateOfBirthBS) {
      newErrors.dateOfBirthBS = 'Date of Birth (BS) is required';
    }
    
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }
    
    if (!formData.province) {
      newErrors.province = 'Province is required';
    }
    
    if (!formData.district) {
      newErrors.district = 'District is required';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.guardianName.trim()) {
      newErrors.guardianName = "Guardian's name is required";
    }
    
    if (!formData.guardianPhone) {
      newErrors.guardianPhone = "Guardian's phone number is required";
    } else if (!phoneRegex.test(formData.guardianPhone)) {
      newErrors.guardianPhone = "Guardian's phone must be 10 digits";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.seeSchool.trim()) {
      newErrors.seeSchool = 'School name is required';
    }
    
    if (!formData.seeBoard.trim()) {
      newErrors.seeBoard = 'Board is required';
    }
    
    if (!formData.seeYear) {
      newErrors.seeYear = 'Completion year is required';
    }
    
    if (!formData.seeGrade) {
      newErrors.seeGrade = 'Grade is required';
    }
    
    if (!formData.plusTwoSchool.trim()) {
      newErrors.plusTwoSchool = 'School/College name is required';
    }
    
    if (!formData.plusTwoBoard.trim()) {
      newErrors.plusTwoBoard = 'Board/University is required';
    }
    
    if (!formData.plusTwoYear) {
      newErrors.plusTwoYear = 'Completion year is required';
    }
    
    if (!formData.plusTwoGrade) {
      newErrors.plusTwoGrade = 'Grade is required';
    }
    
    if (!formData.programChoice) {
      newErrors.programChoice = 'Program choice is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    
    if (formData.referralSource.length === 0) {
      newErrors.referralSource = 'Please select at least one option';
    }
    
    if (!formData.photo) {
      newErrors.photo = 'PP size photo is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep3()) {
      alert('Form submitted successfully! You will be redirected to payment.');
      console.log('Form Data:', formData);
    }
  };

  return (
    <div className="app-container">
      <div className="main-wrapper">
        {/* Header */}
        <header className="form-header">
          <div className="header-content">
            <div className="college-branding">
              <div className="college-logo">
                <div className="logo-circle">
                  <i className="fas fa-university"></i>
                </div>
                <div className="college-details">
                  <h1 className="college-title">Nepal College of Information Technology (NCIT)</h1>
                  <p className="college-affiliation">Affiliated to Pokhara University</p>
                  <div className="college-contact">
                    <span><i className="fas fa-map-marker-alt"></i> Balkumari, Lalitpur, Nepal</span>
                    <span><i className="fas fa-phone"></i> Tel: 5186354, 5186355</span>
                    <span><i className="fas fa-envelope"></i> Email: info@ncit.edu.np</span>
                    <span><i className="fas fa-globe"></i> www.ncit.edu.np</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Progress Indicator */}
        <div className="progress-section">
          <div className="progress-indicators">
            <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-circle">1</div>
              <span className="step-label">Personal Info</span>
            </div>
            <div className="step-line"></div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-circle">2</div>
              <span className="step-label">Educational Info</span>
            </div>
            <div className="step-line"></div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-circle">3</div>
              <span className="step-label">Additional Info</span>
            </div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${(step / 3) * 100}%` }}></div>
          </div>
        </div>

        {/* Main Form Container */}
        <main className="form-container">
          <div className="form-card">
            <form onSubmit={handleSubmit} className="registration-form">
              
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <div className="form-step-content">
                  <h2 className="step-heading">
                    <span className="step-number">1</span>
                    Personal Details
                  </h2>
                  
                  <div className="form-fields-grid">
                    <div className="input-group">
                      <label htmlFor="fullName">Full Name *</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={errors.fullName ? 'error-input' : ''}
                      />
                      {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="phoneNumber">Phone Number *</label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        placeholder="98XXXXXXXX"
                        className={errors.phoneNumber ? 'error-input' : ''}
                      />
                      {errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        className={errors.email ? 'error-input' : ''}
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="nationality">Nationality *</label>
                      <input
                        type="text"
                        id="nationality"
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleChange}
                        placeholder="Nepali"
                        className={errors.nationality ? 'error-input' : ''}
                      />
                      {errors.nationality && <span className="error-text">{errors.nationality}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="dateOfBirthBS">Date of Birth (BS) *</label>
                      <input
                        type="text"
                        id="dateOfBirthBS"
                        name="dateOfBirthBS"
                        value={formData.dateOfBirthBS}
                        onChange={handleChange}
                        placeholder="YYYY-MM-DD"
                        className={errors.dateOfBirthBS ? 'error-input' : ''}
                      />
                      {errors.dateOfBirthBS && <span className="error-text">{errors.dateOfBirthBS}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="gender">Gender *</label>
                      <select
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className={errors.gender ? 'error-input' : ''}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.gender && <span className="error-text">{errors.gender}</span>}
                    </div>
                  </div>

                  <h3 className="section-heading">Permanent Address</h3>
                  
                  <div className="form-fields-grid">
                    <div className="input-group">
                      <label htmlFor="province">Province *</label>
                      <select
                        id="province"
                        name="province"
                        value={formData.province}
                        onChange={(e) => {
                          handleChange(e);
                          setFormData({...formData, province: e.target.value, district: ''});
                        }}
                        className={errors.province ? 'error-input' : ''}
                      >
                        <option value="">Select Province</option>
                        {provinces.map(province => (
                          <option key={province.id} value={province.id}>{province.name}</option>
                        ))}
                      </select>
                      {errors.province && <span className="error-text">{errors.province}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="district">District *</label>
                      <select
                        id="district"
                        name="district"
                        value={formData.district}
                        onChange={handleChange}
                        disabled={!formData.province}
                        className={errors.district ? 'error-input' : ''}
                      >
                        <option value="">Select District</option>
                        {formData.province && districts[formData.province]?.map(district => (
                          <option key={district} value={district}>{district}</option>
                        ))}
                      </select>
                      {errors.district && <span className="error-text">{errors.district}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="address">Address *</label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Street, Ward No, etc."
                        className={errors.address ? 'error-input' : ''}
                      />
                      {errors.address && <span className="error-text">{errors.address}</span>}
                    </div>
                  </div>

                  <h3 className="section-heading">Guardian's Detail</h3>
                  
                  <div className="form-fields-grid">
                    <div className="input-group">
                      <label htmlFor="guardianName">Guardian's/Parent's Full Name *</label>
                      <input
                        type="text"
                        id="guardianName"
                        name="guardianName"
                        value={formData.guardianName}
                        onChange={handleChange}
                        placeholder="Guardian's full name"
                        className={errors.guardianName ? 'error-input' : ''}
                      />
                      {errors.guardianName && <span className="error-text">{errors.guardianName}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="guardianPhone">Guardian's/Parent's Phone Number *</label>
                      <input
                        type="tel"
                        id="guardianPhone"
                        name="guardianPhone"
                        value={formData.guardianPhone}
                        onChange={handleChange}
                        placeholder="98XXXXXXXX"
                        className={errors.guardianPhone ? 'error-input' : ''}
                      />
                      {errors.guardianPhone && <span className="error-text">{errors.guardianPhone}</span>}
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn-next" onClick={nextStep}>
                      Next: Educational Info <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Educational Information */}
              {step === 2 && (
                <div className="form-step-content">
                  <h2 className="step-heading">
                    <span className="step-number">2</span>
                    Academic Background
                  </h2>

                  <div className="input-group">
                    <label>What are you applying for? *</label>
                    <div className="radio-options">
                      <label className="radio-option">
                        <input
                          type="radio"
                          name="applyingFor"
                          value="Bachelors"
                          checked={formData.applyingFor === 'Bachelors'}
                          onChange={handleChange}
                        />
                        <span className="radio-custom"></span>
                        Bachelors
                      </label>
                      <label className="radio-option">
                        <input
                          type="radio"
                          name="applyingFor"
                          value="Masters"
                          checked={formData.applyingFor === 'Masters'}
                          onChange={handleChange}
                        />
                        <span className="radio-custom"></span>
                        Masters
                      </label>
                    </div>
                  </div>

                  <h3 className="section-heading">Academic Details</h3>

                  <div className="academic-table-container">
                    <table className="academic-details-table">
                      <thead>
                        <tr>
                          <th>Level</th>
                          <th>School/College</th>
                          <th>Board/University</th>
                          <th>Completion Year</th>
                          <th>Grade/GPA</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>SEE or Equivalent *</td>
                          <td>
                            <input
                              type="text"
                              name="seeSchool"
                              value={formData.seeSchool}
                              onChange={handleChange}
                              placeholder="School Name"
                              className={errors.seeSchool ? 'error-input' : ''}
                            />
                            {errors.seeSchool && <span className="error-text">{errors.seeSchool}</span>}
                          </td>
                          <td>
                            <input
                              type="text"
                              name="seeBoard"
                              value={formData.seeBoard}
                              onChange={handleChange}
                              placeholder="e.g. NEB"
                              className={errors.seeBoard ? 'error-input' : ''}
                            />
                            {errors.seeBoard && <span className="error-text">{errors.seeBoard}</span>}
                          </td>
                          <td>
                            <input
                              type="text"
                              name="seeYear"
                              value={formData.seeYear}
                              onChange={handleChange}
                              placeholder="YYYY"
                              className={errors.seeYear ? 'error-input' : ''}
                            />
                            {errors.seeYear && <span className="error-text">{errors.seeYear}</span>}
                          </td>
                          <td>
                            <input
                              type="text"
                              name="seeGrade"
                              value={formData.seeGrade}
                              onChange={handleChange}
                              placeholder="e.g. 3.2"
                              className={errors.seeGrade ? 'error-input' : ''}
                            />
                            {errors.seeGrade && <span className="error-text">{errors.seeGrade}</span>}
                          </td>
                        </tr>
                        <tr>
                          <td>10 + 2 or Equivalent *</td>
                          <td>
                            <input
                              type="text"
                              name="plusTwoSchool"
                              value={formData.plusTwoSchool}
                              onChange={handleChange}
                              placeholder="College Name"
                              className={errors.plusTwoSchool ? 'error-input' : ''}
                            />
                            {errors.plusTwoSchool && <span className="error-text">{errors.plusTwoSchool}</span>}
                          </td>
                          <td>
                            <input
                              type="text"
                              name="plusTwoBoard"
                              value={formData.plusTwoBoard}
                              onChange={handleChange}
                              placeholder="e.g. NEB"
                              className={errors.plusTwoBoard ? 'error-input' : ''}
                            />
                            {errors.plusTwoBoard && <span className="error-text">{errors.plusTwoBoard}</span>}
                          </td>
                          <td>
                            <input
                              type="text"
                              name="plusTwoYear"
                              value={formData.plusTwoYear}
                              onChange={handleChange}
                              placeholder="YYYY"
                              className={errors.plusTwoYear ? 'error-input' : ''}
                            />
                            {errors.plusTwoYear && <span className="error-text">{errors.plusTwoYear}</span>}
                          </td>
                          <td>
                            <input
                              type="text"
                              name="plusTwoGrade"
                              value={formData.plusTwoGrade}
                              onChange={handleChange}
                              placeholder="e.g. 3.4"
                              className={errors.plusTwoGrade ? 'error-input' : ''}
                            />
                            {errors.plusTwoGrade && <span className="error-text">{errors.plusTwoGrade}</span>}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="input-group">
                    <label htmlFor="programChoice">Program Choice *</label>
                    <select
                      id="programChoice"
                      name="programChoice"
                      value={formData.programChoice}
                      onChange={handleChange}
                      className={errors.programChoice ? 'error-input' : ''}
                    >
                      <option value="">Select Program</option>
                      {programs.map(program => (
                        <option key={program} value={program}>{program}</option>
                      ))}
                    </select>
                    {errors.programChoice && <span className="error-text">{errors.programChoice}</span>}
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn-back" onClick={prevStep}>
                      <i className="fas fa-arrow-left"></i> Back
                    </button>
                    <button type="button" className="btn-next" onClick={nextStep}>
                      Next: Additional Info <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Additional Information */}
              {step === 3 && (
                <div className="form-step-content">
                  <h2 className="step-heading">
                    <span className="step-number">3</span>
                    Additional Information
                  </h2>

                  <div className="input-group">
                    <label>How did you come to know about NCIT College? *</label>
                    {errors.referralSource && <span className="error-text">{errors.referralSource}</span>}
                    <div className="checkbox-grid">
                      <label className="checkbox-option">
                        <input
                          type="checkbox"
                          name="referralSource"
                          value="NCIT Student or College family"
                          checked={formData.referralSource.includes('NCIT Student or College family')}
                          onChange={handleChange}
                        />
                        <span className="checkbox-custom"></span>
                        NCIT Student or College family
                      </label>
                      <label className="checkbox-option">
                        <input
                          type="checkbox"
                          name="referralSource"
                          value="Friends or Acquaintances"
                          checked={formData.referralSource.includes('Friends or Acquaintances')}
                          onChange={handleChange}
                        />
                        <span className="checkbox-custom"></span>
                        Friends or Acquaintances
                      </label>
                      <label className="checkbox-option">
                        <input
                          type="checkbox"
                          name="referralSource"
                          value="Relative"
                          checked={formData.referralSource.includes('Relative')}
                          onChange={handleChange}
                        />
                        <span className="checkbox-custom"></span>
                        Relative
                      </label>
                      <label className="checkbox-option">
                        <input
                          type="checkbox"
                          name="referralSource"
                          value="Websites"
                          checked={formData.referralSource.includes('Websites')}
                          onChange={handleChange}
                        />
                        <span className="checkbox-custom"></span>
                        Websites
                      </label>
                      <label className="checkbox-option">
                        <input
                          type="checkbox"
                          name="referralSource"
                          value="Others"
                          checked={formData.referralSource.includes('Others')}
                          onChange={handleChange}
                        />
                        <span className="checkbox-custom"></span>
                        Others
                      </label>
                    </div>
                  </div>

                  <div className="form-fields-grid">
                    <div className="input-group">
                      <label htmlFor="photo">Upload recent PP Size Photo *</label>
                      <div className="file-upload-area">
                        <input
                          type="file"
                          id="photo"
                          name="photo"
                          onChange={handleChange}
                          accept="image/*"
                          className={errors.photo ? 'error-input' : ''}
                        />
                        <label htmlFor="photo" className="file-upload-label">
                          <i className="fas fa-cloud-upload-alt"></i>
                          <span>{formData.photo ? formData.photo.name : 'Choose File'}</span>
                          <p className="file-hint">Click to upload PP size photo</p>
                        </label>
                      </div>
                      {errors.photo && <span className="error-text">{errors.photo}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="gradeXIFile">Grade/Marksheet of Grade XI/Equivalent (optional)</label>
                      <div className="file-upload-area">
                        <input
                          type="file"
                          id="gradeXIFile"
                          name="gradeXIFile"
                          onChange={handleChange}
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                        <label htmlFor="gradeXIFile" className="file-upload-label">
                          <i className="fas fa-file-upload"></i>
                          <span>{formData.gradeXIFile ? formData.gradeXIFile.name : 'Choose File'}</span>
                        </label>
                      </div>
                    </div>

                    <div className="input-group">
                      <label htmlFor="gradeXIIFile">Grade/Marksheet of Grade XII/Equivalent (optional)</label>
                      <div className="file-upload-area">
                        <input
                          type="file"
                          id="gradeXIIFile"
                          name="gradeXIIFile"
                          onChange={handleChange}
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                        <label htmlFor="gradeXIIFile" className="file-upload-label">
                          <i className="fas fa-file-upload"></i>
                          <span>{formData.gradeXIIFile ? formData.gradeXIIFile.name : 'Choose File'}</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn-back" onClick={prevStep}>
                      <i className="fas fa-arrow-left"></i> Back
                    </button>
                    <button type="submit" className="btn-submit">
                      Save & Pay <i className="fas fa-lock"></i>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </main>

      </div>
    </div>
  );
}

export default App;