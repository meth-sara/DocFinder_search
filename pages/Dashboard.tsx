
import React, { useState } from 'react';
import { 
  Bell, 
  Truck, 
  ShieldAlert, 
  ChevronRight, 
  ArrowUpRight, 
  MapPin, 
  Calendar,
  Package,
  CheckCircle2,
  FileText,
  AlertTriangle
} from 'lucide-react';
import { MOCK_DOCUMENTS } from '../data';
import { DocStatus, DocType } from '../types';
import PoliceReportModal from '../components/PoliceReportModal';

const Dashboard: React.FC = () => {
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(MOCK_DOCUMENTS[0]);

  // Simulated courier steps
  const courierSteps = [
    { label: 'Found & Verified', date: 'Oct 25', status: 'complete' },
    { label: 'Handed to Courier', date: 'Oct 27', status: 'complete' },
    { label: 'In Transit', date: 'Oct 28', status: 'current' },
    { label: 'Delivered', date: 'Pending', status: 'upcoming' },
  ];

  const handleOpenReport = (doc: any) => {
    setSelectedDoc(doc);
    setIsReportOpen(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900">User Command Center</h1>
            <p className="text-gray-500 font-medium">Manage your document recoveries and reports.</p>
          </div>
          <div className="relative">
            <button className="p-3 bg-white border border-gray-200 rounded-2xl shadow-sm hover:bg-gray-50 transition-colors">
              <Bell className="w-6 h-6 text-gray-600" />
            </button>
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Match Alert Card */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-blue-500/20">
               <div className="absolute top-0 right-0 p-8 opacity-20">
                  <ShieldAlert className="w-32 h-32" />
               </div>
               <div className="relative z-10">
                 <div className="flex items-center space-x-3 mb-6">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                      <Sparkles className="w-5 h-5 text-blue-200" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest text-blue-200">System Alert</span>
                 </div>
                 <h2 className="text-3xl font-bold mb-4">Potental Match Found!</h2>
                 <p className="text-blue-100 mb-8 max-w-md text-lg leading-relaxed">
                   Our smart algorithm detected a <span className="font-bold underline">National ID</span> found in <strong>Negombo</strong> that matches your profile.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button className="bg-white text-blue-900 font-bold px-8 py-3.5 rounded-2xl hover:bg-blue-50 transition-all flex items-center group">
                      Review Match <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="bg-blue-400/20 text-white font-bold px-8 py-3.5 rounded-2xl border border-white/20 hover:bg-white/10 transition-all">
                      Dismiss
                    </button>
                 </div>
               </div>
            </div>

            {/* Courier Tracking Section */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
               <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-50 p-3 rounded-2xl">
                      <Truck className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Live Recovery Tracking</h3>
                      <p className="text-sm text-gray-500">Document ID: DF-TRACK-2023-99</p>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-700 text-xs font-black px-3 py-1.5 rounded-full uppercase">In Transit</span>
               </div>
               
               <div className="p-8 md:p-12">
                  <div className="relative">
                    {/* Line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gray-100 -translate-x-1/2 md:block hidden" />
                    <div className="absolute left-6 md:hidden top-0 bottom-0 w-1 bg-gray-100" />

                    <div className="space-y-12 relative z-10">
                      {courierSteps.map((step, idx) => (
                        <div key={idx} className={`flex flex-col md:flex-row items-start md:items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                          <div className="flex-1 text-left md:text-right px-8 order-2 md:order-none">
                            <p className={`font-black text-lg ${step.status === 'upcoming' ? 'text-gray-400' : 'text-gray-900'}`}>{step.label}</p>
                            <p className="text-sm text-gray-500">{step.date}</p>
                          </div>
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-4 border-white shadow-xl flex-shrink-0 z-20 order-1 md:order-none ml-0 md:ml-0 ${
                            step.status === 'complete' ? 'bg-green-500 text-white' : 
                            step.status === 'current' ? 'bg-blue-600 text-white animate-pulse shadow-blue-500/50' : 
                            'bg-gray-200 text-gray-400'
                          }`}>
                            {step.status === 'complete' ? <CheckCircle2 className="w-6 h-6" /> : <Package className="w-6 h-6" />}
                          </div>
                          <div className="flex-1 px-8 md:block hidden"></div>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
               <div className="p-8 bg-gray-50 flex items-center justify-center">
                  <button className="text-blue-600 font-bold hover:underline flex items-center text-sm">
                    View Full Shipping Details <ArrowUpRight className="w-4 h-4 ml-1" />
                  </button>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Police Report Generator CTA */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 flex flex-col items-center text-center">
               <div className="bg-red-50 p-6 rounded-full mb-6">
                 <AlertTriangle className="w-10 h-10 text-red-600" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Lost Something?</h3>
               <p className="text-gray-500 mb-8 text-sm">
                 Generate an official police complaint letter immediately to secure your identity.
               </p>
               <button 
                  onClick={() => handleOpenReport(MOCK_DOCUMENTS[2])}
                  className="w-full bg-[#002366] text-white font-bold py-4 rounded-2xl hover:bg-blue-800 transition-all flex items-center justify-center space-x-2"
                >
                  <FileText className="w-5 h-5" />
                  <span>Generate Report</span>
                </button>
            </div>

            {/* My Active Listings */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
               <h3 className="text-xl font-bold text-gray-900 mb-6">My Reports</h3>
               <div className="space-y-6">
                 {MOCK_DOCUMENTS.slice(0, 2).map((doc) => (
                    <div key={doc.id} className="group cursor-pointer">
                      <div className="flex items-center space-x-4 mb-2">
                         <div className="bg-gray-50 p-3 rounded-xl group-hover:bg-blue-50 transition-colors">
                            <FileText className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                         </div>
                         <div className="flex-1">
                            <p className="font-bold text-gray-900 leading-tight">{doc.type}</p>
                            <p className="text-xs text-gray-500">{doc.maskedId}</p>
                         </div>
                         <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600" />
                      </div>
                      <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest pl-14">
                         <span className="text-green-600">{doc.status}</span>
                         <span className="text-gray-400">2 days ago</span>
                      </div>
                    </div>
                 ))}
               </div>
               <button className="w-full mt-8 py-3 text-sm font-bold text-gray-400 hover:text-gray-900 border-t border-gray-100">
                 View All History
               </button>
            </div>
          </div>
        </div>
      </div>

      <PoliceReportModal 
        isOpen={isReportOpen} 
        onClose={() => setIsReportOpen(false)} 
        documentDetails={selectedDoc}
      />
    </div>
  );
};

// Simple icon shim for the Sparkles missing in first import list
const Sparkles = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
  </svg>
);

export default Dashboard;
