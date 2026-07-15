import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { createOrder } from '../features/order.slice';
import { createPayment, verifyPayment } from '../features/paymet.slice';
import { clearCart } from '../features/cart.slice';
import { loadRazorpay } from '../utils/load.razorpay';
import { toast, Zoom } from "react-toastify";

const Checkout = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Pull cart items from Redux state just like in the Cart component
    const cartItems = useSelector((state) => state.cart.cartItems || []);

    // Form state matching your exact backend schema
    const [address, setAddress] = useState({
        fullName: '',
        street: '',
        city: '',
        postalCode: '',
        country: ''
    });

    // Scroll Restoration Fix
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Redirect to cart if empty
    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [cartItems, navigate]);

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAddress({ ...address, [name]: value });
    };

    // Financial calculations
    const totalItems = cartItems.reduce((acc, i) => acc + i.quantity, 0);
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const totalOriginal = cartItems.reduce((acc, item) => {
        const discount = item.product?.discountPercentage || 0;
        const originalPrice = discount > 0 ? (item.price / (1 - discount / 100)) : item.price;
        return acc + (originalPrice * item.quantity);
    }, 0);

    const totalSavings = totalOriginal - subtotal;
    const shippingCharge = subtotal >= 5000 || subtotal === 0 ? 0 : 99;
    const finalTotal = subtotal + shippingCharge;
    const final = Math.round(finalTotal);
    console.log(finalTotal);

    // Handle the transition to Razorpay
    const handleProceedToPayment = async (e) => {
        e.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {

            if (
                !address.fullName ||
                !address.street ||
                !address.city ||
                !address.postalCode ||
                !address.country
            ) {
                toast.error('Please fill all address fields', {
                    position: "top-right",
                    autoClose: 1000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Zoom,
                });
                return;
            }

            // Convert cart items to order items
            const orderItems = cartItems.map((item) => ({
                productId: item.product._id,
                qty: item.quantity,
                price: item.price
            }));

            const payloadOrder = {
                items: orderItems,
                address,
                totalAmount: final
            };

            // CREATE ORDER
            const result = await dispatch(createOrder(payloadOrder));

            if (!result.payload) {
                toast.error('Failed to create order', {
                    position: "top-right",
                    autoClose: 1000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Zoom,
                });
                return;
            }

            const orderId = result.payload;

            // CREATE PAYMENT
            const payloadPayment = {
                orderId,
                amount: final
            };

            const createPay = await dispatch(
                createPayment(payloadPayment)
            );

            if (!createPay.payload) {
                toast.error('Failed to create payment', {
                    position: "top-right",
                    autoClose: 1000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Zoom,
                });
                return;
            }

            const razorpayOrder = createPay.payload.razorpayOrder;

            // LOAD RAZORPAY
            const loaded = await loadRazorpay();

            if (!loaded) {
                toast.error("Failed to load Razorpay");
                return;
            }

            // OPEN CHECKOUT
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,

                amount: razorpayOrder.amount,

                currency: razorpayOrder.currency || "INR",

                name: "QwikCart",

                description: "Complete your purchase",

                order_id: razorpayOrder.id,

                handler: async function (response) {
                    try {
                        console.log('Razorpay handler response:', response);
                        const verifyResult = await dispatch(verifyPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }));

                        console.log('verifyResult from thunk:', verifyResult);

                        if (verifyResult.payload?.success) {
                            dispatch(clearCart());
                            toast.success('Payment successfull!', {
                                position: "top-right",
                                autoClose: 1000,
                                hideProgressBar: false,
                                closeOnClick: false,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined,
                                theme: "dark",
                                transition: Zoom,
                            });
                        } else {
                            toast.error('Payment verification failed', {
                                position: "top-right",
                                autoClose: 1000,
                                hideProgressBar: false,
                                closeOnClick: false,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined,
                                theme: "dark",
                                transition: Zoom,
                            });
                        }
                    } catch (error) {
                        toast.error('Payment verification failed', {
                            position: "top-right",
                            autoClose: 1000,
                            hideProgressBar: false,
                            closeOnClick: false,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "dark",
                            transition: Zoom,
                        });
                    }
                },

                prefill: {
                    name: address.fullName,
                    email: "",
                    contact: ""
                },

                theme: {
                    color: "#fb641b"
                }
            };

            const rzp = new window.Razorpay(options);

            rzp.on("payment.failed", function (response) {

                toast.error('Payment Failed', {
                    position: "top-right",
                    autoClose: 1000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Zoom,
                });
            });

            rzp.open();

        } catch (err) {
            toast.error('Something Went Wrong!', {
                position: "top-right",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Zoom,
            });

        } finally {
            setIsSubmitting(false);
        }
    };

    if (cartItems.length === 0) return null; // Prevents flashing before redirect

    return (
        <div className="bg-[#f4f6f8] min-h-screen font-sans text-gray-800 antialiased pb-12">
            {/* Header branding spacing */}
            <div className="h-6"></div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6">

                <h1 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Checkout</h1>

                {/* Main Split Grid Layout */}
                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* LEFT COLUMN: ADDRESS FORM & ITEMS */}
                    <div className="w-full lg:w-[65%] flex flex-col gap-6">

                        {/* Address Form Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            {/* Step Header */}
                            <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center gap-3">
                                <FaCheckCircle className="text-[#2874f0] text-xl" />
                                <h2 className="text-lg font-semibold text-gray-900">Delivery Address</h2>
                            </div>

                            <div className="p-6 sm:p-8">
                                {/* Added ID to form to link it to the button in the right column */}
                                <form id="checkout-form" onSubmit={handleProceedToPayment} className="space-y-6">
                                    <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6">
                                        <div className="sm:col-span-2">
                                            <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                                            <input
                                                type="text"
                                                id="fullName"
                                                name="fullName"
                                                value={address.fullName}
                                                onChange={handleInputChange}
                                                required
                                                placeholder="e.g. John Doe"
                                                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:bg-white focus:border-[#2874f0] focus:ring-2 focus:ring-[#2874f0]/20 transition-all outline-none sm:text-sm"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label htmlFor="street" className="block text-sm font-semibold text-gray-700 mb-1.5">Street Address</label>
                                            <textarea
                                                id="street"
                                                name="street"
                                                value={address.street}
                                                onChange={handleInputChange}
                                                required
                                                rows="3"
                                                placeholder="House number, building, street, area"
                                                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:bg-white focus:border-[#2874f0] focus:ring-2 focus:ring-[#2874f0]/20 transition-all outline-none resize-none sm:text-sm"
                                            ></textarea>
                                        </div>

                                        <div>
                                            <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-1.5">City</label>
                                            <input
                                                type="text"
                                                id="city"
                                                name="city"
                                                value={address.city}
                                                onChange={handleInputChange}
                                                required
                                                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:bg-white focus:border-[#2874f0] focus:ring-2 focus:ring-[#2874f0]/20 transition-all outline-none sm:text-sm"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="postalCode" className="block text-sm font-semibold text-gray-700 mb-1.5">Postal Code</label>
                                            <input
                                                type="text"
                                                id="postalCode"
                                                name="postalCode"
                                                value={address.postalCode}
                                                onChange={handleInputChange}
                                                required
                                                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:bg-white focus:border-[#2874f0] focus:ring-2 focus:ring-[#2874f0]/20 transition-all outline-none sm:text-sm"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-1.5">Country</label>
                                            <input
                                                type="text"
                                                id="country"
                                                name="country"
                                                value={address.country}
                                                onChange={handleInputChange}
                                                required
                                                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:bg-white focus:border-[#2874f0] focus:ring-2 focus:ring-[#2874f0]/20 transition-all outline-none sm:text-sm"
                                            />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Order Summary Card with Internal Scroll */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">Order Items</h2>
                                <span className="bg-[#2874f0]/10 text-[#2874f0] text-xs font-bold px-3 py-1 rounded-full">
                                    {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
                                </span>
                            </div>

                            <div className="p-6">
                                {/* SCROLLABLE Order Items Preview */}
                                <div className="flex flex-col gap-4 max-h-90 overflow-y-auto pr-2"
                                    style={{ scrollbarWidth: 'thin', scrollbarColor: '#cbd5e1 transparent' }}>

                                    {cartItems.map((item) => (
                                        <div key={item._id} className="flex items-center gap-5 p-4 border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
                                            {/* Product Image */}
                                            <div className="w-20 h-20 shrink-0 rounded-lg bg-gray-50 p-2 border border-gray-100 flex items-center justify-center">
                                                <img
                                                    src={item.product?.images?.[0]?.url || "/placeholder.png"}
                                                    alt={item.product?.title}
                                                    className="max-w-full max-h-full object-contain drop-shadow-sm"
                                                />
                                            </div>

                                            {/* Product Info & Quantity */}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-base font-medium text-gray-900 truncate mb-1">{item.product?.title}</p>
                                                <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                                                    <span>Qty: <span className="font-semibold text-gray-700">{item.quantity}</span></span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-base font-bold text-gray-900">
                                                        ₹{(item.price * item.quantity).toLocaleString()}
                                                    </span>
                                                    {item.product?.discountPercentage > 0 && (
                                                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                                                            {item.product.discountPercentage}% OFF
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN: STICKY PRICE DETAILS */}
                    <div className="w-full lg:w-[35%] sticky top-6">
                        <div className="bg-white rounded-xl shadow-md border border-gray-200 flex flex-col overflow-hidden">

                            {/* Summary Header */}
                            <div className="bg-gray-50 border-b border-gray-200 p-5">
                                <h2 className="text-gray-900 text-lg font-semibold">
                                    Price Summary
                                </h2>
                            </div>

                            {/* Price Breakdown */}
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Price ({totalItems} items)</span>
                                    <span className="font-medium text-gray-900">₹{Math.round(totalOriginal).toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Discount</span>
                                    <span className="font-medium text-green-600">- ₹{Math.round(totalSavings).toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Delivery Charges</span>
                                    <span className="font-medium text-green-600">
                                        {shippingCharge === 0 ? (
                                            <>
                                                <span className="line-through text-gray-400 mr-2">₹99</span>Free
                                            </>
                                        ) : (
                                            <span className="text-gray-900">₹{shippingCharge}</span>
                                        )}
                                    </span>
                                </div>

                                {/* Divider */}
                                <div className="border-t border-dashed border-gray-200 my-4"></div>

                                {/* Total Amount */}
                                <div className="flex justify-between items-center text-xl font-bold text-gray-900">
                                    <span>Total Payable</span>
                                    <span>₹{Math.round(finalTotal).toLocaleString()}</span>
                                </div>

                                {/* Savings Banner */}
                                {totalSavings > 0 && (
                                    <div className="bg-green-50 text-green-700 text-sm font-medium px-4 py-3 rounded-lg mt-4 flex items-center gap-2 border border-green-100">
                                        <FaCheckCircle className="text-green-500" />
                                        You will save ₹{Math.round(totalSavings).toLocaleString()} on this order
                                    </div>
                                )}
                            </div>

                            {/* Call to Action - linked to the form via ID */}
                            <div className="p-6 bg-gray-50 border-t border-gray-200">
                                <button
                                    type="submit"
                                    form="checkout-form"
                                    disabled={isSubmitting}
                                    className="w-full bg-[#fb641b] text-white py-4 rounded-lg text-base font-bold shadow-sm hover:bg-[#e05615] hover:shadow-md transform transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                                >
                                    {isSubmitting ? 'PROCESSING...' : 'PROCEED TO PAY'}
                                </button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-6 flex flex-col items-center justify-center gap-3 text-gray-500 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <FaShieldAlt size={18} className="text-gray-400" />
                                <span>Safe and Secure Payments</span>
                            </div>
                            <div className="flex gap-4 text-xs text-gray-400">
                                <span>100% Authentic</span>
                                <span>•</span>
                                <span>Easy Returns</span>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Checkout;