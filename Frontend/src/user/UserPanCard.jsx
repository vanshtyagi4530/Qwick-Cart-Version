import React, { useState } from "react";
import { FaIdCard, FaCheckCircle, FaInfoCircle, FaUpload, FaTrashAlt, FaFileAlt, FaEdit, FaEye } from "react-icons/fa";

const UserPanCard = () => {
  // State to manage whether the PAN is saved/uploaded
  const [isSaved, setIsSaved] = useState(false);
  
  // State for form data
  const [formData, setFormData] = useState({
    panNumber: "",
    fullName: "",
  });
  
  // States for file details and live image preview
  const [consent, setConsent] = useState(false);
  const [fileName, setFileName] = useState("");
  const [filePreview, setFilePreview] = useState("");

  const handleChange = (e) => {
    // Auto-uppercase the PAN Number for better UX input formatting
    const value = e.target.name === 'panNumber' ? e.target.value.toUpperCase() : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      
      // Generate a preview URL for the uploaded file
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) {
      alert("Please agree to the declaration to proceed.");
      return;
    }
    setIsSaved(true);
  };

  // Allows the user to go back and edit their configuration
  const handleEdit = () => {
    setIsSaved(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete your saved PAN Information?")) {
      setIsSaved(false);
      setFormData({ panNumber: "", fullName: "" });
      setFileName("");
      setFilePreview("");
      setConsent(false);
    }
  };

  return (
    <div className="w-full bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.1)] rounded-xs font-sans p-6 sm:p-10">
      
      {/* Page Title */}
      <h3 className="text-lg font-semibold text-slate-800 mb-8 flex items-center gap-2">
        <FaIdCard className="text-blue-600 text-base" /> PAN Card Information
      </h3>

      {isSaved ? (
        /* --- VISIBLE SAVED PAN CARD VIEW WITH IMAGE --- */
        <div className="max-w-2xl border border-blue-100 bg-blue-50/10 rounded-md p-6 animation-fadeIn">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            
            {/* Left Side: Information Details */}
            <div className="flex gap-4 items-start flex-1 min-w-0">
              <div className="mt-1 bg-emerald-100 p-2 rounded-full text-emerald-600 shrink-0">
                <FaCheckCircle size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-[12px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Uploaded PAN Details
                </h4>
                
                {/* Displaying the exact, unmasked PAN Number */}
                <div className="mb-4">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">PAN Number</p>
                  <p className="text-xl font-bold text-slate-800 tracking-wider">
                    {formData.panNumber}
                  </p>
                </div>

                {/* Displaying Full Name */}
                <div className="mb-4">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Full Name</p>
                  <p className="text-base font-semibold text-slate-700">
                    {formData.fullName}
                  </p>
                </div>

                {/* Displaying the exact Document File Name */}
                {fileName && (
                  <div className="mb-2">
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Attached File Name</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 truncate max-w-xs">
                      <FaFileAlt className="text-blue-500 shrink-0" size={12} />
                      <span className="truncate">{fileName}</span>
                    </div>
                  </div>
                )}

                <div className="mt-6 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-[3px] uppercase tracking-wide">
                  Verified & Active
                </div>
              </div>
            </div>

            {/* Right Side: Controls & Document Visual Image Preview Box */}
            <div className="flex flex-col items-start md:items-end gap-5 shrink-0 w-full md:w-auto">
              
              {/* Control Actions Panel (Now in normal document flow, preventing overlaps) */}
              <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                <button 
                  onClick={handleEdit}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 hover:text-blue-600 bg-white border border-slate-200 rounded shadow-sm hover:border-blue-200 hover:bg-blue-50 transition-all"
                  title="Edit Details"
                >
                  <FaEdit size={14} /> Edit
                </button>
                <button 
                  onClick={handleDelete}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 hover:text-red-600 bg-white border border-slate-200 rounded shadow-sm hover:border-red-200 hover:bg-red-50 transition-all"
                  title="Delete PAN Info"
                >
                  <FaTrashAlt size={14} /> Delete
                </button>
              </div>

              {/* Document Preview Box */}
              {filePreview && (
                <div className="flex flex-col items-start md:items-end gap-2 w-full">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                    Document Preview
                  </p>
                  <div className="relative w-full sm:w-50 h-32.5 border border-slate-200 bg-white rounded-md overflow-hidden shadow-sm">
                    {fileName.toLowerCase().endsWith('.pdf') ? (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 p-3">
                        <FaFileAlt size={36} className="text-red-500 mb-2" />
                        <span className="text-[11px] font-medium text-center truncate w-full">{fileName}</span>
                      </div>
                    ) : (
                      <img 
                        src={filePreview} 
                        alt="PAN Card Preview" 
                        className="w-full h-full object-contain bg-slate-50 p-1"
                      />
                    )}
                    <a 
                      href={filePreview} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="absolute bottom-1 right-1 bg-slate-900/70 hover:bg-slate-900 text-white p-1.5 rounded text-xs transition-colors flex items-center gap-1"
                      title="View Full Size"
                    >
                      <FaEye size={12} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* --- ADD/EDIT PAN CARD FORM --- */
        <div className="max-w-2xl animation-fadeIn">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6 mb-8">
              
              {/* PAN Number Input */}
              <div className="relative w-full sm:w-[320px]">
                <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                  PAN Card Number
                </label>
                <input
                  type="text" 
                  name="panNumber" 
                  required
                  maxLength="10"
                  pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                  title="Format: 5 Letters, 4 Numbers, 1 Letter (e.g. ABCDE1234F)"
                  value={formData.panNumber} 
                  onChange={handleChange}
                  placeholder="e.g. ABCDE1234F"
                  className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all uppercase placeholder:normal-case placeholder:text-slate-300"
                />
              </div>

              {/* Full Name Input */}
              <div className="relative w-full sm:w-[320px]">
                <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                  Full Name (As on PAN Card)
                </label>
                <input
                  type="text" 
                  name="fullName" 
                  required
                  value={formData.fullName} 
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
                />
              </div>

              {/* File Upload UI & Form State Preview */}
              <div className="w-full sm:w-[320px]">
                <label className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase mb-2 block px-1">
                  Upload PAN Card Image
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="panImage"
                    accept="image/jpeg, image/png, application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label 
                    htmlFor="panImage"
                    className="flex items-center gap-3 w-full px-4 py-3 border border-dashed border-slate-300 rounded-md text-sm cursor-pointer hover:bg-slate-50 hover:border-blue-400 transition-all group"
                  >
                    <div className="bg-blue-50 text-blue-600 p-2 rounded-full group-hover:bg-blue-100 transition-colors">
                      <FaUpload size={14} />
                    </div>
                    <span className="text-slate-500 font-medium truncate flex-1">
                      {fileName ? fileName : "Click to upload image or PDF"}
                    </span>
                  </label>
                </div>

                {/* Form View Inline Image Preview */}
                {!isSaved && filePreview && !fileName.toLowerCase().endsWith('.pdf') && (
                  <div className="mt-3 border border-slate-200 rounded-md p-2 bg-slate-50 flex items-center gap-3 animate-fadeIn">
                    <img 
                      src={filePreview} 
                      alt="Selected preview" 
                      className="w-14 h-14 object-cover rounded bg-white border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700 truncate">{fileName}</p>
                      <p className="text-[10px] text-emerald-600 font-medium">Image loaded successfully</p>
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-slate-400 mt-2 px-1">Max file size: 5MB. Formats: JPG, PNG, PDF.</p>
              </div>

            </div>

            {/* Declaration Checkbox */}
            <div className="mb-8">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="w-4 h-4 appearance-none border-2 border-slate-300 rounded-[3px] checked:bg-blue-600 checked:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer peer"
                  />
                  <FaCheckCircle size={10} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                </div>
                <span className="text-[13px] text-slate-600 leading-relaxed font-medium group-hover:text-slate-800 transition-colors">
                  I do hereby declare that PAN furnished/stated above is correct and belongs to me, 
                  and I allow QwikCart to verify the same with NSDL/Income Tax department.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-md transition-all shadow-sm active:scale-95"
            >
              UPLOAD & SAVE
            </button>
          </form>
        </div>
      )}

      {/* --- INFORMATIONAL SECTION --- */}
      <div className="mt-12 pt-8 border-t border-slate-100 max-w-3xl">
        <h4 className="text-[15px] font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FaInfoCircle className="text-slate-400" />
          Why is PAN Information Required?
        </h4>
        <div className="space-y-4">
          <div>
            <p className="text-[14px] font-semibold text-slate-700 mb-1">
              For High-Value Transactions
            </p>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              As per government regulations, providing your PAN card details is mandatory 
              for purchasing goods or services exceeding ₹2,00,000 in a single transaction.
            </p>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-slate-700 mb-1">
              For International Shipping & Customs
            </p>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              PAN details serve as a valid KYC document for customs clearance when you 
              purchase items imported from international sellers.
            </p>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-slate-700 mb-1">
              Data Security Guarantee
            </p>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              Your PAN details are securely encrypted and stored. We do not share your 
              information with third-party agencies other than designated government bodies for compliance.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default UserPanCard;