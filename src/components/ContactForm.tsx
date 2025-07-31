'use client';
import React, { useState, useEffect } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    country: '',
    state: '',
    zipCode: '',
    phone: '',
    inquiryType: '',
    inquiryConcerns: '',
    message: '',
    consent: false
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [focusedFields, setFocusedFields] = useState<{[key: string]: boolean}>({});
  const [showPrivacyDetails, setShowPrivacyDetails] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Math captcha state
  const [mathQuestion, setMathQuestion] = useState('');
  const [mathAnswer, setMathAnswer] = useState<number>(0);
  const [userMathAnswer, setUserMathAnswer] = useState('');

  // Generate math captcha question
  const generateMathQuestion = () => {
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let num1, num2, answer, question;
    
    switch (operation) {
      case '+':
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        answer = num1 + num2;
        question = `${num1} + ${num2}`;
        break;
      case '-':
        num1 = Math.floor(Math.random() * 50) + 25; // Ensure positive result
        num2 = Math.floor(Math.random() * 25) + 1;
        answer = num1 - num2;
        question = `${num1} - ${num2}`;
        break;
      case '*':
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = num1 * num2;
        question = `${num1} × ${num2}`;
        break;
      default:
        num1 = 5;
        num2 = 3;
        answer = 8;
        question = '5 + 3';
    }
    
    setMathQuestion(question);
    setMathAnswer(answer);
    setUserMathAnswer('');
  };

  // Generate initial math question
  useEffect(() => {
    generateMathQuestion();
  }, []);

  const countries = [
    'United States of America',
    'Canada',
    'United Kingdom',
    'Germany',
    'France',
    'Australia',
  ];

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
    'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming'
  ];

  const inquiryTypes = [
    'General Information',
    'Technical Support',
    'Sales Inquiry',
    'Product Question',
    'Service Request',
    'Partnership Opportunity'
  ];

  const inquirySubjects = [
    'Motors and Generators',
    'Drives',
    'Automation',
    'Robotics',
    'Power Products',
    'Electrification'
  ];

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.state) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    if (!formData.inquiryType) newErrors.inquiryType = 'Inquiry type is required';
    if (!formData.inquiryConcerns) newErrors.inquiryConcerns = 'Inquiry concern is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Math captcha validation
    if (!userMathAnswer.trim()) {
      newErrors.mathCaptcha = 'Please solve the math problem';
    } else if (parseInt(userMathAnswer) !== mathAnswer) {
      newErrors.mathCaptcha = 'Incorrect answer. Please try again.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    if (isSubmitted && errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleMathAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserMathAnswer(e.target.value);
    
    if (isSubmitted && errors.mathCaptcha) {
      setErrors(prev => ({
        ...prev,
        mathCaptcha: ''
      }));
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    
    if (validateForm()) {
      console.log('Form submitted:', formData);
      console.log('Math captcha solved correctly');
      alert('Form submitted successfully!');
      
      setFormData({
        firstName: '', lastName: '', email: '', company: '', country: '',
        state: '', zipCode: '', phone: '', inquiryType: '', 
        inquiryConcerns: '', message: '', consent: false
      });
      setErrors({});
      setIsSubmitted(false);
      setUserMathAnswer('');
      generateMathQuestion(); // Generate new question for next time
    } else {
      // If math captcha was wrong, generate a new question
      if (errors.mathCaptcha && userMathAnswer.trim() && parseInt(userMathAnswer) !== mathAnswer) {
        generateMathQuestion();
      }
    }
  };

  const handleFocus = (fieldName: string) => {
    setFocusedFields(prev => ({
      ...prev,
      [fieldName]: true
    }));
  };

  const handleBlur = (fieldName: string) => {
    setFocusedFields(prev => ({
      ...prev,
      [fieldName]: false
    }));
  };

  const getFieldClass = (fieldName: string, baseClass: string) => {
    const hasError = isSubmitted && errors[fieldName];
    const errorClass = hasError ? 'border-red-400 focus:border-red-400' : 'border-gray-300 focus:border-gray-500';
    return `${baseClass} ${errorClass}`;
  };

  return (
    <div className="w-full bg-white py-48 -mt-10">
      <div className="max-w-7xl mx-auto px-16">
        {/* Header */}
        <div className="mb-16">
          <div className="w-8 h-1 bg-brand-blue-400 mb-3 text-start"></div>
          <h1 className="text-3xl md:text-3xl font-bold text-gray-900 mb-8">
            Contact Smith
          </h1>
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            Contact information
          </h2>
        </div>

        <div className="space-y-8 font-light">
          {/* Personal Information Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-[2.5fr_2.5fr_5fr] gap-6">
            {/* First Name */}
            <div className="relative">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                onFocus={() => handleFocus('firstName')}
                onBlur={() => handleBlur('firstName')}
                className={getFieldClass('firstName', "w-full px-0 py-3 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200")}
              />
              <label
                className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                  focusedFields['firstName'] || formData.firstName
                    ? 'text-xs text-gray-500 -top-4'
                    : 'text-gray-400 top-3'
                }`}
              >
                First Name*
              </label>
              {isSubmitted && errors.firstName && (
                <p className="text-red-400 text-sm mt-1">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="relative">
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                onFocus={() => handleFocus('lastName')}
                onBlur={() => handleBlur('lastName')}
                className={getFieldClass('lastName', "w-full px-0 py-3 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200")}
              />
              <label
                className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                  focusedFields['lastName'] || formData.lastName
                    ? 'text-xs text-gray-500 -top-4'
                    : 'text-gray-400 top-3'
                }`}
              >
                Last Name*
              </label>
              {isSubmitted && errors.lastName && (
                <p className="text-red-400 text-sm mt-1">{errors.lastName}</p>
              )}
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={() => handleFocus('email')}
                onBlur={() => handleBlur('email')}
                className={getFieldClass('email', "w-full px-0 py-3 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200")}
              />
              <label
                className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                  focusedFields['email'] || formData.email
                    ? 'text-xs text-gray-500 -top-4'
                    : 'text-gray-400 top-3'
                }`}
              >
                E-mail*
              </label>
              {isSubmitted && errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Company and Country Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Company */}
            <div className="relative">
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                onFocus={() => handleFocus('company')}
                onBlur={() => handleBlur('company')}
                className={getFieldClass('company', "w-full px-0 py-3 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200")}
              />
              <label
                className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                  focusedFields['company'] || formData.company
                    ? 'text-xs text-gray-500 -top-4'
                    : 'text-gray-400 top-3'
                }`}
              >
                Company / Organization*
              </label>
              {isSubmitted && errors.company && (
                <p className="text-red-400 text-sm mt-1">{errors.company}</p>
              )}
            </div>
            <div className="relative">
              <label className="block text-sm text-gray-500 mb-2">Country or territory*</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className={getFieldClass("country", "w-full px-0 py-3 border-b bg-transparent tracking-wider text-gray-900 focus:outline-none focus:ring-0")}
              >
                <option value="">Please select country</option>
                {countries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
              {isSubmitted && errors.country && (
                <p className="text-red-400 text-sm mt-1">{errors.country}</p>
              )}
            </div>
          </div>

          {/* State and ZIP Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <label className="block text-sm text-gray-500 mb-2">State*</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleInputChange}
                className={getFieldClass("state", "w-full px-0 py-3 border-b bg-transparent tracking-wider text-gray-900 focus:outline-none focus:ring-0")}
              >
                <option value="">Please select state</option>
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              {isSubmitted && errors.state && (
                <p className="text-red-400 text-sm mt-1">{errors.state}</p>
              )}
            </div>
            <div className="relative">
              <input
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                onFocus={() => handleFocus('zipCode')}
                onBlur={() => handleBlur('zipCode')}
                className={getFieldClass('zipCode', "w-full px-0 py-3 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200")}
              />
              <label
                className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                  focusedFields['zipCode'] || formData.zipCode
                    ? 'text-xs text-gray-500 -top-4'
                    : 'text-gray-400 top-3'
                }`}
              >
                ZIP code*
              </label>
              {isSubmitted && errors.zipCode && (
                <p className="text-red-400 text-sm mt-1">{errors.zipCode}</p>
              )}
            </div>
          </div>

          {/* Phone Number */}
          <div className="pb-2">
            <div className="relative">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m-6-6h12" />               </svg>
                <div className="flex-1 relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('phone')}
                    onBlur={() => handleBlur('phone')}
                    className={getFieldClass('phone', "w-full px-0 py-3 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200")}
                  />
                  <label
                    className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                      focusedFields['phone'] || formData.phone
                        ? 'text-xs text-gray-500 -top-4'
                        : 'text-gray-400 top-3'
                    }`}
                  >
                    Phone
                  </label>
                </div>
              </div>
              {isSubmitted && errors.phone && (
                <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
              )}
            </div>
            <span className="text-sm text-gray-500 ml-7">Eg. 44 7911123456 (Start with international dialing code)</span>
          </div>

          {/* Message Section */}
          <div className="pt-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">Message</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="relative">
                <label className="block text-sm text-gray-500 mb-2">Type of inquiry*</label>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className={getFieldClass("inquiryType", "w-full px-0 py-3 border-b bg-transparent tracking-wider text-gray-900 focus:outline-none focus:ring-0")}
                >
                  <option value="">Please select Type of Inquiry</option>
                  {inquiryTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {isSubmitted && errors.inquiryType && (
                  <p className="text-red-400 text-sm mt-1">{errors.inquiryType}</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-2">My inquiry concerns*</label>
                <select
                  name="inquiryConcerns"
                  value={formData.inquiryConcerns}
                  onChange={handleInputChange}
                  className={getFieldClass("inquiryConcerns","w-full px-0 py-3 border-b bg-transparent tracking-wider text-gray-900 focus:outline-none focus:ring-0")}
                >
                  <option value="">Please select Type of Inquiry Concern</option>
                  {inquirySubjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
                {isSubmitted && errors.inquiryConcerns && (
                  <p className="text-red-400 text-sm mt-1">{errors.inquiryConcerns}</p>
                )}
              </div>
            </div>

            {/* Message Textarea */}
            <div className="mb-8 relative">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                onFocus={() => handleFocus('message')}
                onBlur={() => handleBlur('message')}
                rows={6}
                className={getFieldClass("message", "w-full px-4 py-4 border-2 rounded-md bg-transparent tracking-wider text-gray-900 focus:outline-none focus:ring-0 transition-all duration-200")}
              />
              <label
                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                  focusedFields['message'] || formData.message
                    ? 'text-xs text-gray-500 top-1'
                    : 'text-gray-400 top-4'
                }`}
              >
                Message*
              </label>
              {isSubmitted && errors.message && (
                <p className="text-red-400 text-sm mt-1">{errors.message}</p>
              )}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="bg-white p-6">
            <div className="text-md font-normal text-gray-800 space-y-4">
              <p>
                ABB Asea Brown Boveri Ltd and its <span className="text-brand-blue-500">subsidiary companies</span> are responsible for your personal data. For applicable data protection law, the controller of your data will be the ABB affiliate which is providing services or communicating to you. Each such entity is regarded as an independent controller of your personal data, and this notice applies to all such companies.
              </p>
              
              {showPrivacyDetails && (
                <>
                  <p>
                    The Privacy Notice contains more detail on which information we may collect from you, for which purposes and on the basis of what legal ground, such as our legitimate interest to manage your contact request. In addition, we may need to share your personal data with third parties both inside or outside of the European Union for business or legal purposes (for example ABB affiliates, our business partners and service providers). Where that is the case, we will establish agreements with such parties for your data to be kept safe.
                  </p>
                  
                  <p>
                    We will store your personal data for as long as necessary to perform the activities described above and in the Privacy Notice. After that, we will securely delete it.
                  </p>
                  
                  <p>
                    Lastly, our Privacy Notice describes the various data protection rights that you have and how you can exercise these rights with regard to any information we process from you, such as the right to access or receive a copy of your information or to request deletion or correction of your information. In some cases, you may object to the further processing of your information and, where ABB has asked for your consent to process information, you can withdraw this consent at any time.
                  </p>
                </>
              )}
              
              <p>
                For more details about how we use personal data and on data privacy rights, please visit our full{' '}
                <span className="text-brand-blue-500 cursor-pointer">Privacy Notice</span>.
              </p>
            </div>
            
            <button
              type="button"
              onClick={() => setShowPrivacyDetails(!showPrivacyDetails)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mt-4"
            >
              <span className="text-sm">{showPrivacyDetails ? 'SEE LESS' : 'SEE MORE'}</span>
              <svg className={`w-4 h-4 transform transition-transform ${showPrivacyDetails ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>

          {/* Consent and Math Captcha */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleInputChange}
                  className="mt-1 h-4 w-4 text-brand-blue-500 border-gray-300 rounded focus:ring-brand-blue-400"
                />
                <span className="text-md text-gray-700">
                  I consent to receive offers and news on products, services and events from ABB in accordance with ABB&apos;s Privacy Policy
                </span>
              </label>
            </div>
            
            <div>
                 {/* Floating Label Math Answer Input */}
              <div className="relative">
                  <input
                    type="number"
                    name="mathAnswer"
                    value={userMathAnswer}
                    onChange={handleMathAnswerChange}
                    onFocus={() => handleFocus('mathAnswer')}
                    onBlur={() => handleBlur('mathAnswer')}
                    className={getFieldClass('mathCaptcha', "w-96 px-0 py-2 border-b bg-transparent text-gray-900 tracking-wider focus:outline-none focus:ring-0 transition-all duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none")}
                  />
                  <label
                    className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                      focusedFields['mathAnswer'] || userMathAnswer
                        ? 'text-xs text-gray-500 -top-4'
                        : 'text-gray-400 top-3'
                    }`}
                  >
                    CAPTCHA*
                  </label>
                </div>
              <div className="p-2">
                <p className="text-xs -ml-2 text-gray-500">
                Please solve the math problem below.
              </p>
                <div className="mb-4">
                  <span className="text-xl font-medium text-gray-800  mb-5">
                    What is {mathQuestion} ?
                  </span>
                  <div className="text-xs text-gray-500"> {`Can't`} Solve?
                  <button
                    type="button"
                    onClick={generateMathQuestion}
                    className="ml-1 text-brand-blue-500 hover:text-brand-blue-600 text-xs underline"
                    >
                    Try Another
                  </button>
                  </div>
                </div>
                
               
                
              </div>
              {isSubmitted && errors.mathCaptcha && (
                <p className="text-red-400 text-sm mt-1">{errors.mathCaptcha}</p>
              )}
              
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-8">
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-brand-blue-500 hover:bg-brand-blue-600 text-white px-12 py-4 rounded-full text-lg font-medium tracking-wider transition-colors"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;