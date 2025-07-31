import { useState } from 'react';
import { FiChevronLeft } from 'react-icons/fi';
import Filters from './Filters';
import ProductGrid from './ProductGrid';
import productImage from '../../assets/img/ecommerce/product.png';
import bannerImage from '../../assets/img/ecommercebanner.png'; // Placeholder for banner image

const ProductFilterPage = () => {
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [sortOption, setSortOption] = useState('most-popular');
  const [openDropdown, setOpenDropdown] = useState({
    categories: true,
    price: true,
    colors: true,
    styles: true,
    materials: true,
    sort: false
  });
  const [showARModal, setShowARModal] = useState(false);
  const [showDesignerModal, setShowDesignerModal] = useState(false);
  const [showPriceComparison, setShowPriceComparison] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Elysian Sofa',
      category: 'furniture',
      style: 'modern',
      material: 'fabric',
      price: 2899.99,
      rating: 4.8,
      reviewCount: 342,
      colors: ['gray', 'beige', 'black'],
      image: productImage,
      arModel: true,
      dimensions: '84"W x 38"D x 32"H',
      designerNote: 'Featured in Architectural Digest 2023',
      isNew: true,
      isBestSeller: true
    },
    {
      id: 2,
      name: 'Industrial Coffee Table',
      category: 'furniture',
      style: 'industrial',
      material: 'metal',
      price: 1249.99,
      rating: 4.6,
      reviewCount: 215,
      colors: ['black', 'brown'],
      image: productImage,
      arModel: true,
      dimensions: '48"W x 24"D x 18"H',
      isBestSeller: true
    },
    {
      id: 3,
      name: 'Nordic Dining Chair',
      category: 'furniture',
      style: 'scandinavian',
      material: 'wood',
      price: 599.99,
      rating: 4.7,
      reviewCount: 189,
      colors: ['white', 'beige'],
      image: productImage,
      arModel: false,
      dimensions: '22"W x 20"D x 32"H',
      isNew: true
    },
    {
      id: 4,
      name: 'Ceramic Table Lamp',
      category: 'lighting',
      style: 'minimalist',
      material: 'ceramic',
      price: 349.99,
      rating: 4.5,
      reviewCount: 132,
      colors: ['white', 'gray'],
      image: productImage,
      arModel: true,
      dimensions: '12"W x 12"D x 24"H'
    },
    {
      id: 5,
      name: 'Bohemian Throw Pillow',
      category: 'textiles',
      style: 'bohemian',
      material: 'fabric',
      price: 89.99,
      rating: 4.3,
      reviewCount: 98,
      colors: ['blue', 'green', 'brown'],
      image: productImage,
      arModel: false,
      dimensions: '20" x 20"'
    },
    {
      id: 6,
      name: 'Mid-Century Credenza',
      category: 'furniture',
      style: 'mid-century',
      material: 'wood',
      price: 2199.99,
      rating: 4.9,
      reviewCount: 276,
      colors: ['brown', 'black'],
      image: productImage,
      arModel: true,
      dimensions: '72"W x 20"D x 30"H',
      designerNote: 'Handcrafted walnut with brass accents',
      isBestSeller: true
    },
    {
      id: 7,
      name: 'Modern Pendant Light',
      category: 'lighting',
      style: 'modern',
      material: 'metal',
      price: 799.99,
      rating: 4.4,
      reviewCount: 156,
      colors: ['black', 'white'],
      image: productImage,
      arModel: true,
      dimensions: '14" diameter'
    },
    {
      id: 8,
      name: 'Traditional Persian Rug',
      category: 'textiles',
      style: 'traditional',
      material: 'fabric',
      price: 1899.99,
      rating: 4.2,
      reviewCount: 87,
      colors: ['blue', 'beige', 'brown'],
      image: productImage,
      arModel: true,
      dimensions: '8\' x 10\'',
      isNew: true
    },
  ];

  const toggleFilter = (filterType, id) => {
    const setters = {
      category: setSelectedCategories,
      color: setSelectedColors,
      style: setSelectedStyles,
      material: setSelectedMaterials
    };
    
    setters[filterType](prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const toggleDropdown = (dropdown) => {
    setOpenDropdown(prev => ({ ...prev, [dropdown]: !prev[dropdown] }));
  };

  const filteredProducts = products.filter(product => {
    return (
      (selectedCategories.length === 0 || selectedCategories.includes(product.category)) &&
      (selectedColors.length === 0 || selectedColors.some(color => product.colors.includes(color))) &&
      (selectedStyles.length === 0 || selectedStyles.includes(product.style)) &&
      (selectedMaterials.length === 0 || selectedMaterials.includes(product.material)) &&
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {
      case 'price-low-high': return a.price - b.price;
      case 'price-high-low': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return (b.isNew || false) - (a.isNew || false);
      default: return b.reviewCount - a.reviewCount;
    }
  });

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedStyles([]);
    setSelectedMaterials([]);
    setPriceRange([0, 5000]);
  };

  return (
    <div className="bg-white min-h-screen font-serif">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
       
  <div className="mb-6 mt-2">
            <div className="relative bg-indigo-100 rounded-lg overflow-hidden">
              <img src={bannerImage} alt="Filter Banner" className="w-full h-50 object-cover opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-3xl font-semibold text-gray-900">Discover Your Perfect Style</h3>
                  <p className="text-sm text-gray-700">Use our filters to find the ideal pieces for your home</p>
                </div>
              </div>
            </div>
          </div>

        <section className="pb-24 pt-6">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
            <Filters
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedColors={selectedColors}
              setSelectedColors={setSelectedColors}
              selectedStyles={selectedStyles}
              setSelectedStyles={setSelectedStyles}
              selectedMaterials={selectedMaterials}
              setSelectedMaterials={setSelectedMaterials}
              mobileFiltersOpen={mobileFiltersOpen}
              setMobileFiltersOpen={setMobileFiltersOpen}
              showFilters={showFilters}
              setShowFilters={setShowFilters}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              toggleFilter={toggleFilter}
              toggleDropdown={toggleDropdown}
              resetFilters={resetFilters}
            />
            <ProductGrid
              sortedProducts={sortedProducts}
              showFilters={showFilters}
              setShowDesignerModal={setShowDesignerModal}
              showDesignerModal={showDesignerModal}
              showARModal={showARModal}
              setShowARModal={setShowARModal}
              showPriceComparison={showPriceComparison}
              setShowPriceComparison={setShowPriceComparison}
              selectedProduct={selectedProduct}
              setSelectedProduct={setSelectedProduct}
              hoveredProduct={hoveredProduct}
              setHoveredProduct={setHoveredProduct}
              sortOption={sortOption}
              setSortOption={setSortOption}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProductFilterPage;