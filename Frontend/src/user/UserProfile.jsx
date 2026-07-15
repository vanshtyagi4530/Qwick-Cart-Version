import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const UserProfile = () => {
  // Pull user data from Redux
  const user = useSelector((state) => state.auth?.user);

  // Local state for Edit Modes
  const [editPersonal, setEditPersonal] = useState(false);
  const [editEmail, setEditEmail] = useState(false);
  const [editPhone, setEditPhone] = useState(false);

  // Local state for Form Data
  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    email: "",
    phone: "",
  });

  // Sync Redux data to local state when a user is available.
  useEffect(() => {
    if (user?.name) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || "",
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }));
      return;
    }

    setFormData({
      fullName: "",
      gender: "",
      email: "",
      phone: "",
    });
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    // Added Tailwind classes to hide the scrollbar: [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']
    <div className="w-full bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.1)] rounded-xs font-sans overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
      
      <div className="p-6 sm:p-10">
        {/* --- Personal Information --- */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Personal Information</h3>
            <button
              onClick={() => setEditPersonal(!editPersonal)}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
            >
              {editPersonal ? "Cancel" : "Edit"}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <div className="relative w-full sm:w-[320px]">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Full Name</label>
              <input
                type="text" name="fullName"
                value={formData.fullName} onChange={handleChange}
                disabled={!editPersonal}
                className={`w-full px-4 py-3.5 border rounded-md text-sm outline-none transition-all duration-200 ${
                  editPersonal 
                  ? "border-blue-400 text-slate-900 bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-500 shadow-sm" 
                  : "border-slate-200 text-slate-500 bg-slate-50/50 cursor-not-allowed"
                }`}
              />
            </div>

            {editPersonal && (
              <button
                onClick={() => setEditPersonal(false)}
                className="w-full sm:w-auto px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-md transition-all active:scale-95 shadow-sm hover:shadow-md"
              >
                SAVE
              </button>
            )}
          </div>

          <div className="mt-8">
            <p className="text-sm font-medium text-slate-500 mb-4">Your Gender</p>
            <div className="flex items-center gap-8">
              <label className={`flex items-center gap-2.5 ${editPersonal ? 'cursor-pointer' : 'cursor-not-allowed opacity-70'}`}>
                <input
                  type="radio" name="gender" value="Male"
                  checked={formData.gender === "Male"} onChange={handleChange}
                  disabled={!editPersonal}
                  className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 transition-all cursor-inherit"
                />
                <span className="text-[15px] font-medium text-slate-800">Male</span>
              </label>
              <label className={`flex items-center gap-2.5 ${editPersonal ? 'cursor-pointer' : 'cursor-not-allowed opacity-70'}`}>
                <input
                  type="radio" name="gender" value="Female"
                  checked={formData.gender === "Female"} onChange={handleChange}
                  disabled={!editPersonal}
                  className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 transition-all cursor-inherit"
                />
                <span className="text-[15px] font-medium text-slate-800">Female</span>
              </label>
            </div>
          </div>
        </div>

        {/* --- Email Address --- */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Email Address</h3>
            <button
              onClick={() => setEditEmail(!editEmail)}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
            >
              {editEmail ? "Cancel" : "Edit"}
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <input
              type="email" name="email"
              value={formData.email} onChange={handleChange}
              disabled={!editEmail}
              className={`w-full sm:w-[320px] px-4 py-3.5 border rounded-md text-sm outline-none transition-all duration-200 ${
                editEmail 
                ? "border-blue-400 text-slate-900 bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-500 shadow-sm" 
                : "border-slate-200 text-slate-500 bg-slate-50/50 cursor-not-allowed"
              }`}
            />
            {editEmail && (
              <button
                onClick={() => setEditEmail(false)}
                className="w-full sm:w-auto px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-md transition-all active:scale-95 shadow-sm hover:shadow-md"
              >
                SAVE
              </button>
            )}
          </div>
        </div>

        {/* --- Mobile Number --- */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Mobile Number</h3>
            <button
              onClick={() => setEditPhone(!editPhone)}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
            >
              {editPhone ? "Cancel" : "Edit"}
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <input
              type="tel" name="phone"
              value={formData.phone} onChange={handleChange}
              disabled={!editPhone}
              className={`w-full sm:w-[320px] px-4 py-3.5 border rounded-md text-sm outline-none transition-all duration-200 ${
                editPhone 
                ? "border-blue-400 text-slate-900 bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-500 shadow-sm" 
                : "border-slate-200 text-slate-500 bg-slate-50/50 cursor-not-allowed"
              }`}
            />
            {editPhone && (
              <button
                onClick={() => setEditPhone(false)}
                className="w-full sm:w-auto px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-md transition-all active:scale-95 shadow-sm hover:shadow-md"
              >
                SAVE
              </button>
            )}
          </div>
        </div>

        {/* --- FAQs Section --- */}
        <div className="mb-14 pt-8 border-t border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-7">
            <div>
              <p className="text-[15px] font-semibold text-slate-800 mb-2">
                What happens when I update my email address or phone number?
              </p>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                Your QwikCart account will use your updated email address or phone number
                for login, order updates, security notifications, and important account
                communications after verification.
              </p>
            </div>

            <div>
              <p className="text-[15px] font-semibold text-slate-800 mb-2">
                When are my profile changes saved?
              </p>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                Your profile information is updated immediately after you save your
                changes successfully. Some updates, such as your email address or phone
                number, may require verification before they become active.
              </p>
            </div>

            <div>
              <p className="text-[15px] font-semibold text-slate-800 mb-2">
                Will updating my account information affect my previous orders?
              </p>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                No. Updating your personal information will not affect your order
                history, wishlist, saved addresses, or account preferences. All your
                existing data will remain securely associated with your QwikCart account.
              </p>
            </div>

            <div>
              <p className="text-[15px] font-semibold text-slate-800 mb-2">
                How can I keep my QwikCart account secure?
              </p>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                Use a strong password, never share your login credentials or OTPs with
                anyone, and regularly review your account information. If you notice any
                suspicious activity, change your password immediately and contact the
                QwikCart Support Team.
              </p>
            </div>

            <div>
              <p className="text-[15px] font-semibold text-slate-800 mb-2">
                Can I manage multiple delivery addresses?
              </p>
              <p className="text-[14px] text-slate-600 leading-relaxed">
                Yes. You can add, edit, delete, and set a default delivery address from
                your profile. This makes checkout faster and more convenient for future
                purchases.
              </p>
            </div>
          </div>
        </div>

        {/* --- Account Actions --- */}
        <div className="flex flex-col gap-6 pt-8 border-t border-slate-100">
          <button className="text-left text-[15px] font-semibold text-blue-600 hover:text-blue-800 transition-colors w-fit">
            Deactivate Account
          </button>

          <div className="flex justify-between items-center w-full relative">
            <button className="text-left text-[15px] font-semibold text-red-500 hover:text-red-700 transition-colors w-fit">
              Delete Account
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserProfile;