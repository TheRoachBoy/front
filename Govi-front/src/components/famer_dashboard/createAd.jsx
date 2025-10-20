import React, { useState } from 'react';
import { Upload, Camera } from 'lucide-react';

const CreateAd = () => {
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    pricePerUnit: '',
    availableQuantity: '',
    unitType: 'Kilogram (kg)',
    productDescription: '',
    productImages: []
  });

  const [adOptions, setAdOptions] = useState({
    featuredAd: false,
    premiumListing: false
  });

  const [dragActive, setDragActive] = useState(false);

  const categories = [
    'Select category',
    'Vegetables',
    'Fruits',
    'Grains',
    'Dairy Products',
    'Meat & Poultry',
    'Herbs & Spices'
  ];

  const unitTypes = [
    'Kilogram (kg)',
    'Gram (g)',
    'Pound (lb)',
    'Piece',
    'Dozen',
    'Liter (L)'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdOptionChange = (option) => {
    setAdOptions((prev) => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleFileUpload = (files) => {
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter((file) => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      const maxSize = 5 * 1024 * 1024;
      return validTypes.includes(file.type) && file.size <= maxSize;
    });

    if (validFiles.length !== fileArray.length) {
      alert('Some files were not uploaded. Files must be JPG, PNG, or WebP format under 5MB.');
    }

    setFormData((prev) => ({
      ...prev,
      productImages: [...prev.productImages, ...validFiles]
    }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleFileInputClick = () => {
    document.getElementById('file-upload').click();
  };

  const calculateTotalCost = () => {
    let total = 0;
    if (adOptions.featuredAd) total += 100;
    if (adOptions.premiumListing) total += 50;
    return total;
  };

  const handlePublishAd = (e) => {
    e.preventDefault();

    if (
      !formData.productName ||
      !formData.category ||
      formData.category === 'Select category' ||
      !formData.pricePerUnit ||
      !formData.availableQuantity
    ) {
      alert('Please fill all required fields');
      return;
    }

    const adData = {
      ...formData,
      ...adOptions,
      totalCost: calculateTotalCost(),
      createdAt: new Date().toISOString()
    };

    console.log('Ad submitted:', adData);
    alert('Ad published successfully!');
    handleClearForm();
  };

  const handleSaveAsDraft = () => {
    const draftData = {
      ...formData,
      ...adOptions,
      savedAt: new Date().toISOString()
    };

    console.log('Ad saved as draft:', draftData);
    alert('Ad saved as draft!');
  };

  const handleClearForm = () => {
    setFormData({
      productName: '',
      category: '',
      pricePerUnit: '',
      availableQuantity: '',
      unitType: 'Kilogram (kg)',
      productDescription: '',
      productImages: []
    });
    setAdOptions({
      featuredAd: false,
      premiumListing: false
    });
  };

  return (
    <div className="px-4 sm:px-6 md:px-12 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">
        Create New Advertisement
      </h1>

      <form onSubmit={handlePublishAd} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        {/* Form Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Product Name *</label>
            <input
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleInputChange}
              placeholder="e.g., Fresh Organic Tomatoes"
              className="w-full px-4 py-3 border rounded-lg bg-gray-50 border-gray-200 focus:ring-green-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg bg-gray-50 border-gray-200 focus:ring-green-500 focus:outline-none"
            >
              {categories.map((cat, idx) => (
                <option key={idx} value={cat} disabled={cat === 'Select category'}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price & Quantity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Price per Unit (Rs.) *</label>
            <input
              type="number"
              name="pricePerUnit"
              value={formData.pricePerUnit}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg bg-gray-50 border-gray-200 focus:ring-green-500 focus:outline-none"
              min="0"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Available Quantity *</label>
            <input
              type="number"
              name="availableQuantity"
              value={formData.availableQuantity}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg bg-gray-50 border-gray-200 focus:ring-green-500 focus:outline-none"
              min="0"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Unit Type</label>
            <select
              name="unitType"
              value={formData.unitType}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border rounded-lg bg-gray-50 border-gray-200 focus:ring-green-500 focus:outline-none"
            >
              {unitTypes.map((unit, idx) => (
                <option key={idx} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <label className="block mb-2 text-sm font-medium text-gray-700">Product Description</label>
          <textarea
            name="productDescription"
            value={formData.productDescription}
            onChange={handleInputChange}
            rows="4"
            className="w-full px-4 py-3 border rounded-lg bg-gray-50 border-gray-200 focus:ring-green-500 focus:outline-none resize-none"
          ></textarea>
        </div>

        {/* File Upload */}
        <div className="mb-8">
          <label className="block mb-2 text-sm font-medium text-gray-700">Product Images</label>
          <div
            className={`border-2 border-dashed p-6 sm:p-12 rounded-xl text-center ${
              dragActive ? 'bg-green-50 border-green-400' : 'bg-gray-50 border-gray-300'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full flex justify-center items-center">
                <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">
                Upload JPG, PNG or WebP files under 5MB each.
              </p>
              <button
                type="button"
                onClick={handleFileInputClick}
                className="text-sm bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100"
              >
                <Upload className="w-4 h-4 inline mr-2" />
                Choose Files
              </button>
              <input
                id="file-upload"
                type="file"
                multiple
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
            </div>
          </div>

          {/* Preview Uploaded Images */}
          {formData.productImages.length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {formData.productImages.map((file, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Product ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Advertisement Options */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Advertisement Options</h3>
          <label className="flex items-center justify-between mb-3 text-sm">
            <span>Featured Ad (+Rs. 100)</span>
            <input
              type="checkbox"
              checked={adOptions.featuredAd}
              onChange={() => handleAdOptionChange('featuredAd')}
            />
          </label>
          <label className="flex items-center justify-between text-sm">
            <span>Premium Listing (+Rs. 50)</span>
            <input
              type="checkbox"
              checked={adOptions.premiumListing}
              onChange={() => handleAdOptionChange('premiumListing')}
            />
          </label>
          {calculateTotalCost() > 0 && (
            <p className="mt-4 text-green-700 font-medium text-sm">
              Total Additional Cost: Rs. {calculateTotalCost()}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
          >
            Publish Advertisement
          </button>
          <button
            type="button"
            onClick={handleSaveAsDraft}
            className="border border-gray-300 px-6 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={handleClearForm}
            className="border border-gray-300 px-6 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            Clear Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateAd;
