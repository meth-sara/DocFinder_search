
import React, { useState, useRef } from 'react';
import { Upload, Sparkles, ShieldCheck, MapPin, User, FileDigit, Loader2, CheckCircle } from 'lucide-react';

const ReportFound: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [formData, setFormData] = useState({
    idNumber: '',
    ownerName: '',
    district: '',
    docType: 'National ID',
    maskPublicly: true
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateOCR = () => {
    setIsScanning(true);
    setScanComplete(false);
    
    // Mimic API delay
    setTimeout(() => {
      setFormData({
        idNumber: '199583210V',
        ownerName: 'Sampath Perera',
        district: 'Colombo',
        docType: 'National ID',
        maskPublicly: true
      });
      setIsScanning(false);
      setScanComplete(true);
    }, 2500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateOCR();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Report a Found Document</h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Help reunite a citizen with their lost property. Use our AI-powered OCR to quickly list the document details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Upload Side */}
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="relative border-4 border-dashed border-gray-200 rounded-3xl p-12 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group"
          >
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileUpload}
              accept="image/*"
            />
            
            {isScanning ? (
              <div className="relative h-64 flex flex-col items-center justify-center">
                <div className="absolute inset-0 bg-blue-100/50 rounded-2xl overflow-hidden">
                  <div className="ocr-scan-line absolute w-full z-10"></div>
                </div>
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-blue-700 font-bold animate-pulse flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Analyzing with AI OCR...
                </p>
              </div>
            ) : scanComplete ? (
              <div className="h-64 flex flex-col items-center justify-center">
                <div className="bg-green-100 p-6 rounded-full mb-4">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <p className="text-green-700 font-bold">Scanning Successful!</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); setScanComplete(false); }} 
                  className="mt-4 text-sm text-gray-500 hover:underline"
                >
                  Upload a different image
                </button>
              </div>
            ) : (
              <>
                <div className="bg-blue-100 p-6 rounded-full inline-block mb-6 group-hover:scale-110 transition-transform">
                  <Upload className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Upload ID Image</h3>
                <p className="text-gray-500 text-sm mb-6">Drag and drop or click to select a photo of the found document.</p>
                <span className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg">Select File</span>
              </>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl flex items-start space-x-4">
            <ShieldCheck className="w-6 h-6 text-yellow-600 flex-shrink-0" />
            <div className="text-sm text-yellow-800">
              <p className="font-bold mb-1">Privacy Guarantee</p>
              <p>Uploaded images are processed in memory and never stored on our public servers. We only extract the necessary text.</p>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Document Details</h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center">
                <FileDigit className="w-4 h-4 mr-2" /> Document Type
              </label>
              <select 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.docType}
                onChange={e => setFormData({...formData, docType: e.target.value})}
              >
                <option>National ID</option>
                <option>Passport</option>
                <option>Driving License</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center">
                <User className="w-4 h-4 mr-2" /> Owner Name (Detected)
              </label>
              <input 
                type="text"
                placeholder="Name on document"
                className={`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${scanComplete ? 'ring-2 ring-green-500/20' : ''}`}
                value={formData.ownerName}
                onChange={e => setFormData({...formData, ownerName: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2" /> ID Number (Detected)
              </label>
              <input 
                type="text"
                placeholder="ID Number"
                className={`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all ${scanComplete ? 'ring-2 ring-green-500/20' : ''}`}
                value={formData.idNumber}
                onChange={e => setFormData({...formData, idNumber: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center">
                <MapPin className="w-4 h-4 mr-2" /> District Found
              </label>
              <input 
                type="text"
                placeholder="e.g. Colombo"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.district}
                onChange={e => setFormData({...formData, district: e.target.value})}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-bold text-gray-900">Mask Identity Publicly</p>
                <p className="text-xs text-gray-500">Only you and verified owners see details.</p>
              </div>
              <button 
                onClick={() => setFormData({...formData, maskPublicly: !formData.maskPublicly})}
                className={`w-12 h-6 rounded-full transition-colors relative ${formData.maskPublicly ? 'bg-blue-600' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${formData.maskPublicly ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <button className="w-full bg-[#002366] text-white font-bold py-4 rounded-xl hover:bg-blue-800 transition-all shadow-xl mt-4">
              Submit Secure Listing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportFound;
