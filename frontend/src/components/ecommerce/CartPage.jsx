import React from 'react';
import { FaShoppingBag, FaHeart, FaTimes, FaChevronRight, FaMapMarkerAlt, FaInfoCircle, FaShippingFast, FaTicketAlt } from 'react-icons/fa';

const CartPage = () => {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Centered Header with steps */}
        <div className="mb-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <FaShoppingBag className="text-3xl text-[#e26a2c]" />
            <h1 className="text-3xl font-bold text-gray-800">Your Shopping Cart</h1>
          </div>
          
          {/* Progress steps */}
          <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-2xl">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-gray-300"></div>
              </div>
              <div className="relative flex justify-between">
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e26a2c] text-white font-bold">
                    1
                  </div>
                  <span className="mt-2 text-sm font-medium text-[#e26a2c]">Cart</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-300 text-gray-600 font-bold">
                    2
                  </div>
                  <span className="mt-2 text-sm font-medium text-gray-500">Address</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-300 text-gray-600 font-bold">
                    3
                  </div>
                  <span className="mt-2 text-sm font-medium text-gray-500">Payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - Cart items */}
          <div className="lg:col-span-2">
            {/* Location and actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 bg-gray-50 rounded-lg shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-gray-700">
                  <FaMapMarkerAlt className="text-[#e26a2c]" />
                  <span>Delivering to: <strong>Bangalore - 560001</strong></span>
                </div>
                <button className="text-[#e26a2c] text-sm border border-[#e26a2c] rounded px-3 py-1 hover:bg-[#e26a2c] hover:text-white transition">
                  Change
                </button>
              </div>
              <button className="bg-[#e26a2c] text-white text-sm font-semibold px-4 py-2 rounded hover:bg-[#c75a23] transition shadow-md">
                CHECKOUT
              </button>
            </div>

            {/* Delivery note */}
            <p className="text-xs text-gray-600 mb-6 px-1">
              • Delivery charges may be applicable. <a href="#" className="text-[#e26a2c] hover:underline">Know More</a>
            </p>

            {/* Offers banner */}
            <div className="bg-gradient-to-r from-[#e6f4e9] to-[#f0f9ff] border border-[#d6e9d9] rounded-md p-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-sm">
              <div className="flex items-center text-sm font-semibold text-gray-800">
                <FaInfoCircle className="mr-2 text-[#e26a2c]" />
                Available Offers
              </div>
              <button className="text-gray-800 text-sm border border-[#e26a2c] rounded px-3 py-1 hover:bg-[#e26a2c] hover:text-white transition flex items-center gap-1 mt-2 sm:mt-0">
                Explore all offers
                <FaChevronRight className="text-xs" />
              </button>
            </div>

            {/* Cart items table */}
            <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              {/* Table header (desktop only) */}
              <div className="hidden md:grid grid-cols-12 gap-4 text-xs font-semibold text-gray-600 bg-gray-100 p-4">
                <div className="col-span-6">PRODUCTS</div>
                <div className="col-span-2">DELIVERY DATE</div>
                <div className="col-span-2">QUANTITY</div>
                <div className="col-span-2 text-right">TOTAL</div>
              </div>

              {/* Cart item */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition">
                {/* Product image and details */}
                <div className="col-span-6 flex gap-4">
                  <div className="relative">
                    <img 
                      alt="Tetra Square Solid Wood Coffee Table" 
                      className="w-24 h-24 object-cover rounded-lg border border-gray-200" 
                      src="https://storage.googleapis.com/a1aa/image/461eb36c-14da-46cb-a6e1-74a49f7ad4cf.jpg" 
                    />
                    <span className="absolute -top-2 -right-2 bg-[#e26a2c] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                      1
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-semibold text-gray-900 leading-tight">
                      Tetra Square Solid Wood Coffee Table in Danish Walnut Finish
                    </h3>
                    <span className="text-gray-500 text-sm mt-1">
                      Colour: Olive | Finish: Danish Walnut
                    </span>
                    <div className="flex items-center gap-2 mt-2 text-gray-500 text-sm">
                      <FaShippingFast className="text-[#e26a2c]" />
                      <span>You can cancel your order before shipped</span>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="text-[#e26a2c] text-sm font-medium hover:underline flex items-center">
                        <FaHeart className="inline mr-1" /> Save for later
                      </button>
                      <button className="text-gray-500 text-sm font-medium hover:underline flex items-center">
                        <FaTimes className="inline mr-1" /> Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* Delivery date */}
                <div className="col-span-2 flex items-center text-sm text-gray-900">
                  <div>
                    <div className="font-medium">Delivery by</div>
                    <div className="text-[#e26a2c] font-semibold">12th Jul, 2025</div>
                  </div>
                </div>

                {/* Quantity selector */}
                <div className="col-span-2 flex items-center">
                  <div className="flex items-center border border-gray-300 rounded">
                    <button className="px-2 py-1 text-gray-600 hover:bg-gray-100">-</button>
                    <span className="px-3 py-1 border-x border-gray-300">1</span>
                    <button className="px-2 py-1 text-gray-600 hover:bg-gray-100">+</button>
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-2 flex flex-col items-end">
                  <span className="line-through text-gray-400 text-sm">₹40,999</span>
                  <span className="font-semibold text-gray-900 text-lg">₹24,599</span>
                  <span className="text-[#e26a2c] text-xs mt-1 bg-[#fef2e8] px-2 py-0.5 rounded-full">
                    SALE -40%
                  </span>
                </div>
              </div>
            </div>

            {/* Payment options */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">SECURE PAYMENT OPTIONS</h3>
              <div className="flex flex-wrap gap-4 items-center p-4 bg-gray-50 rounded-lg">
                {[
                  "https://storage.googleapis.com/a1aa/image/9f0d161b-7bea-48e0-d83e-81e82b1875b0.jpg",
                  "https://storage.googleapis.com/a1aa/image/acc0b4b3-6039-4271-a3cb-7a593727d689.jpg",
                  "https://storage.googleapis.com/a1aa/image/0911ef5d-303c-474b-f673-2d927e53a9b1.jpg",
                  "https://storage.googleapis.com/a1aa/image/8f877faa-f559-43a3-6343-29d7679410d9.jpg",
                  "https://storage.googleapis.com/a1aa/image/06137778-6a45-4b1a-a56b-3ecab0a3748f.jpg"
                ].map((img, index) => (
                  <img 
                    key={index} 
                    alt="Payment method" 
                    className="h-6 object-contain" 
                    src={img} 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Order summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              {/* Order summary */}
              <div className="border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">Order Summary</h3>
                
                <div className="space-y-3 text-sm text-gray-700 mb-6">
                  <div className="flex justify-between">
                    <span>Cart Total</span>
                    <span>₹40,999</span>
                  </div>
                  <div className="flex justify-between text-[#e26a2c]">
                    <span>Discounts</span>
                    <span>-₹16,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span>₹499</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-lg">
                    <span>Total Payable Amount</span>
                    <span>₹25,098</span>
                  </div>
                </div>

                <div className="bg-[#f8f9fa] p-4 rounded-lg mb-4 border border-gray-200">
                  <div className="flex justify-between font-bold text-gray-900">
                    <span>Booking Amount (Pay Now)</span>
                    <span>₹25,098</span>
                  </div>
                </div>

                <button className="w-full bg-[#e26a2c] text-white font-semibold py-3 rounded-lg hover:bg-[#c75a23] transition mb-4 shadow-md">
                  PROCEED TO CHECKOUT
                </button>

                <button className="w-full border border-[#e26a2c] text-[#e26a2c] font-semibold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-[#fef2e8] transition">
                  <FaTicketAlt />
                  Apply Coupon
                </button>
              </div>

              {/* EMI options */}
              <div className="border border-[#e26a2c] rounded-lg p-4 bg-white shadow-sm">
                <div className="flex justify-between items-center mb-3 text-xs font-semibold text-[#e26a2c]">
                  <span>EMI plans and Offers</span>
                  <span className="flex items-center gap-1">
                    powered by
                    <img 
                      alt="Razorpay" 
                      className="h-3" 
                      src="https://storage.googleapis.com/a1aa/image/7cf16cc0-9cd5-46c0-ca6c-638107d59c46.jpg" 
                    />
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="border border-[#e26a2c] rounded-lg p-3 bg-[#fef2e8]">
                    <div className="font-semibold text-sm text-gray-900 mb-2">
                      No cost EMI starting from ₹8,366/month
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      {[
                        "https://storage.googleapis.com/a1aa/image/6d458a38-9421-464a-a882-c8e9bc65281e.jpg",
                        "https://storage.googleapis.com/a1aa/image/d02c2817-0a66-46d6-e31b-194e2547ccb5.jpg",
                        "https://storage.googleapis.com/a1aa/image/28e613f8-f6fd-492c-83b7-45e2c17d4b7d.jpg"
                      ].map((img, index) => (
                        <img key={index} alt="Bank logo" className="h-5" src={img} />
                      ))}
                      <span className="text-xs text-gray-500">+20 more</span>
                    </div>
                    <button className="w-full bg-[#e26a2c] text-white text-sm font-semibold py-2 rounded hover:bg-[#c75a23] transition">
                      View plans <FaChevronRight className="inline ml-1" />
                    </button>
                  </div>

                  <div className="border border-[#e26a2c] rounded-lg p-3 bg-[#f0fdf4]">
                    <div className="font-semibold text-sm text-[#0f766e] mb-2">
                      Savings of <span className="font-bold">₹750</span> with offers
                    </div>
                    <button className="w-full border border-gray-300 text-gray-600 text-sm font-semibold py-2 rounded hover:bg-gray-50 transition">
                      View offers <FaChevronRight className="inline ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue shopping */}
        <div className="mt-10 text-center">
          <a href="#" className="inline-block text-[#e26a2c] font-medium hover:underline px-4 py-2 border border-[#e26a2c] rounded-lg hover:bg-[#fef2e8] transition">
            ← Continue Shopping
          </a>
        </div>
      </div>
    </div>
  );
};

export default CartPage;