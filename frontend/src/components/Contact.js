import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaMapMarkerAlt, FaPhone, FaEnvelope, FaGithub, FaLinkedin, FaTwitter, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { apiService } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [characterCount, setCharacterCount] = useState(0);
  const [errors, setErrors] = useState({});

  // Add progress bar for character count
  const getProgressClass = () => {
    if (characterCount > 900) return 'danger';
    if (characterCount > 700) return 'warning';
    return '';
  };

  // Add progress percentage
  const progressPercentage = Math.min((characterCount / 1000) * 100, 100);

  // Enhanced validation with character count
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    } else if (formData.message.length > 1000) {
      newErrors.message = 'Message must be less than 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    if (name === 'message') {
      setCharacterCount(value.length);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const response = await apiService.submitContact(formData);
      
      if (response.success) {
        setSubmitStatus({
          type: 'success',
          message: response.message || '✅ Thank you for your message! I will get back to you soon.'
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        setCharacterCount(0);
        setErrors({});
      } else {
        // Handle validation errors from backend
        if (response.errors) {
          setErrors(response.errors);
          setSubmitStatus({
            type: 'error',
            message: '❌ Please fix the errors in the form.'
          });
        } else {
          setSubmitStatus({
            type: 'error',
            message: response.message || '❌ Failed to send message. Please try again.'
          });
        }
      }
    } catch (error) {
      console.error('Error submitting contact:', error);
      
      let errorMessage = '❌ Failed to send message. Please try again.';
      
      if (error.message?.includes('Network Error')) {
        errorMessage = '❌ Cannot connect to server. Please check your internet connection.';
      } else if (error.message?.includes('timeout')) {
        errorMessage = '❌ Request timed out. Please try again.';
      }
      
      setSubmitStatus({
        type: 'error',
        message: error.message || errorMessage
      });
    } finally {
      setIsSubmitting(false);

      // Clear status after 8 seconds
      setTimeout(() => {
        setSubmitStatus(prev => ({ ...prev, message: '' }));
      }, 8000);
    }
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Lahore, Pakistan",
      link: "https://maps.google.com/?q=Lahore,Pakistan"
    },
    {
      icon: <FaPhone />,
      title: "Phone",
      value: "+92 000 000 0000",
      link: "tel:+921234567890"
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "mi7886979@gmail.com",
      link: "mailto:mi7886979@gmail.com"
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      name: "GitHub",
      url: "https://github.com/yourusername",
      color: "#333"
    },
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      url: "https://linkedin.com/in/yourusername",
      color: "#0077B5"
    },
    {
      icon: <FaTwitter />,
      name: "Twitter",
      url: "https://twitter.com/yourusername",
      color: "#1DA1F2"
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="text-center mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Have a project in mind? Let's work together!
        </motion.p>

        <div className="contact-content">
          {/* Contact Info */}
          <motion.div
            className="contact-info card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Contact Information</h3>
            <p className="contact-description">
              I'm currently open to new opportunities, whether it's freelance work,
              contract positions, or full-time roles. Feel free to reach out!
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="contact-icon">
                    {info.icon}
                  </div>
                  <div className="contact-text">
                    <h4>{info.title}</h4>
                    <p>{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="social-links">
              <h4>Connect With Me</h4>
              <div className="social-icons">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    style={{ backgroundColor: social.color }}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {social.icon}
                    <span className="social-tooltip">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="availability">
              <div className="status-indicator available"></div>
              <span>Available for work</span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="contact-form-container card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Send a Message</h3>

            {/* Status Messages */}
            {submitStatus.message && (
              <motion.div
                className={`status-message ${submitStatus.type}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="status-icon">
                  {submitStatus.type === 'success' ? <FaCheckCircle /> : <FaExclamationTriangle />}
                </div>
                <div className="status-text">
                  {submitStatus.message}
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="Your name"
                  required
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="your.email@example.com"
                  required
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Project inquiry or Job opportunity"
                />
              </div>

              {/* Updated Message Textarea Section */}
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-textarea ${errors.message ? 'error' : ''}`}
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                  maxLength={1000}
                />
                <div className="textarea-footer">
                  <div>
                    {errors.message && <div className="error-message">{errors.message}</div>}
                  </div>
                  <div className="character-info">
                    <span className={`character-count ${getProgressClass()}`}>
                      {characterCount}/1000
                    </span>
                    <div className="character-progress">
                      <div 
                        className={`progress-fill ${getProgressClass()}`}
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Submit Button */}
              <motion.button
                type="submit"
                className={`btn btn-primary submit-btn ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </motion.button>
              
              <p className="form-note">
                * Required fields. I typically respond within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          className="cta-section mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center">Ready to Start Your Project?</h3>
          <p className="text-center">
            Let's create something amazing together. I respond within 24 hours.
          </p>

          <div className="cta-buttons">
            <motion.a
              href="mailto:mi7886979@gmail.com"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Email Me Directly
            </motion.a>

            <motion.a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Call
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;