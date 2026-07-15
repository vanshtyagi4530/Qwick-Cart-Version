import React, { useState } from "react";
import { FaPlus, FaEllipsisV, FaMapMarkerAlt } from "react-icons/fa";

const UserManageAddress = () => {
  // Mock initial addresses matching the profile user data
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "Vansh Tyagi",
      phone: "+918439665386",
      pincode: "250001",
      locality: "Shastri Nagar",
      addressLine: "H.No 453, Sector 3, Near Central Park",
      city: "Meerut",
      state: "Uttar Pradesh",
      landmark: "Opposite Central Park Gate",
      alternatePhone: "",
      addressType: "Home",
    },
  ]);

  // UI control states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Form State Template
  const initialFormState = {
    name: "",
    phone: "",
    pincode: "",
    locality: "",
    addressLine: "",
    city: "",
    state: "",
    landmark: "",
    alternatePhone: "",
    addressType: "Home",
  };

  const [formData, setFormData] = useState(initialFormState);

  // Handle standard inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Open Edit Mode
  const handleEditClick = (address) => {
    setEditingId(address.id);
    setFormData(address);
    setIsAdding(false);
    setActiveMenuId(null);
  };

  // Handle Delete Address
  const handleDeleteClick = (id) => {
    setAddresses(addresses.filter((addr) => addr.id !== id));
    setActiveMenuId(null);
  };

  // Save Add / Edit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setAddresses(
        addresses.map((addr) => (addr.id === editingId ? { ...formData } : addr))
      );
      setEditingId(null);
    } else {
      setAddresses([
        ...addresses,
        { ...formData, id: Date.now() },
      ]);
      setIsAdding(false);
    }
    setFormData(initialFormState);
  };

  // Close forms and reset state
  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData(initialFormState);
  };

  return (
    <div className="w-full bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.1)] rounded-xs font-sans p-6 sm:p-10">
      
      {/* Page Title */}
      <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <FaMapMarkerAlt className="text-blue-600 text-base" /> Manage Addresses
      </h3>

      {/* --- ADD NEW ADDRESS TRIGGER BUTTON --- */}
      {!isAdding && editingId === null && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full border-2 border-dashed border-slate-200 hover:border-blue-400 text-blue-600 font-semibold p-4 rounded-md flex items-center justify-center gap-2 bg-slate-50/50 hover:bg-blue-50/20 transition-all mb-6 uppercase text-sm tracking-wide"
        >
          <FaPlus size={12} /> Add a new address
        </button>
      )}

      {/* --- ADDRESS INPUT FORM (Used for Add & Edit) --- */}
      {(isAdding || editingId !== null) && (
        <form onSubmit={handleSubmit} className="bg-slate-50/40 border border-slate-100 p-6 rounded-md mb-8 animation-fadeIn">
          <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-6">
            {editingId !== null ? "Edit Address" : "Add a New Address"}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Name</label>
              <input
                type="text" name="name" required
                value={formData.name} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Phone */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">10-Digit Mobile Number</label>
              <input
                type="tel" name="phone" required pattern="[0-9+]{10,14}"
                value={formData.phone} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Pincode */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Pincode</label>
              <input
                type="text" name="pincode" required
                value={formData.pincode} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Locality */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Locality</label>
              <input
                type="text" name="locality" required
                value={formData.locality} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>
          </div>

          {/* Full Address Textarea */}
          <div className="relative w-full mb-6">
            <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Address (Area and Street)</label>
            <textarea
              name="addressLine" required rows="3"
              value={formData.addressLine} onChange={handleChange}
              className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {/* City */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">City / District / Town</label>
              <input
                type="text" name="city" required
                value={formData.city} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* State */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">State</label>
              <input
                type="text" name="state" required
                value={formData.state} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Landmark */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Landmark (Optional)</label>
              <input
                type="text" name="landmark"
                value={formData.landmark} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Alternate Phone */}
            <div className="relative w-full">
              <label className="absolute -top-2 left-3 bg-white px-1.5 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Alternate Phone (Optional)</label>
              <input
                type="tel" name="alternatePhone"
                value={formData.alternatePhone} onChange={handleChange}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-md text-sm outline-none bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
              />
            </div>
          </div>

          {/* Address Type Selection */}
          <div className="mb-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Address Type</p>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio" name="addressType" value="Home"
                  checked={formData.addressType === "Home"} onChange={handleChange}
                  className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 transition-all"
                />
                <span className="text-[14px] font-medium text-slate-800">Home (All day delivery)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio" name="addressType" value="Work"
                  checked={formData.addressType === "Work"} onChange={handleChange}
                  className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 transition-all"
                />
                <span className="text-[14px] font-medium text-slate-800">Work (Delivery between 10 AM - 5 PM)</span>
              </label>
            </div>
          </div>

          {/* Form Action Controls */}
          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-md transition-all shadow-sm active:scale-95"
            >
              SAVE ADDRESS
            </button>
            <button
              type="button" onClick={handleCancel}
              className="px-6 py-3 bg-transparent text-slate-500 hover:text-slate-800 font-semibold text-sm transition-colors"
            >
              CANCEL
            </button>
          </div>
        </form>
      )}

      {/* --- SAVED ADDRESS LIST CONTAINER --- */}
      <div className="space-y-4">
        {addresses.length === 0 ? (
          <div className="text-center py-12 text-slate-400 border border-dashed border-slate-100 rounded-md">
            No addresses saved yet. Click the button above to add one.
          </div>
        ) : (
          addresses.map((address) => (
            <div
              key={address.id}
              className="relative p-5 sm:p-6 border border-slate-200/80 rounded-md hover:shadow-sm transition-shadow flex flex-col sm:flex-row justify-between items-start gap-4"
            >
              {/* Left Column: Details Block */}
              <div className="flex-1">
                {/* Header Row tags */}
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold uppercase px-2 py-0.5 bg-slate-100 text-slate-600 rounded-[3px]">
                    {address.addressType}
                  </span>
                  <span className="font-semibold text-sm text-slate-800">
                    {address.name}
                  </span>
                  <span className="font-semibold text-sm text-slate-800 ml-2">
                    {address.phone}
                  </span>
                </div>

                {/* Main Address String */}
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {address.addressLine}, {address.locality}, {address.city}, {address.state} -{" "}
                  <span className="font-medium text-slate-800">{address.pincode}</span>
                </p>

                {/* Optional Landmark Row */}
                {address.landmark && (
                  <p className="text-xs text-slate-400 mt-1">
                    <span className="font-medium">Landmark:</span> {address.landmark}
                  </p>
                )}
              </div>

              {/* Right Column: Menu Dropdown Drawer */}
              <div className="relative self-end sm:self-start">
                <button
                  onClick={() =>
                    setActiveMenuId(activeMenuId === address.id ? null : address.id)
                  }
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-50 transition-colors focus:outline-none"
                >
                  <FaEllipsisV size={14} />
                </button>

                {/* Actions context container panel */}
                {activeMenuId === address.id && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setActiveMenuId(null)}
                    />
                    <div className="absolute right-0 mt-1 w-32 bg-white border border-slate-100 rounded-md shadow-lg py-1 z-20 animate-scaleIn">
                      <button
                        onClick={() => handleEditClick(address)}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(address.id)}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default UserManageAddress;