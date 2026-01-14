
import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, Search, MapPin, Tag, Calendar, Sparkles, Check } from 'lucide-react';
import { MOCK_DOCUMENTS } from '../data';
import { DocStatus } from '../types';

const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();

  const [filterType, setFilterType] = useState('All');
  const [filterDistrict, setFilterDistrict] = useState('All');

  const filteredResults = useMemo(() => {
    return MOCK_DOCUMENTS.filter(doc => {
      const matchesSearch = doc.idNumber.toLowerCase().includes(query.toLowerCase()) || 
                          doc.ownerName.toLowerCase().includes(query.toLowerCase());
      const matchesType = filterType === 'All' || doc.type === filterType;
      const matchesDistrict = filterDistrict === 'All' || doc.district === filterDistrict;
      return matchesSearch && matchesType && matchesDistrict;
    });
  }, [query, filterType, filterDistrict]);

  const districts = ['All', ...new Set(MOCK_DOCUMENTS.map(d => d.district))];
  const types = ['All', 'National ID', 'Passport', 'Driving License'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Search Results</h1>
          <p className="text-gray-500">Showing matches for <span className="text-blue-600 font-bold">"{query}"</span></p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
             <div className="flex items-center px-4 border-r border-gray-100">
                <Tag className="w-4 h-4 text-gray-400 mr-2" />
                <select 
                  className="bg-transparent text-sm font-medium outline-none"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
             </div>
             <div className="flex items-center px-4">
                <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                <select 
                  className="bg-transparent text-sm font-medium outline-none"
                  value={filterDistrict}
                  onChange={(e) => setFilterDistrict(e.target.value)}
                >
                  {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredResults.length > 0 ? (
          filteredResults.map((doc) => {
            const isHighMatch = query.length > 3 && (doc.idNumber.includes(query) || doc.maskedId.includes(query));
            
            return (
              <div key={doc.id} className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden hover:scale-[1.02] transition-transform flex flex-col">
                <div className="p-8 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-blue-50 p-4 rounded-2xl">
                       {/* Icon based on type */}
                       <Tag className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="flex flex-col items-end">
                      {isHighMatch && (
                        <div className="bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded-full flex items-center mb-2 animate-pulse">
                          <Sparkles className="w-3 h-3 mr-1" />
                          HIGH PROBABILITY MATCH
                        </div>
                      )}
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        doc.status === DocStatus.FOUND ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-gray-900 mb-2">{doc.type}</h3>
                  <p className="text-3xl font-mono text-blue-700 mb-6 tracking-tighter overflow-hidden overflow-ellipsis">
                    {doc.status === DocStatus.FOUND ? doc.maskedId : doc.idNumber}
                  </p>

                  <div className="space-y-4 border-t border-gray-100 pt-6">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 mr-3 text-blue-500" />
                      <span className="font-medium">{doc.district}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 mr-3 text-blue-500" />
                      <span className="font-medium">{new Date(doc.dateReported).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full bg-[#002366] text-white font-bold py-4 rounded-2xl hover:bg-blue-800 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Claim Document</span>
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full bg-white p-20 rounded-3xl text-center border-2 border-dashed border-gray-200">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900">No documents found</h3>
            <p className="text-gray-500 max-w-sm mx-auto mt-2">Try adjusting your filters or checking for typos in the ID number.</p>
            <button 
              onClick={() => { setFilterType('All'); setFilterDistrict('All'); }}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
