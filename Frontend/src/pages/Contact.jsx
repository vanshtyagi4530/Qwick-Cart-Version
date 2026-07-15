import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import {
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaComments,
  FaChevronDown
} from 'react-icons/fa';

import { useDispatch } from 'react-redux';
import { createContact } from '../features/contact.slice';
import { toast, Zoom } from "react-toastify";


const Contact = () => {
  const subjectOptions = [
    { value: 'Question about an order', label: 'Question about an order' },
    { value: 'Product inquiry', label: 'Product inquiry' },
    { value: 'Other', label: 'Other' },
  ];

  // 1. EXTRACT USER INFO FROM REDUX STORE
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();

  // Safe fallback check to extract user name
  const userFullName = user?.fullName || user?.name || [user?.firstName, user?.lastName].filter(Boolean).join(' ') || '';

  // 2. FORM STATE (Tracks user-editable fields)
  const [formData, setFormData] = useState({
    phone: '',
    subject: '',
    message: ''
  });

  // Validation, Submission & Dropdown Overlay States
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Scroll to top when page mounts & Close custom dropdown on outside clicks
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    const scrollTimeout = setTimeout(() => window.scrollTo(0, 0), 0);

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto';
      }
      clearTimeout(scrollTimeout);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle Input Changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));

    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  // Helper method to update custom dropdown option selection
  const handleSelectOption = (value) => {
    setFormData((prev) => ({ ...prev, subject: value }));
    setIsDropdownOpen(false);
    if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: '' }));
    }
  };

  // Validation Logic
  const validateForm = () => {
    const newErrors = {};

    if (!userFullName.trim()) {
      newErrors.fullName = 'Profile authentication name is missing';
    }

    if (!user?.email?.trim()) {
      newErrors.email = 'Profile authentication email is missing';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      newErrors.email = 'Invalid account email format detected';
    }

    if (formData.phone.trim() && formData.phone.replace(/[^0-9]/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.subject) newErrors.subject = 'Please select an inquiry subject';

    if (!formData.message.trim()) {
      newErrors.message = 'Message content cannot be left blank';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide a bit more detail (minimum 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      const payload = {
        fullName: userFullName,
        email: user?.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message
      };

      try {
        const result = await dispatch(createContact(payload)).unwrap();

        toast.success(result?.message || "Message Sent Successfully", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Zoom,
        });

        setFormData({
          phone: "",
          subject: "",
          message: "",
        });
      } catch (errorMessage) {
        toast.error(errorMessage || "Failed to send message. Please try again.", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
          transition: Zoom,
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // UI Component Input Style Presets
  const baseInputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border-2 text-slate-900 placeholder-slate-400 rounded-2xl outline-none transition-all duration-200 focus:bg-white focus:ring-4 focus:ring-blue-500/10";
  const defaultBorder = "border-slate-200 focus:border-blue-500";
  const errorBorder = "border-red-300 focus:border-red-500 bg-red-50/20";

  const readOnlyInputClass = "w-full pl-11 pr-10 py-3.5 bg-slate-100 border-2 border-slate-200 text-slate-500 rounded-2xl outline-none cursor-not-allowed select-none font-medium text-ellipsis overflow-hidden whitespace-nowrap";
  const labelClass = "block mb-2 text-sm font-semibold text-slate-700 tracking-wide";
  const iconLeftClass = "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none transition-colors duration-200";

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-blue-600 selection:text-white">

      {/* --- LEFT SIDE: Clean Simple Image Container (No cutting/cropping, No text) --- */}
      <div className="hidden lg:flex lg:w-[52%] bg-slate-100 items-center justify-center p-0">
        <img
          src="/ContactUs.png"
          alt="Contact us workspace"
          className="w-full h-full max-w-full max-h-full object-contain"
        />
      </div>

      {/* --- RIGHT SIDE: Form Wrapper --- */}
      <div className="w-full lg:w-[48%] flex items-center justify-center p-4 sm:p-12 lg:p-16 overflow-y-auto">
        <div className="w-full max-w-xl bg-white p-6 sm:p-10 rounded-[2.5rem] shadow-[0_10px_50px_-12px_rgba(15,23,42,0.04)] border border-slate-100">

          {/* Header Texts */}
          <div className="mb-8 text-center sm:text-left">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2.5">
              How can we help?
            </h1>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Fill out the form details below and our team will get right back to you.
            </p>
          </div>

          {/* Contact Submission Form */}
          <form className="space-y-5" onSubmit={handleSubmit} autoComplete="off">

            {/* Full Name (Autofilled via Redux, Read-Only Locked Field) */}
            <div>
              <label htmlFor="fullName" className={labelClass}>Full Name</label>
              <div className="relative group">
                <span className={iconLeftClass}>
                  <FaUser size={15} />
                </span>
                <input
                  type="text"
                  id="fullName"
                  value={userFullName}
                  readOnly
                  title={userFullName}
                  placeholder="Loading profile credential..."
                  className={readOnlyInputClass}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400/80" title="Verified Account Profile Connected">
                  <FaLock size={13} className="text-slate-400" />
                </span>
              </div>
              {errors.fullName && (
                <p className="mt-1.5 text-xs font-medium flex items-center gap-1 text-red-500"><FaExclamationCircle size={12} /> {errors.fullName}</p>
              )}
            </div>

            {/* Email Address (Autofilled via Redux, Read-Only Locked Field) */}
            <div>
              <label htmlFor="email" className={labelClass}>Email Address</label>
              <div className="relative">
                <span className={iconLeftClass}>
                  <FaEnvelope size={15} />
                </span>
                <input
                  type="email"
                  id="email"
                  value={user?.email || ''}
                  readOnly
                  title={user?.email || ''}
                  placeholder="Loading profile address..."
                  className={readOnlyInputClass}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400/80" title="Verified Account Profile Connected">
                  <FaLock size={13} className="text-slate-400" />
                </span>
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium flex items-center gap-1 text-red-500"><FaExclamationCircle size={12} /> {errors.email}</p>
              )}
            </div>

            {/* Phone Number (User Input field) */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number <span className="text-slate-400 font-normal ml-0.5">(Optional)</span>
              </label>
              <div className="relative">
                <span className={iconLeftClass}>
                  <FaPhone size={15} />
                </span>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className={`${baseInputClass} ${errors.phone ? errorBorder : defaultBorder}`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-xs font-medium flex items-center gap-1 text-red-500"><FaExclamationCircle size={12} /> {errors.phone}</p>
              )}
            </div>

            {/* Subject Dropdown (Replaced Native Elements to Allow Rounding) */}
            <div ref={dropdownRef}>
              <label htmlFor="subject" className={labelClass}>Subject Matrix</label>
              <div className="relative">
                <span className={iconLeftClass}>
                  <FaComments size={15} />
                </span>

                <button
                  type="button"
                  id="subject"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`${baseInputClass} text-left flex items-center justify-between pr-10 cursor-pointer ${errors.subject ? errorBorder : defaultBorder}`}
                >
                  <span className={formData.subject ? "text-slate-900 font-medium" : "text-slate-400"}>
                    {formData.subject}
                    {!formData.subject && "Select inquiry reason..."}
                  </span>
                </button>

                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <FaChevronDown size={12} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </div>

                {/* Truly Rounded Custom Options Panel Overlay */}
                {isDropdownOpen && (
                  <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                    {subjectOptions.map((option, index) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelectOption(option.value)}
                        className={`w-full text-left px-5 py-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors cursor-pointer ${index < subjectOptions.length - 1 ? 'border-b border-slate-100' : ''}`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {errors.subject && (
                <p className="mt-1.5 text-xs font-medium flex items-center gap-1 text-red-500"><FaExclamationCircle size={12} /> {errors.subject}</p>
              )}
            </div>

            {/* Message Text Area Box */}
            <div>
              <label htmlFor="message" className={labelClass}>Your Message</label>
              <textarea
                id="message"
                maxLength={2000}
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Describe your inquiry details thoroughly..."
                className={`w-full px-4 py-3.5 bg-slate-50/50 border-2 text-slate-900 placeholder-slate-400 rounded-2xl outline-none transition-all duration-200 focus:bg-white focus:ring-4 focus:ring-blue-500/10 resize-none ${errors.message ? errorBorder : defaultBorder}`}
              ></textarea>
              {errors.message && (
                <p className="mt-1.5 text-xs font-medium flex items-center gap-1 text-red-500"><FaExclamationCircle size={12} /> {errors.message}</p>
              )}
            </div>

            {/* Form Submit Action Trigger Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-2xl text-base font-bold transition-all duration-200 shadow-md shadow-blue-500/10 group disabled:bg-blue-400 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
                {!isSubmitting && (
                  <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 text-blue-100" size={13} />
                )}
              </button>
            </div>

          </form>

        </div>
      </div>

    </div>
  );
};

export default Contact;