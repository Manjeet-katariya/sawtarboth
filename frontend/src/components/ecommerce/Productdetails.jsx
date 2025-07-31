import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaShareAlt, FaHeart, FaShoppingCart, FaExternalLinkAlt, FaStar, FaPlus, FaMinus, FaCube } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiInfo, 
  FiArrowDown, 
  FiArrowUp, 
  FiShoppingBag, 
  FiAlertCircle 
} from 'react-icons/fi';
const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [expandedSection, setExpandedSection] = useState(null);
  const [showARModal, setShowARModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sample product data (replace with API call)
  const product = {
    id: parseInt(id) || 1,
    name: 'Toulouse 48Inches Desk with Drawer',
    images: [
      {
        src: 'https://storage.googleapis.com/a1aa/image/1e4d62a0-df65-45ee-6a86-35733b3760c5.jpg',
        alt: 'Wooden desk with drawer and beige chair with grey throw in a room with window and curtains, a pink bag on floor',
      },
      {
        src: 'https://storage.googleapis.com/a1aa/image/1d2125d8-97cb-4d15-9464-8dab620f5385.jpg',
        alt: 'Close-up image of wooden desk drawer',
      },
      {
        src: 'https://storage.googleapis.com/a1aa/image/8a923463-e699-4179-65c1-092e48846df5.jpg',
        alt: 'Full wooden desk with drawer',
      },
      {
        src: 'https://storage.googleapis.com/a1aa/image/774bcb43-7046-4fd5-9dc6-1cc2fa91c37c.jpg',
        alt: 'Wooden desk with beige chair and open book on desk',
      },
      {
        src: 'https://storage.googleapis.com/a1aa/image/4f57ef09-51d8-4088-7712-20c092179a67.jpg',
        alt: 'Room with wooden desk, beige chair, and wall art',
      },
      {
        src: 'https://storage.googleapis.com/a1aa/image/6b36573d-7089-4bad-12c6-8bc58690dca4.jpg',
        alt: 'Side view of wooden desk with drawer',
      },
    ],
    price: 80000,
    description:
      'The Toulouse 48Inches Desk with Drawer combines modern elegance with practical functionality. Crafted with premium wood and a sturdy frame, this desk is perfect for contemporary workspaces. Its sleek design and neutral tones make it a versatile addition to any office or home.',
    dimensions: '48"W x 24"D x 30"H',
    colors: ['brown', 'beige'],
    material: 'wood',
    style: 'modern',
    rating: 4.5,
    reviewCount: 128,
    rentAvailable: true,
    designerNote: 'Ideal for minimalist and modern workspaces',
  };

  // Sample similar products (replace with actual data)
  const similarProducts = [
    {
      id: 2,
      name: 'Luna Sectional Desk',
      image: 'https://storage.googleapis.com/a1aa/image/8a923463-e699-4179-65c1-092e48846df5.jpg',
      price: 85000,
      rating: 4.7,
      reviewCount: 89,
      style: 'modern',
      material: 'wood',
      rentAvailable: false,
    },
    {
      id: 3,
      name: 'Orion Compact Desk',
      image: 'https://storage.googleapis.com/a1aa/image/774bcb43-7046-4fd5-9dc6-1cc2fa91c37c.jpg',
      price: 65000,
      rating: 4.3,
      reviewCount: 65,
      style: 'minimalist',
      material: 'metal',
      rentAvailable: true,
    },
    {
      id: 4,
      name: 'Nova Standing Desk',
      image: 'https://storage.googleapis.com/a1aa/image/4f57ef09-51d8-4088-7712-20c092179a67.jpg',
      price: 75000,
      rating: 4.6,
      reviewCount: 102,
      style: 'scandinavian',
      material: 'wood',
      rentAvailable: true,
    },
  ];

  // Sample price comparison data with product names
  const priceComparisons = {
    1: [
      {
        platform: 'Amazon',
        productName: product.name,
        price: 80000,
        link: '#',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
        image: product.images[0].src,
      },
      {
        platform: 'Wayfair',
        productName: product.name,
        price: 82000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Wayfair',
        image: product.images[1].src,
      },
      {
        platform: 'Overstock',
        productName: product.name,
        price: 81000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Overstock',
        image: product.images[2].src,
      },
    ],
    2: [
      {
        platform: 'Amazon',
        productName: similarProducts[0].name,
        price: 85000,
        link: '#',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
        image: similarProducts[0].image,
      },
      {
        platform: 'Wayfair',
        productName: similarProducts[0].name,
        price: 87000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Wayfair',
        image: similarProducts[0].image,
      },
      {
        platform: 'Overstock',
        productName: similarProducts[0].name,
        price: 86000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Overstock',
        image: similarProducts[0].image,
      },
    ],
    3: [
      {
        platform: 'Amazon',
        productName: similarProducts[1].name,
        price: 65000,
        link: '#',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
        image: similarProducts[1].image,
      },
      {
        platform: 'Wayfair',
        productName: similarProducts[1].name,
        price: 67000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Wayfair',
        image: similarProducts[1].image,
      },
      {
        platform: 'Overstock',
        productName: similarProducts[1].name,
        price: 66000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Overstock',
        image: similarProducts[1].image,
      },
    ],
    4: [
      {
        platform: 'Amazon',
        productName: similarProducts[2].name,
        price: 75000,
        link: '#',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
        image: similarProducts[2].image,
      },
      {
        platform: 'Wayfair',
        productName: similarProducts[2].name,
        price: 77000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Wayfair',
        image: similarProducts[2].image,
      },
      {
        platform: 'Overstock',
        productName: similarProducts[2].name,
        price: 76000,
        link: '#',
        logo: 'https://via.placeholder.com/50x20.png?text=Overstock',
        image: similarProducts[2].image,
      },
    ],
  };

  const colors = [
    { id: 'white', name: 'White', class: 'bg-white border-2 border-gray-200', hex: '#FFFFFF' },
    { id: 'brown', name: 'Brown', class: 'bg-amber-800', hex: '#92400E' },
    { id: 'beige', name: 'Beige', class: 'bg-amber-100', hex: '#FEF3C7' },
  ];

  const interiorStyles = [
    { id: 'modern', name: 'Modern', color: 'bg-blue-50 text-blue-900' },
    { id: 'minimalist', name: 'Minimalist', color: 'bg-gray-50 text-gray-900' },
    { id: 'scandinavian', name: 'Scandinavian', color: 'bg-indigo-50 text-indigo-900' },
  ];

  const materials = [
    { id: 'wood', name: 'Wood', icon: '🪵' },
    { id: 'metal', name: 'Metal', icon: '🔩' },
    { id: 'fabric', name: 'Fabric', icon: '🧵' },
  ];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleARView = (product) => {
    setSelectedProduct(product);
    setShowARModal(true);
    alert(`Opening AR view for ${product.name}`); // Replace with actual AR logic
  };

  // Function to determine price comparison status
  const getPriceStatus = (compPrice, sitePrice) => {
    if (compPrice < sitePrice) return { text: 'Lower', color: 'text-green-600' };
    if (compPrice > sitePrice) return { text: 'Higher', color: 'text-red-600' };
    return { text: 'Same', color: 'text-gray-600' };
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
      {/* Main Product Details */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Image Slider */}
        <div className="flex flex-col">
          <div className="relative w-full max-w-[600px] aspect-[4/3]">
            <img
              src={product.images[activeImageIndex].src}
              alt={product.images[activeImageIndex].alt}
              className="w-full h-full object-cover rounded-lg shadow-sm"
            />
            <button
              aria-label="Previous image"
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-white text-gray-900 p-2 rounded-full shadow-sm hover:bg-[#D26C44] hover:text-white transition-colors duration-200"
              onClick={handlePrevImage}
            >
              <FaChevronLeft className="h-4 w-4" />
            </button>
            <button
              aria-label="Next image"
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-white text-gray-900 p-2 rounded-full shadow-sm hover:bg-[#D26C44] hover:text-white transition-colors duration-200"
              onClick={handleNextImage}
            >
              <FaChevronRight className="h-4 w-4" />
            </button>
            {product.rentAvailable && (
              <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-800">
                Rent Available
              </span>
            )}
          </div>
          <div className="flex items-center justify-start gap-2 mt-4 overflow-x-auto">
            <button
              aria-label="Previous thumbnail"
              className="border border-gray-300 rounded p-1 hover:border-[#D26C44] transition-colors duration-200"
              onClick={handlePrevImage}
            >
              <FaChevronLeft className="h-4 w-4" />
            </button>
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image.src}
                alt={image.alt}
                className={`w-14 h-14 object-cover rounded border ${activeImageIndex === index ? 'border-[#D26C44]' : 'border-gray-300'} cursor-pointer hover:border-[#D26C44] transition-colors duration-200`}
                onClick={() => setActiveImageIndex(index)}
              />
            ))}
            <button
              aria-label="Next thumbnail"
              className="border border-gray-300 rounded p-1 hover:border-[#D26C44] transition-colors duration-200"
              onClick={handleNextImage}
            >
              <FaChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 max-w-md">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">{product.name}</h1>
          <div className="flex items-center justify-between mb-1">
            <p className="text-lg font-bold text-gray-900">
              MRP: <span className="font-normal">₹ {product.price.toLocaleString('en-IN')}</span>
            </p>
            <div className="flex items-center gap-4 text-gray-600 text-sm">
              <button
                aria-label="Share product"
                className="hover:text-[#D26C44] transition-colors duration-200"
                onClick={() => alert('Share functionality to be implemented')}
              >
                <FaShareAlt className="h-5 w-5" />
              </button>
              <button
                aria-label="Add to wishlist"
                className="text-red-600 hover:text-red-700 transition-colors duration-200"
                onClick={() => alert('Wishlist functionality to be implemented')}
              >
                <FaHeart className="h-5 w-5" />
              </button>
            </div>
          </div>
          <p className="text-xs font-bold text-gray-600 mb-4">Price inclusive of all taxes</p>
          <div className="flex items-center mb-2">
            {[0, 1, 2, 3, 4].map((rating) => (
              <FaStar
                key={rating}
                className={`h-4 w-4 ${product.rating > rating ? 'text-amber-400' : 'text-gray-600'}`}
                fill={product.rating > rating ? 'currentColor' : 'none'}
              />
            ))}
            <span className="ml-2 text-xs text-gray-500">({product.reviewCount} reviews)</span>
          </div>
          <p className="text-sm text-gray-600 mb-4">{product.description}</p>
          <label className="block text-xs font-bold text-gray-900 mb-1" htmlFor="quantity">
            QUANTITY
          </label>
          <div className="inline-flex border border-gray-300 text-sm mb-6 rounded">
            <button
              className="px-3 py-1 border-r border-gray-300 hover:bg-gray-100"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            >
              -
            </button>
            <input
              className="w-8 text-center border-r border-gray-300"
              id="quantity"
              type="text"
              value={quantity}
              readOnly
            />
            <button
              className="px-3 py-1 hover:bg-gray-100"
              onClick={() => setQuantity((prev) => prev + 1)}
            >
              +
            </button>
          </div>
          <button
            className="w-full bg-[#D26C44] text-white font-bold text-xs py-3 mb-3 rounded hover:bg-[#c45a34] transition-colors duration-200"
            onClick={() => alert(`Added ${quantity} ${product.name} to cart!`)}
          >
            <FaShoppingCart className="inline mr-2" />
            ADD TO CART
          </button>
          <button
            className="w-full border border-gray-300 text-xs text-[#D26C44] py-2 mb-6 rounded hover:bg-gray-50 transition-colors duration-200"
            onClick={() => alert('Design appointment booked!')}
          >
            Make a Free Design Appointment
          </button>
          <div className="bg-gray-100 p-3 mb-6 rounded">
            <label className="block font-semibold text-sm text-gray-900 mb-1" htmlFor="pincode">
              Check Pincode
            </label>
            <div className="flex gap-2">
              <input
                className="flex-1 text-xs p-2 border border-gray-300 rounded"
                id="pincode"
                placeholder="Enter your Pincode"
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
              />
              <button
                className="bg-gray-900 text-white text-xs px-4 py-2 font-semibold rounded hover:bg-gray-800"
                onClick={() => alert(`Checking delivery for pincode: ${pincode}`)}
              >
                Check
              </button>
            </div>
          </div>
          <div className="space-y-3 text-xs font-bold text-gray-900">
            <button
              className="flex items-center gap-2 w-full hover:text-[#D26C44]"
              onClick={() => toggleSection('overview')}
            >
              {expandedSection === 'overview' ? <FaMinus /> : <FaPlus />}
              OVERVIEW
            </button>
            <AnimatePresence>
              {expandedSection === 'overview' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="text-sm text-gray-600 pl-6"
                >
                  <p>{product.description}</p>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              className="flex items-center gap-2 w-full hover:text-[#D26C44]"
              onClick={() => toggleSection('details')}
            >
              {expandedSection === 'details' ? <FaMinus /> : <FaPlus />}
              DETAILS + DIMENSIONS
            </button>
            <AnimatePresence>
              {expandedSection === 'details' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="text-sm text-gray-600 pl-6"
                >
                  <p><strong>Dimensions:</strong> {product.dimensions}</p>
                  <p><strong>Material:</strong> {materials.find((m) => m.id === product.material)?.name}</p>
                  <p><strong>Style:</strong> {interiorStyles.find((s) => s.id === product.style)?.name}</p>
                  <p><strong>Colors:</strong> {product.colors.map((colorId) => colors.find((c) => c.id === colorId)?.name).join(', ')}</p>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              className="flex items-center gap-2 w-full hover:text-[#D26C44]"
              onClick={() => toggleSection('additional')}
            >
              {expandedSection === 'additional' ? <FaMinus /> : <FaPlus />}
              ADDITIONAL INFO
            </button>
            <AnimatePresence>
              {expandedSection === 'additional' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="text-sm text-gray-600 pl-6"
                >
                  <p>{product.designerNote}</p>
                  <p><strong>Rent Available:</strong> {product.rentAvailable ? 'Yes' : 'No'}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
{/* Price Comparison Section */}
<motion.div
  className="mt-12 bg-white rounded-xl shadow-lg p-6 border border-gray-100"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
>
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold text-gray-800">Price Comparison</h2>
    <div className="flex items-center text-sm text-gray-500">
      <FiInfo className="mr-1" />
      <span>Prices updated {new Date().toLocaleDateString()}</span>
    </div>
  </div>

  {/* Our Price Reference */}
  <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <div className="mr-3 p-2 bg-white rounded-full shadow-sm">
          <img src="/logo.png" alt="Our logo" className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-medium text-gray-900">Our Price</h3>
          <p className="text-xs text-gray-500">Direct from our store</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-xl font-bold text-blue-600">
          ₹{product.price.toLocaleString('en-IN')}
        </p>
        {product.discount > 0 && (
          <p className="text-xs text-green-600">
            {product.discount}% OFF
          </p>
        )}
      </div>
    </div>
  </div>

  {/* Competitor Prices */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    {priceComparisons[product.id]?.map((comp, index) => {
      const ourPrice = product.price;
      const competitorPrice = comp.price;
      const priceDifference = competitorPrice - ourPrice;
      const isCheaper = priceDifference < 0;
      const differencePercentage = Math.abs(Math.round((priceDifference / ourPrice) * 100));

      return (
        <motion.div
          key={index}
          className={`relative bg-white rounded-lg shadow-md p-4 border ${
            isCheaper ? 'border-green-200' : 'border-red-200'
          } hover:shadow-lg transition-all duration-200`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 * index }}
          whileHover={{ y: -3, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
        >
          {/* Platform Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <img src={comp.logo} alt={comp.platform} className="h-5" />
              <span className="font-medium text-gray-800">{comp.platform}</span>
            </div>
            {isCheaper ? (
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full flex items-center">
                <FiArrowDown className="mr-1" />
                Cheaper
              </span>
            ) : (
              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full flex items-center">
                <FiArrowUp className="mr-1" />
                Costlier
              </span>
            )}
          </div>

          {/* Product Image */}
          <div className="mb-3 relative">
            <img
              src={comp.image || product.images[0]}
              alt={comp.productName}
              className="w-full h-32 object-contain rounded-md bg-gray-50 p-2 border border-gray-200"
            />
            {comp.inStock === false && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-md">
                <span className="text-white font-medium text-sm">Out of Stock</span>
              </div>
            )}
          </div>

          {/* Product Name */}
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
            {comp.productName || product.name}
          </h3>

          {/* Price Comparison */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-500">Their Price:</span>
              <span className={`text-lg font-bold ${
                isCheaper ? 'text-green-600' : 'text-red-600'
              }`}>
                ₹{competitorPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500">Difference:</span>
              <span className={isCheaper ? 'text-green-600' : 'text-red-600'}>
                {isCheaper ? 'You save' : 'You pay'} ₹{Math.abs(priceDifference).toLocaleString('en-IN')} ({differencePercentage}%)
              </span>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <a
              href={comp.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full flex items-center justify-center py-2 px-4 rounded-md text-sm font-medium ${
                isCheaper
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-red-100 text-red-700 hover:bg-red-200'
              } transition-colors`}
            >
              {isCheaper ? (
                <>
                  <FiShoppingBag className="mr-2" />
                  Buy from {comp.platform}
                </>
              ) : (
                <>
                  <FiAlertCircle className="mr-2" />
                  Higher price
                </>
              )}
            </a>
          </div>

          {/* Best Value Badge */}
          {index === 0 && isCheaper && (
            <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
              BEST VALUE
            </div>
          )}
        </motion.div>
      );
    })}
  </div>

  {/* Disclaimer */}
  <div className="mt-6 text-xs text-gray-500">
    <p>
      * Prices are subject to change. We regularly check competitor prices but cannot guarantee 100% accuracy at all times.
    </p>
  </div>
</motion.div>

      {/* Similar Products Section */}
      <motion.div
        className="mt-8 bg-white rounded-xl shadow-md p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Similar Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {similarProducts.map((similarProduct) => (
            <motion.div
              key={similarProduct.id}
              className="group relative bg-white rounded-lg shadow-sm p-4 hover:shadow-lg transition-shadow duration-300"
              whileHover={{ scale: 1.03 }}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={similarProduct.image}
                  alt={similarProduct.name}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                {similarProduct.rentAvailable && (
                  <span className="absolute top-2 left-2 inline-flex items-center rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800">
                    Rent Available
                  </span>
                )}
                <motion.div
                  className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center transition-opacity duration-300 group-hover:opacity-100 opacity-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="flex flex-col gap-2">
                    <button
                      className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-[#D26C44] hover:text-white transition-colors duration-200"
                      onClick={() => navigate(`/sawtar/ecommerce/product/${similarProduct.id}`)}
                    >
                      View
                    </button>
                    <button
                      className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-[#D26C44] hover:text-white transition-colors duration-200"
                      onClick={() => handleARView(similarProduct)}
                    >
                      <FaCube className="inline mr-2" />
                      View in AR
                    </button>
                  </div>
                </motion.div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-medium text-gray-900">
                 
                      {similarProduct.name}
                  </h3>
                  <p className="text-sm font-medium text-gray-900">₹ {similarProduct.price.toLocaleString('en-IN')}</p>
                </div>
                <div className="mt-1 flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <FaStar
                      key={rating}
                      className={`h-4 w-4 ${similarProduct.rating > rating ? 'text-amber-400' : 'text-gray-300'}`}
                      fill={similarProduct.rating > rating ? 'currentColor' : 'none'}
                    />
                  ))}
                  <span className="ml-1 text-xs text-gray-500">({similarProduct.reviewCount})</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      interiorStyles.find((s) => s.id === similarProduct.style)?.color
                    }`}
                  >
                    {interiorStyles.find((s) => s.id === similarProduct.style)?.name}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {materials.find((m) => m.id === similarProduct.material)?.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AR Modal Placeholder (replace with actual AR implementation) */}
      {showARModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-lg font-semibold">AR View for {selectedProduct?.name}</h3>
            <p className="text-sm text-gray-600">AR view placeholder</p>
            <button
              className="mt-4 bg-[#D26C44] text-white px-4 py-2 rounded hover:bg-[#c45a34]"
              onClick={() => setShowARModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;