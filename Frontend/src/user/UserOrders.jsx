import React from 'react';
import { FaBoxOpen, FaChevronRight, FaCheckCircle, FaClock } from 'react-icons/fa';

const UserOrders = () => {
  // Dummy data to visualize the layout
  const orders = [
    {
      id: "OD-4839201948",
      date: "14 Jul, 2026",
      total: "₹3,499",
      status: "Delivered",
      items: "Premium Wireless Headphones - Midnight Black",
      image: "https://placehold.co/100x100/f0f9ff/0ea5e9?text=Image", // Placeholder matching the sky blue theme
    },
    {
      id: "OD-4839202055",
      date: "12 Jul, 2026",
      total: "₹1,249",
      status: "Processing",
      items: "Ergonomic Desk Mousepad & Organizer",
      image: "https://placehold.co/100x100/f0f9ff/0ea5e9?text=Image",
    },
    {
      id: "OD-4839100234",
      date: "02 Jul, 2026",
      total: "₹4,999",
      status: "Delivered",
      items: "Mechanical Keyboard with Blue Switches",
      image: "https://placehold.co/100x100/f0f9ff/0ea5e9?text=Image",
    }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return (
          <span className="flex items-center gap-1.5 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            <FaCheckCircle size={12} />
            DELIVERED
          </span>
        );
      case 'Processing':
        return (
          <span className="flex items-center gap-1.5 bg-sky-50 text-sky-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            <FaClock size={12} />
            PROCESSING
          </span>
        );
      default:
        return (
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            {status.toUpperCase()}
          </span>
        );
    }
  };

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="mb-8 border-b border-gray-200/60 pb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
          My Orders
        </h1>
        <p className="text-sm text-gray-500 mt-2 font-medium">
          View and manage your recent purchases and tracking details.
        </p>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.length > 0 ? (
          orders.map((order) => (
            <div 
              key={order.id} 
              className="bg-white border border-gray-200/60 rounded-xl p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_20px_rgba(0,165,233,0.08)] hover:border-sky-200 transition-all duration-300 group cursor-pointer"
            >
              {/* Order Top Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-5 border-b border-gray-100">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Order ID</p>
                    <p className="text-sm font-semibold text-gray-900">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Date Placed</p>
                    <p className="text-sm font-medium text-gray-900">{order.date}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Total Amount</p>
                    <p className="text-sm font-semibold text-gray-900">{order.total}</p>
                  </div>
                </div>
                
                <div className="self-start md:self-auto">
                  {getStatusBadge(order.status)}
                </div>
              </div>

              {/* Order Details Area */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Product Image */}
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                    <img 
                      src={order.image} 
                      alt={order.items} 
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                  </div>
                  
                  {/* Product Info */}
                  <div>
                    <h3 className="text-sm md:text-base font-semibold text-gray-900 line-clamp-2">
                      {order.items}
                    </h3>
                    <p className="text-xs text-sky-500 font-semibold mt-1.5 hover:text-sky-600 transition-colors">
                      View Order Details
                    </p>
                  </div>
                </div>

                {/* Arrow Icon - Stays subtle until card is hovered */}
                <div className="hidden sm:flex w-10 h-10 rounded-full bg-gray-50 items-center justify-center shrink-0 group-hover:bg-sky-50 group-hover:text-sky-500 transition-colors">
                  <FaChevronRight size={14} className="text-gray-400 group-hover:text-sky-500 transition-colors" />
                </div>
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-200/60 rounded-xl border-dashed">
            <div className="w-20 h-20 bg-sky-50 rounded-full flex items-center justify-center mb-4">
              <FaBoxOpen size={32} className="text-sky-500" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No orders found</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-sm text-center">
              Looks like you haven't placed an order yet. Start shopping to see your orders here.
            </p>
            <button className="mt-6 bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-colors shadow-sm">
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserOrders;