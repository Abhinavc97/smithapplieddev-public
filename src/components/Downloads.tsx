'use client';
import React, { useState } from 'react';
import Image from 'next/image';

const documentsData = [
  {
    id: 1,
    title: "Product note - LV Titanium, 07-2025",
    summary: "Summary: Product note - LV Titanium, 06-2025",
    type: "Leaflet",
    language: "English",
    date: "2025-07-11",
    fileSize: "0.65 MB",
    thumbnail: "/images/abb/Product Note_LV Titanium_Variable Speed Motor_07-2025.pdf.jpg",
    downloadUrl: "/downloads/Product Note_LV Titanium_Variable Speed Motor_07-2025",
    category: "Product Notes"
  },
  {
    id: 2,
    title: "Technical Specification - LV Titanium Motors",
    summary: "Complete technical specifications for LV Titanium Variable Speed Motors",
    type: "Technical Specification",
    language: "English", 
    date: "2025-06-15",
    fileSize: "1.2 MB",
    thumbnail: "/images/abb/Product Note_LV Titanium_Variable Speed Motor_07-2025.pdf.jpg",
    downloadUrl: "/downloads/Product Note_LV Titanium_Variable Speed Motor_07-2025",
    category: "Technical Documents"
  },
  {
    id: 3,
    title: "Installation Guide - LV Titanium Series",
    summary: "Step-by-step installation and commissioning guide",
    type: "Installation Guide",
    language: "English",
    date: "2025-05-20",
    fileSize: "2.1 MB", 
    thumbnail: "/images/abb/Product Note_LV Titanium_Variable Speed Motor_07-2025.pdf.jpg",
    downloadUrl: "/downloads/Product Note_LV Titanium_Variable Speed Motor_07-2025.pdf",
    category: "Installation Guides"
  },
  {
    id: 4,
    title: "Safety Instructions - Variable Speed Motors",
    summary: "Important safety guidelines and precautions",
    type: "Safety Document",
    language: "English",
    date: "2025-04-10",
    fileSize: "0.8 MB",
    thumbnail: "/images/abb/Product Note_LV Titanium_Variable Speed Motor_07-2025.pdf.jpg", 
    downloadUrl: "/downloads/Product Note_LV Titanium_Variable Speed Motor_07-2025.pdf",
    category: "Safety Documents"
  }
];

const Downloads = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [imageErrors, setImageErrors] = useState<{[key: number]: boolean}>({});

  // Handle image load errors
  const handleImageError = (docId: number) => {
    setImageErrors(prev => ({...prev, [docId]: true}));
  };

  // Get unique document types for filters
  const documentTypes = ['all', ...new Set(documentsData.map(doc => doc.type))];

  // Filter documents based on selected filter and search
  const filteredDocuments = documentsData.filter(doc => {
    const matchesFilter = selectedFilter === 'all' || doc.type === selectedFilter;
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Get count for each filter
  const getFilterCount = (filterType: string) => {
    if (filterType === 'all') return documentsData.length;
    return documentsData.filter(doc => doc.type === filterType).length;
  };

  const handleDownload = (downloadUrl: string, fileName: string) => {
    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full bg-white py-10">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Section Header */}
        <div className="mb-3">
          <div className="w-16 h-2 bg-brand-blue-400 mb-6"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
            Downloads
          </h2>
          <h3 className="text-3xl font-semibold text-gray-800 mb-2">
            Downloads for Variable Speed Motor
          </h3>
        </div>

        {/* Downloads Interface */}
        <div className="bg-white overflow-hidden">
          {/* Header Bar */}
          <div className="bg-white border border-gray-300 px-6 py-4 flex justify-between items-center leading-loose mb-1.5">
            <div className="flex items-center space-x-4 font-light">
              <span className="text-gray-700">Available documents:</span>
              {searchTerm && (
                <span className="text-sm text-gray-500">
                  Showing {filteredDocuments.length} results for {`"${searchTerm}"`}
                </span>
              )}
            </div>
            <button 
              onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
              className="text-gray-600 hover:text-gray-800 text-sm font-light leading-loose flex items-center space-x-1"
            >
              <span>Advanced search</span>
              <svg 
                className={`w-4 h-4 transition-transform ${showAdvancedSearch ? 'rotate-90' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Advanced Search Panel */}
          {showAdvancedSearch && (
            <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
              <div className="flex space-x-4">
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
                <button className="px-6 py-2 bg-gray-600 text-white hover:bg-gray-700">
                  Search
                </button>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="px-6 py-2 bg-gray-300 text-gray-700 hover:bg-gray-400"
                >
                  Clear
                </button>
              </div>
            </div> 
          )}

          <div className="flex">
            {/* Left Sidebar - Filters */}
            <div className="w-64 bg-white border border-gray-300 mr-1.5 font-light">
              <div>
                {documentTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedFilter(type)}
                    className={`w-full text-left px-3 py-2 text-md transition-colors ${
                      selectedFilter === type
                        ? 'bg-gray-200 text-gray-800'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <div className="flex items-center">
                        <span>
                          {type === 'all' ? <strong>Show all</strong> : type}
                        </span>
                        <span className="text-gray-500 ml-1">
                          ({getFilterCount(type)})
                        </span>
                      </div>
                      {selectedFilter === type && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 inset-6 bg-white border border-gray-300">
              {filteredDocuments.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No documents found matching your criteria.
                </div>
              ) : (
                <div>
                  {filteredDocuments.map((doc) => (
                    <div key={doc.id} className="bg-white border-b border-gray-200 p-1 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-4">
                        {/* PDF Thumbnail */}
                        <div className="ml-2 flex-shrink-0">
                          <div className="w-16 h-20 bg-gray-200 border border-gray-300 flex items-center justify-center overflow-hidden">
                            {!imageErrors[doc.id] ? (
                              <Image
                                src={doc.thumbnail}
                                alt={doc.title}
                                width={64}
                                height={80}
                                className="w-full h-full object-cover"
                                onError={() => handleImageError(doc.id)}
                              />
                            ) : (
                              <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8.267 14.68c-.184 0-.308.018-.372.036v1.178c.076.018.171.023.302.023.479 0 .774-.242.774-.651 0-.366-.254-.586-.704-.586zm3.487.012c-.2 0-.33.018-.407.036v2.61c.077.018.201.018.313.018.817.006 1.349-.444 1.349-1.396.006-.83-.479-1.268-1.255-1.268z"/>
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
                                <path d="M14 2v6h6"/>
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Document Info */}
                        <div className="flex-1">
                          <h4 className="text-md font-semibold text-gray-900">
                            {doc.title}
                          </h4>
                          <p className="text-gray-900 font-light text-md">
                            {doc.summary}
                          </p>
                          <div className="flex items-center text-md font-light text-gray-900">
                            <span>{doc.type}</span>
                            <span>-</span>
                            <span>{doc.language}</span>
                            <span>-</span>
                            <span>{doc.date}</span>
                            <span>-</span>
                            <span>{doc.fileSize}</span>
                          </div>
                        </div>

                        {/* Download Button */}
                        <div className="flex-shrink-0 mr-4">
                          <button
                            onClick={() => handleDownload(doc.downloadUrl, doc.title)}
                            className="flex items-baseline  text-gray-600 hover:text-gray-800 transition-colors"
                            title="Download PDF"
                          >
                            <span>
                                <Image
                                src="/images/abb/download.png"
                                alt="download"
                                width={10}
                                height={10}
                                className="object-cover"
                                />
                            </span>
                            <span className="font-light mt-6 mr-4">PDF</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Login Notice */}
        <div className="mt-6 text-sm text-gray-600">
          You are not logged in. <button className="text-gray-800 hover:text-gray-900">Login</button>
        </div>
      </div>
    </div>
  );
};

export default Downloads;