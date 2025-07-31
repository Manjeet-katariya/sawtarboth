import { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiVideo, FiStar, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import Draggable from 'react-draggable';
import { useNavigate } from 'react-router-dom';
import productImage from '../../assets/img/ecommerce/product.png';
import roomImage from  '../../assets/img/ecommerce/product.png';
import designer1 from '../../assets/img/ecommerce/product.png';

const ProductGrid = ({
  sortedProducts,
  showFilters,
  setShowDesignerModal,
  showDesignerModal,
  showARModal,
  setShowARModal,
  selectedProduct,
  setSelectedProduct,
  hoveredProduct,
  setHoveredProduct,
  sortOption,
  setSortOption,
  openDropdown,
  setOpenDropdown
}) => {
  const [productPosition, setProductPosition] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const colors = [
    { id: 'white', name: 'White', class: 'bg-white border-2 border-gray-200', hex: '#FFFFFF' },
    { id: 'black', name: 'Black', class: 'bg-gray-900', hex: '#111827' },
    { id: 'gray', name: 'Gray', class: 'bg-gray-500', hex: '#6B7280' },
    { id: 'beige', name: 'Beige', class: 'bg-amber-100', hex: '#FEF3C7' },
    { id: 'brown', name: 'Brown', class: 'bg-amber-800', hex: '#92400E' },
    { id: 'blue', name: 'Blue', class: 'bg-blue-500', hex: '#3B82F6' },
    { id: 'green', name: 'Green', class: 'bg-green-500', hex: '#10B981' },
  ];

  const interiorStyles = [
    { id: 'modern', name: 'Modern', color: 'bg-blue-50 text-blue-900' },
    { id: 'minimalist', name: 'Minimalist', color: 'bg-gray-50 text-gray-900' },
    { id: 'industrial', name: 'Industrial', color: 'bg-amber-50 text-amber-900' },
    { id: 'mid-century', name: 'Mid-Century', color: 'bg-orange-50 text-orange-900' },
    { id: 'scandinavian', name: 'Scandinavian', color: 'bg-indigo-50 text-indigo-900' },
    { id: 'bohemian', name: 'Bohemian', color: 'bg-purple-50 text-purple-900' },
    { id: 'traditional', name: 'Traditional', color: 'bg-red-50 text-red-900' },
  ];

  const materials = [
    { id: 'wood', name: 'Wood', icon: '🪵' },
    { id: 'metal', name: 'Metal', icon: '🔩' },
    { id: 'glass', name: 'Glass', icon: '🥃' },
    { id: 'ceramic', name: 'Ceramic', icon: '🏺' },
    { id: 'fabric', name: 'Fabric', icon: '🧵' },
    { id: 'stone', name: 'Stone', icon: '🪨' },
    { id: 'plastic', name: 'Plastic', icon: '🧴' },
  ];

  const designers = [
    { id: 1, name: 'Emma Wilson', specialty: 'Modern & Minimalist', rating: 4.9, experience: '8 years', image: designer1 },
    { id: 2, name: 'James Rodriguez', specialty: 'Industrial & Loft', rating: 4.7, experience: '6 years', image: designer1 },
    { id: 3, name: 'Sophia Chen', specialty: 'Scandinavian', rating: 4.8, experience: '7 years', image: designer1 },
  ];

  const handleDrag = (e, data) => {
    setProductPosition({ x: data.x, y: data.y });
  };

  return (
    <div className={`${showFilters ? 'lg:col-span-3' : 'lg:col-span-4'} px-4 sm:px-6 lg:px-8`}>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-700">
          Showing <span className="font-medium">{sortedProducts.length}</span> products
        </p>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button
              className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-[#D26C44]"
              onClick={() => setOpenDropdown(prev => ({ ...prev, sort: !prev.sort }))}
            >
              Sort
              <FiChevronDown className="-mr-1 ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-[#D26C44]" />
            </button>
            <AnimatePresence>
              {openDropdown.sort && (
                <motion.div
                  className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="py-1">
                    {[
                      { value: 'most-popular', label: 'Most Popular' },
                      { value: 'rating', label: 'Highest Rating' },
                      { value: 'price-low-high', label: 'Price: Low to High' },
                      { value: 'price-high-low', label: 'Price: High to Low' },
                      { value: 'newest', label: 'Newest' }
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortOption(option.value);
                          setOpenDropdown(prev => ({ ...prev, sort: false }));
                        }}
                        className={`${sortOption === option.value ? 'font-medium text-gray-900 bg-gray-50' : 'text-gray-500'} block w-full px-4 py-2 text-left text-sm hover:bg-gray-50 hover:text-[#D26C44]`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            onClick={() => setShowDesignerModal(true)}
            className="flex items-center space-x-1 text-sm font-medium text-[#D26C44] hover:text-[#c45a34]"
          >
            <FiVideo className="h-4 w-4" />
            <span>Consult a Designer</span>
          </button>
        </div>
      </div>

      {sortedProducts.length === 0 ? (
        <div className="text-center py-16">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
          <p className="mt-1 text-sm text-gray-500">Try adjusting your filters to find what you're looking for.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {sortedProducts.map((product) => (
            <motion.div
              key={product.id}
              className="group relative bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.03 }}
              onHoverStart={() => setHoveredProduct(product.id)}
              onHoverEnd={() => setHoveredProduct(null)}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={product.image || productImage}
                  alt={product.name}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 flex space-x-2">
                  {product.isNew && (
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                      New
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                      Bestseller
                    </span>
                  )}
                  {product.rentAvailable && (
                    <span className="inline-flex items-center rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800">
                      Rent Available
                    </span>
                  )}
                </div>
                
                <motion.div
                  className={`absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center transition-opacity duration-300 ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'}`}
                >
                  <div className="flex flex-col space-y-2">
                    <button 
                      className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-[#D26C44] hover:text-white transition-colors duration-200"
                      onClick={() => navigate(`/sawtar/ecommerce/product/${product.id}`)}
                    >
                      View
                    </button>
                    <button 
                      className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-[#D26C44] hover:text-white transition-colors duration-200"
                      onClick={() => {
                        setSelectedProduct(product);
                        setShowARModal(true);
                      }}
                    >
                      View in AR
                    </button>
                  </div>
                </motion.div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-medium text-gray-900">
                                         {product.name}

                  </h3>
                  <p className="text-sm font-medium text-gray-900">${product.price.toFixed(2)}</p>
                </div>
                <div className="mt-1 flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <FiStar
                      key={rating}
                      className={`h-4 w-4 ${product.rating > rating ? 'text-amber-400' : 'text-gray-300'}`}
                      fill={product.rating > rating ? 'currentColor' : 'none'}
                    />
                  ))}
                  <span className="ml-1 text-xs text-gray-500">({product.reviewCount})</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${interiorStyles.find(s => s.id === product.style)?.color}`}>
                    {interiorStyles.find(s => s.id === product.style)?.name}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {materials.find(m => m.id === product.material)?.name}
                  </span>
                </div>
                {product.designerNote && (
                  <p className="mt-2 text-xs text-gray-500 flex items-center">
                    <FiStar className="h-3 w-3 text-amber-500 mr-1" />
                    {product.designerNote}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {sortedProducts.length > 0 && (
        <nav className="flex items-center justify-between border-t border-gray-200 px-4 py-6 sm:px-0 mt-10">
          <div className="-mt-px flex w-0 flex-1">
            <button
              className="inline-flex items-center border-t-2 border-transparent pt-4 pr-1 text-sm font-medium text-gray-500 hover:border-[#D26C44] hover:text-[#D26C44]"
            >
              <FiChevronLeft className="mr-3 h-5 w-5 text-gray-400" />
              Previous
            </button>
          </div>
          <div className="hidden md:-mt-px md:flex">
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                className={`inline-flex items-center border-t-2 px-4 pt-4 text-sm font-medium ${page === 1 ? 'border-[#D26C44] text-[#D26C44]' : 'border-transparent text-gray-500 hover:border-[#D26C44] hover:text-[#D26C44]'}`}
              >
                {page}
              </button>
            ))}
          </div>
          <div className="-mt-px flex w-0 flex-1 justify-end">
            <button
              className="inline-flex items-center border-t-2 border-transparent pt-4 pl-1 text-sm font-medium text-gray-500 hover:border-[#D26C44] hover:text-[#D26C44]"
            >
              Next
              <FiChevronRight className="ml-3 h-5 w-5 text-gray-400" />
            </button>
          </div>
        </nav>
      )}

      {/* AR Modal with Drag-and-Drop */}
      <AnimatePresence>
        {showARModal && selectedProduct && (
          <div className="fixed inset-0 z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <motion.div
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            ></motion.div>

            <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
              <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                <motion.div
                  className="relative transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-3xl"
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                >
                  <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                    <div className="sm:flex sm:items-start">
                      <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-semibold leading-6 text-gray-900" id="modal-title">
                            View {selectedProduct.name} in Your Space
                          </h3>
                          <button
                            type="button"
                            className="rounded-md bg-white text-gray-400 hover:text-[#D26C44] focus:outline-none"
                            onClick={() => {
                              setShowARModal(false);
                              setProductPosition({ x: 0, y: 0 });
                            }}
                          >
                            <span className="sr-only">Close</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-4">
                          <div className="relative aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
                            <img src={roomImage} alt="Room Background" className="w-full h-full object-cover" />
                            <Draggable
                              position={productPosition}
                              onDrag={handleDrag}
                              bounds="parent"
                            >
                              <div className="absolute w-32 h-32 cursor-move">
                                <img
                                  src={selectedProduct.image || productImage}
                                  alt={selectedProduct.name}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            </Draggable>
                            <p className="absolute bottom-4 left-4 text-sm text-gray-600 bg-white bg-opacity-75 px-2 py-1 rounded">
                              Drag to position in room
                            </p>
                          </div>
                          <div className="mt-4 grid grid-cols-3 gap-4">
                            {selectedProduct.colors.map(colorId => {
                              const color = colors.find(c => c.id === colorId);
                              return (
                                <div key={colorId} className="flex items-center">
                                  <div className={`w-6 h-6 rounded-full ${color?.class} mr-2`}></div>
                                  <span className="text-sm text-gray-600">{color?.name}</span>
                                </div>
                              );
                            })}
                          </div>
                          <div className="mt-4">
                            <p className="text-sm text-gray-500">
                              <strong>Dimensions:</strong> {selectedProduct.dimensions}
                            </p>
                            <p className="text-sm text-gray-500">
                              <strong>Rent Available:</strong> {selectedProduct.rentAvailable ? 'Yes' : 'No'}
                            </p>
                          </div>
                          <div className="mt-6 grid grid-cols-2 gap-4">
                            <button
                              onClick={() => {
                                setShowARModal(false);
                                setProductPosition({ x: 0, y: 0 });
                              }}
                              className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#D26C44] focus:ring-offset-2"
                            >
                              Close
                            </button>
                            <button
                              onClick={() => setProductPosition({ x: 0, y: 0 })}
                              className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#D26C44] focus:ring-offset-2"
                            >
                              Reset Position
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Designer Consultation Modal */}
      <AnimatePresence>
        {showDesignerModal && (
          <div className="fixed inset-0 z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <motion.div
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            ></motion.div>

            <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
              <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                <motion.div
                  className="relative transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-2xl"
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                >
                  <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                    <div className="sm:flex sm:items-start">
                      <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-semibold leading-6 text-gray-900" id="modal-title">
                            Consult With a Designer
                          </h3>
                          <button
                            type="button"
                            className="rounded-md bg-white text-gray-400 hover:text-[#D26C44] focus:outline-none"
                            onClick={() => setShowDesignerModal(false)}
                          >
                            <span className="sr-only">Close</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-4">
                          <p className="text-sm text-gray-500">
                            Book a video consultation with one of our expert interior designers to get personalized recommendations.
                          </p>
                          <div className="mt-6 space-y-4">
                            {designers.map(designer => (
                              <div key={designer.id} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                                <img 
                                  src={designer.image} 
                                  alt={designer.name} 
                                  className="w-12 h-12 rounded-full object-cover mr-4"
                                />
                                <div className="flex-1">
                                  <h4 className="text-sm font-medium text-gray-900">{designer.name}</h4>
                                  <p className="text-xs text-gray-500">{designer.specialty}</p>
                                  <div className="flex items-center mt-1">
                                    {[0, 1, 2, 3, 4].map(star => (
                                      <FiStar
                                        key={star}
                                        className={`h-3 w-3 ${star < Math.floor(designer.rating) ? 'text-amber-400' : 'text-gray-300'}`}
                                        fill={star < Math.floor(designer.rating) ? 'currentColor' : 'none'}
                                      />
                                    ))}
                                    <span className="ml-1 text-xs text-gray-500">{designer.rating} ({designer.experience} experience)</span>
                                  </div>
                                </div>
                                <button className="ml-4 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-[#D26C44] hover:bg-[#c45a34] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D26C44]">
                                  Book
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                    <button
                      type="button"
                      className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                      onClick={() => setShowDesignerModal(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductGrid;