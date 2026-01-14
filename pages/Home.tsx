
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, ArrowRight, CheckCircle2, FileText, TrendingUp, Users, ShieldAlert } from 'lucide-react';
import { APP_STATS, MOCK_DOCUMENTS } from '../data';
import { DocStatus } from '../types';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeToggle, setActiveToggle] = useState<'lost' | 'found'>('lost');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/results?q=${searchQuery}`);
    }
  };

  const recentFoundItems = MOCK_DOCUMENTS.filter(doc => doc.status === DocStatus.FOUND).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#002366] text-white pt-20 pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-24 -mr-24 opacity-10">
          <ShieldAlert className="w-[600px] h-[600px] text-white" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Recover Your Identity. <br/>
            <span className="text-blue-400">Securely & Swiftly.</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            The national database to report and find lost official documents using advanced matching technology.
          </p>

          {/* Toggle Switch */}
          <div className="inline-flex p-1 bg-white/10 rounded-xl mb-8">
            <button
              onClick={() => setActiveToggle('lost')}
              className={`px-8 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeToggle === 'lost' ? 'bg-white text-[#002366] shadow-lg' : 'text-white hover:bg-white/5'}`}
            >
              Lost a Document?
            </button>
            <button
              onClick={() => setActiveToggle('found')}
              className={`px-8 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeToggle === 'found' ? 'bg-white text-[#002366] shadow-lg' : 'text-white hover:bg-white/5'}`}
            >
              Found a Document?
            </button>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500" />
            </div>
            <input
              type="text"
              placeholder="Enter ID Number (e.g. 1998***V)"
              className="block w-full pl-12 pr-32 py-5 bg-white text-gray-900 rounded-2xl shadow-2xl focus:ring-4 focus:ring-blue-500/50 outline-none text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-3 inset-y-3 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl font-bold transition-colors flex items-center space-x-2"
            >
              <span>Search</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <p className="mt-4 text-sm text-blue-200 flex items-center justify-center space-x-2">
            <ShieldAlert className="w-4 h-4" />
            <span>Search is anonymous. We never reveal full ID numbers publicly.</span>
          </p>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="-mt-16 relative z-20 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Documents Returned', value: APP_STATS.returned, icon: CheckCircle2, color: 'text-green-500' },
            { label: 'Active Listings', value: APP_STATS.activeListings, icon: TrendingUp, color: 'text-blue-500' },
            { label: 'Secure Users', value: APP_STATS.usersJoined, icon: Users, color: 'text-purple-500' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-6">
              <div className={`p-4 rounded-xl bg-gray-50 ${stat.color}`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">{stat.value.toLocaleString()}+</p>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Finds Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Recent Found Documents</h2>
            <p className="text-gray-500">Latest entries into our secure database.</p>
          </div>
          <button onClick={() => navigate('/results')} className="text-blue-600 font-semibold hover:underline flex items-center space-x-1">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentFoundItems.map((doc) => (
            <div key={doc.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all group">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded uppercase">Found</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{doc.type}</h3>
                <p className="text-2xl font-mono text-blue-700 mb-4 tracking-widest">{doc.maskedId}</p>
                
                <div className="space-y-3 text-sm text-gray-600 border-t border-gray-100 pt-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{doc.district}, Sri Lanka</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>Reported on {new Date(doc.dateReported).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-gray-50 text-gray-900 font-semibold py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all border border-gray-200 group-hover:border-blue-600"
                >
                  Verify Ownership
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
