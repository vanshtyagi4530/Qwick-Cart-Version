import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const UserChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Password update submitted:', formData);
  };

  const PasswordInput = ({ label, name, value, showState, fieldKey }) => (
    <div className="relative w-full sm:w-[320px] mb-8 last:mb-0">
      <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
        {label}
      </label>
      <input
        type={showState ? "text" : "password"}
        name={name}
        value={value}
        onChange={handleChange}
        className="w-full pl-4 pr-12 py-3.5 border border-slate-300 rounded-md text-sm outline-none transition-all duration-200 text-slate-900 bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 shadow-sm"
        required
      />
      <button
        type="button"
        onClick={() => toggleVisibility(fieldKey)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
      >
        {showState ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
      </button>
    </div>
  );

  return (
    <div className="w-full bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.1)] rounded-xs font-sans overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
      
      <div className="p-6 sm:p-10">
        
        {/* --- Header --- */}
        <div className="mb-10">
          <h3 className="text-lg font-semibold text-slate-800 mb-2">Change Password</h3>
          <p className="text-sm font-medium text-slate-500">
            Update your password to keep your account secure.
          </p>
        </div>

        {/* --- Form --- */}
        <form onSubmit={handleSubmit} className="mb-12">
          
          <div className="flex flex-col gap-2">
            <PasswordInput 
              label="Current Password" 
              name="currentPassword"
              value={formData.currentPassword}
              showState={showPassword.current}
              fieldKey="current"
            />

            <PasswordInput 
              label="New Password" 
              name="newPassword"
              value={formData.newPassword}
              showState={showPassword.new}
              fieldKey="new"
            />

            <PasswordInput 
              label="Confirm Password" 
              name="confirmPassword"
              value={formData.confirmPassword}
              showState={showPassword.confirm}
              fieldKey="confirm"
            />
          </div>

          <div className="mt-8 mb-8">
            <p className="text-[13px] text-slate-500 leading-relaxed max-w-lg">
              * Password must be at least 8 characters long and include a mix of uppercase letters, lowercase letters, numbers, and symbols.
            </p>
          </div>

          {/* --- Action Button --- */}
          <button
            type="submit"
            className="w-full sm:w-auto px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-md transition-all active:scale-95 shadow-sm hover:shadow-md"
          >
            SAVE CHANGES
          </button>
        </form>

        {/* --- Security Note Section --- */}
        <div className="pt-8 border-t border-slate-100">
          <h3 className="text-md font-bold text-slate-800 mb-4">
            Security Advice
          </h3>
          <p className="text-[14px] text-slate-600 leading-relaxed max-w-2xl">
            Please never share your login credentials or OTPs with anyone. If you notice any suspicious activity on your account, change your password immediately and contact our Support Team.
          </p>
        </div>

      </div>
    </div>
  );
};

export default UserChangePassword;