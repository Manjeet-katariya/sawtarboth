import { useState } from 'react';
import { FiChevronLeft, FiChevronDown, FiChevronUp, FiFilter } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Filters = ({
  priceRange,
  setPriceRange,
  selectedCategories,
  setSelectedCategories,
  selectedColors,
  setSelectedColors,
  selectedStyles,
  setSelectedStyles,
  selectedMaterials,
  setSelectedMaterials,
  mobileFiltersOpen,
  setMobileFiltersOpen,
  showFilters,
  setShowFilters,
  openDropdown,
  setOpenDropdown,
  toggleFilter,
  toggleDropdown,
  resetFilters
}) => {
  const categories = [
    { id: 'furniture', name: 'Furniture', icon: '🪑' },
    { id: 'lighting', name: 'Lighting', icon: '💡' },
    { id: 'textiles', name: 'Textiles', icon: '🧶' },
    { id: 'decor', name: 'Decor', icon: '🖼️' },
    { id: 'kitchen', name: 'Kitchen', icon: '🍴' },
    { id: 'bath', name: 'Bath', icon: '🚿' },
    { id: 'outdoor', name: 'Outdoor', icon: '🌿' },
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

  const colors = [
    { id: 'white', name: 'White', class: 'bg-white border-2 border-gray-200', hex: '#FFFFFF' },
    { id: 'black', name: 'Black', class: 'bg-gray-900', hex: '#111827' },
    { id: 'gray', name: 'Gray', class: 'bg-gray-500', hex: '#6B7280' },
    { id: 'beige', name: 'Beige', class: 'bg-amber-100', hex: '#FEF3C7' },
    { id: 'brown', name: 'Brown', class: 'bg-amber-800', hex: '#92400E' },
    { id: 'blue', name: 'Blue', class: 'bg-blue-500', hex: '#3B82F6' },
    { id: 'green', name: 'Green', class: 'bg-green-500', hex: '#10B981' },
  ];

  return (
    <>
      {/* Filters sidebar */}
      <div className={`${showFilters ? 'lg:block' : 'hidden'}`}>
        <div className="sticky top-24 space-y-6 bg-gray-50 p-6 rounded-lg shadow-sm">
          {/* Banner */}
        

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
            <button
              onClick={() => setShowFilters(false)}
              className="lg:block hidden text-sm text-indigo-600 hover:text-indigo-800"
            >
              Hide Filters
            </button>
          </div>

          <div className="border-b border-gray-200 pb-6">
            <button 
              onClick={() => toggleDropdown('categories')}
              className="flex justify-between items-center w-full py-2 text-left"
            >
              <h3 className="text-lg font-medium text-gray-900">Categories</h3>
              {openDropdown.categories ? (
                <FiChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <FiChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>
            {openDropdown.categories && (
              <div className="pt-4">
                <div className="space-y-2">
                  {categories.map(category => (
                    <div key={category.id} className="flex items-center">
                      <input
                        id={`category-${category.id}`}
                        type="checkbox"
                        checked={selectedCategories.includes(category.id)}
                        onChange={() => toggleFilter('category', category.id)}
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor={`category-${category.id}`} className="ml-3 text-sm text-gray-600">
                        {category.icon} {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-gray-200 pb-6">
            <button 
              onClick={() => toggleDropdown('price')}
              className="flex justify-between items-center w-full py-2 text-left"
            >
              <h3 className="text-lg font-medium text-gray-900">Price Range</h3>
              {openDropdown.price ? (
                <FiChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <FiChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>
            {openDropdown.price && (
              <div className="pt-4">
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-700">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="min-price" className="block text-sm font-medium text-gray-700 mb-1">Min</label>
                      <input
                        type="range"
                        id="min-price"
                        min="0"
                        max="5000"
                        step="100"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="max-price" className="block text-sm font-medium text-gray-700 mb-1">Max</label>
                      <input
                        type="range"
                        id="max-price"
                        min="0"
                        max="5000"
                        step="100"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-gray-200 pb-6">
            <button 
              onClick={() => toggleDropdown('colors')}
              className="flex justify-between items-center w-full py-2 text-left"
            >
              <h3 className="text-lg font-medium text-gray-900">Colors</h3>
              {openDropdown.colors ? (
                <FiChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <FiChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>
            {openDropdown.colors && (
              <div className="pt-4">
                <div className="flex flex-wrap gap-2">
                  {colors.map(color => (
                    <div key={color.id} className="relative">
                      <input
                        id={`color-${color.id}`}
                        type="checkbox"
                        checked={selectedColors.includes(color.id)}
                        onChange={() => toggleFilter('color', color.id)}
                        className="sr-only"
                      />
                      <label
                        htmlFor={`color-${color.id}`}
                        className={`block w-8 h-8 rounded-full ${color.class} cursor-pointer flex items-center justify-center ${selectedColors.includes(color.id) ? 'ring-2 ring-offset-2 ring-indigo-600' : ''}`}
                        title={color.name}
                      >
                        {selectedColors.includes(color.id) && (
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-gray-200 pb-6">
            <button 
              onClick={() => toggleDropdown('styles')}
              className="flex justify-between items-center w-full py-2 text-left"
            >
              <h3 className="text-lg font-medium text-gray-900">Interior Styles</h3>
              {openDropdown.styles ? (
                <FiChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <FiChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>
            {openDropdown.styles && (
              <div className="pt-4">
                <div className="space-y-2">
                  {interiorStyles.map(style => (
                    <div key={style.id} className="flex items-center">
                      <input
                        id={`style-${style.id}`}
                        type="checkbox"
                        checked={selectedStyles.includes(style.id)}
                        onChange={() => toggleFilter('style', style.id)}
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor={`style-${style.id}`} className="ml-3 text-sm text-gray-600">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.color}`}>
                          {style.name}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-b border-gray-200 pb-6">
            <button 
              onClick={() => toggleDropdown('materials')}
              className="flex justify-between items-center w-full py-2 text-left"
            >
              <h3 className="text-lg font-medium text-gray-900">Materials</h3>
              {openDropdown.materials ? (
                <FiChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <FiChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>
            {openDropdown.materials && (
              <div className="pt-4">
                <div className="space-y-2">
                  {materials.map(material => (
                    <div key={material.id} className="flex items-center">
                      <input
                        id={`material-${material.id}`}
                        type="checkbox"
                        checked={selectedMaterials.includes(material.id)}
                        onChange={() => toggleFilter('material', material.id)}
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor={`material-${material.id}`} className="ml-3 text-sm text-gray-600">
                        {material.icon} {material.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={resetFilters}
            className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Clear all filters
          </button>
        </div>
      </div>

      {/* Show Filters button when hidden */}
      {!showFilters && (
        <div className="lg:block hidden">
          <button
            onClick={() => setShowFilters(true)}
            className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Show Filters
          </button>
        </div>
      )}

      {/* Mobile filter dialog */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div 
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div 
              className="fixed inset-0 bg-black bg-opacity-50" 
              onClick={() => setMobileFiltersOpen(false)} 
            />
            <motion.div 
              className="fixed inset-y-0 left-0 z-40 w-full max-w-xs overflow-y-auto bg-white shadow-xl"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between px-4 py-4 border-b">
                <h2 className="text-lg font-medium text-gray-900">Filters</h2>
                <button
                  type="button"
                  className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  <FiChevronLeft className="h-6 w-6" />
                </button>
              </div>

              <div className="p-4 space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <div key={category.id} className="flex items-center">
                        <input
                          id={`mobile-category-${category.id}`}
                          type="checkbox"
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => toggleFilter('category', category.id)}
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor={`mobile-category-${category.id}`} className="ml-3 text-gray-600">
                          {category.icon} {category.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-gray-700">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="min-price" className="block text-sm font-medium text-gray-700 mb-1">Min</label>
                        <input
                          type="range"
                          id="min-price"
                          min="0"
                          max="5000"
                          step="100"
                          value={priceRange[0]}
                          onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>
                      <div>
                        <label htmlFor="max-price" className="block text-sm font-medium text-gray-700 mb-1">Max</label>
                        <input
                          type="range"
                          id="max-price"
                          min="0"
                          max="5000"
                          step="100"
                          value={priceRange[1]}
                          onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Colors</h3>
                  <div className="flex flex-wrap gap-2">
                    {colors.map(color => (
                      <div key={color.id} className="relative">
                        <input
                          id={`mobile-color-${color.id}`}
                          type="checkbox"
                          checked={selectedColors.includes(color.id)}
                          onChange={() => toggleFilter('color', color.id)}
                          className="sr-only"
                        />
                        <label
                          htmlFor={`mobile-color-${color.id}`}
                          className={`block w-8 h-8 rounded-full ${color.class} cursor-pointer flex items-center justify-center ${selectedColors.includes(color.id) ? 'ring-2 ring-offset-2 ring-indigo-600' : ''}`}
                          title={color.name}
                        >
                          {selectedColors.includes(color.id) && (
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Interior Styles</h3>
                  <div className="space-y-2">
                    {interiorStyles.map(style => (
                      <div key={style.id} className="flex items-center">
                        <input
                          id={`mobile-style-${style.id}`}
                          type="checkbox"
                          checked={selectedStyles.includes(style.id)}
                          onChange={() => toggleFilter('style', style.id)}
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor={`mobile-style-${style.id}`} className="ml-3 text-gray-600">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.color}`}>
                            {style.name}
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Materials</h3>
                  <div className="space-y-2">
                    {materials.map(material => (
                      <div key={material.id} className="flex items-center">
                        <input
                          id={`mobile-material-${material.id}`}
                          type="checkbox"
                          checked={selectedMaterials.includes(material.id)}
                          onChange={() => toggleFilter('material', material.id)}
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <label htmlFor={`mobile-material-${material.id}`} className="ml-3 text-gray-600">
                          {material.icon} {material.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={resetFilters}
                    className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Filters;